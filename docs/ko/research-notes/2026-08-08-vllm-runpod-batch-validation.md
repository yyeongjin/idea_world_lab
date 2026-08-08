# 2026-08-08 RunPod vLLM 저장소 단위 병렬 검증 전환 메모

## 결정 배경

현재 Source Flow 검증은 소스 청크마다 SQLite에서 근거 JSONL을 검색하고,
검색된 근거와 청크를 모델에 전달해 판정하는 흐름이다. 이 과정에서 RunPod의
모델 서버를 `llama.cpp + GGUF`로 실행하고 요청을 순차 처리하면서, 저장소
하나를 끝까지 검사하는 데 걸리는 시간과 GPU 대기 구간이 계속 커졌다.

앞으로 저장소 수와 청크 수가 늘어나면 같은 방식의 순차 호출은 전체 처리
시간을 더 길게 만든다. RunPod에서 GPU를 빌려 실행하는 구조에서는 개별 요청의
응답 시간뿐 아니라, 실행 중인 GPU가 여러 검증 작업을 얼마나 끊김 없이 처리하는
지도 중요하다.

그래서 모델 실행 방식은 다음 전환안을 기준으로 검증한다.

```text
기존
llama.cpp + GGUF + 순차 검증 요청

전환 후보
vLLM 0.21.0 + native compressed-tensors NVFP4 + FP8 KV cache
     + 저장소 단위 동시 검증 요청
```

초기 모델 후보는
`lyf/Qwen3.6-35B-A3B-Uncensored-HauhauCS-Aggressive-NVFP4`로 잡는다.
텍스트 판정만 수행하므로 멀티모달 처리는 사용하지 않고, 반복되는 분류 작업에서
불필요한 reasoning 출력을 줄이기 위해 thinking 비활성화도 전환 시험에 포함한다.
다만 모델, context 길이와 세부 서버 옵션은 RunPod GPU별 부팅·처리량 비교를
통과한 뒤 고정한다.

## 처리 단위

저장소 전체를 한 번에 하나의 긴 프롬프트로 합치지는 않는다. 입력과 결과를
추적할 수 있도록 하나의 검증 작업은 계속 다음 단위를 사용한다.

```text
repository
+ source file
+ source chunk
+ SQLite에서 검색되고 provenance가 검증된 JSONL 근거
+ 검증 프롬프트
```

한 저장소에서 준비된 검증 작업 여러 개를 동시에 `/v1/chat/completions`로
전송하고, vLLM이 대기 중인 요청을 continuous batch로 묶도록 한다. 긴 입력은
chunked prefill 대상이 될 수 있지만, 응답은 반드시 저장소·파일·청크별 독립
레코드로 다시 저장한다.

이 구분은 다음 이유로 유지한다.

- 어떤 청크와 JSONL 근거가 특정 판정을 만들었는지 다시 확인할 수 있다.
- 한 요청이 실패해도 저장소 전체를 다시 처리하지 않고 해당 청크만 재시도할 수 있다.
- 기존 8510 디버거의 청크별 검색 결과와 모델 판정을 그대로 대조할 수 있다.
- 관련 없는 JSONL이 섞였을 때 어느 검색·검증 단계에서 들어왔는지 추적할 수 있다.

## vLLM으로 전환하려는 이유

vLLM V1은 긴 prefill을 나누고 진행 중인 decode 요청과 함께 스케줄링할 수 있다.
따라서 독립 요청을 여러 개 대기열에 넣는 저장소 단위 검증에서는, 요청 하나씩
응답을 기다리는 방식보다 GPU 처리량을 높일 여지가 있다.

이번 전환의 목적은 모델 답변 성향을 바꾸는 것이 아니라 다음 비효율을 줄이는
것이다.

- 검증된 JSONL과 소스 청크가 준비됐는데도 요청을 하나씩 기다리는 시간
- 저장소의 청크 수가 늘어날수록 누적되는 전체 검증 시간
- RunPod GPU가 실행 중인데 다음 요청을 기다리며 비는 구간
- GGUF 모델과 llama.cpp 실행 환경을 반복해서 구성하고 조정하는 비용

`compressed-tensors` NVFP4 체크포인트는 GGUF를 vLLM에 우회해서 넣는 방식이
아니라 vLLM에서 직접 읽는 양자화 모델 후보로 사용한다. FP8 KV cache와 실제
최대 context 길이는 선택한 RunPod GPU의 메모리에 맞춰 검증해야 하며, 문서에
적힌 최대 길이를 성능 측정 없이 고정값으로 확정하지 않는다.

## 유지할 검증 기준

서버를 바꿔도 하이브리드 검색과 근거 채택 기준은 바꾸지 않는다.

1. 소스 파일을 기존 규칙으로 청킹한다.
2. 청크를 기준으로 SQLite에서 BM25와 embedding 후보를 찾는다.
3. reranker 이후 provenance가 검증된 JSONL만 모델 입력에 포함한다.
4. 모델은 청크와 JSONL 근거를 함께 받았을 때만 판정한다.
5. 결과에는 저장소, 파일, 청크, 사용한 JSONL 레코드 ID를 남긴다.
6. 관련 근거가 없으면 버전을 임의로 확정하지 않고 근거 부족으로 기록한다.

즉 vLLM 전환은 검색 정확도를 대신하는 작업이 아니다. 검색된 근거를 모델에
전달하는 마지막 검증 단계를 저장소별로 더 빠르게 처리하기 위한 실행 환경
변경이다.

## 전환 전 비교 항목

같은 저장소, 같은 청크와 같은 JSONL 근거를 사용해 기존 서버와 전환 후보를
비교한다.

| 항목      | 확인 기준                                     |
| --------- | --------------------------------------------- |
| 처리량    | 동일 시간 동안 완료한 청크 수                 |
| 응답 지연 | 청크별 평균과 p95 완료 시간                   |
| GPU 사용  | VRAM 사용량, 대기 구간과 OOM 여부             |
| 판정 일치 | 동일 입력에 대한 분류와 근거 인용 일치율      |
| 실패 복구 | 개별 청크 재시도와 저장소 작업 상태 복원 여부 |
| 결과 추적 | 저장소·파일·청크·JSONL ID가 결과에 남는지     |

이 비교가 끝나기 전까지는 vLLM 구성을 확정된 운영 환경으로 기록하지 않는다.
전환이 확정되면 8510 디버거의 기존 OpenAI 호환 endpoint 설정은 유지하고,
클라이언트에서 저장소별 동시 요청 수와 재시도 정책을 별도로 조정한다.

## 참고 자료

- [vLLM Optimization and Tuning](https://docs.vllm.ai/en/v0.21.0/configuration/optimization/)
- [vLLM GPU Installation](https://docs.vllm.ai/en/v0.21.0/getting_started/installation/gpu/)
- [vLLM OpenAI-Compatible Server](https://docs.vllm.ai/en/v0.21.0/serving/openai_compatible_server/)
- [NVFP4 모델 후보](https://huggingface.co/lyf/Qwen3.6-35B-A3B-Uncensored-HauhauCS-Aggressive-NVFP4)
