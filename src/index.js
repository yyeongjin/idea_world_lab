// Idea World - 귀농 시뮬레이션 게임 데모
// Qwen 3.6 35B로 개발 중

const GAME_CONFIG = {
  name: 'Idea World',
  version: '0.0.1',
  theme: 'rural-farming',
};

class FarmGame {
  constructor(playerName) {
    this.playerName = playerName;
    this.farmSize = 10;
    this.crops = [];
    this.money = 100;
  }

  // QWEN_MODEL CI test
  get season() {
    return 'spring';
  }

  plantCrop(cropType) {
    if (this.money < 10) {
      console.error('돈이 부족합니다!');
      return false;
    }
    this.money -= 10;
    this.crops.push({
      type: cropType,
      growth: 0,
      harvested: false,
    });
    return true;
  }

  harvestCrops() {
    const harvested = this.crops.filter((crop) => crop.growth >= 100 && !crop.harvested);
    for (const crop of harvested) {
      crop.harvested = true;
      this.money += 25;
    }
    return harvested.length;
  }
}

// 데모 실행
const game = new FarmGame('플레이어');
console.log('🌾 Idea World 게임 시작!');
game.plantCrop('wheat');
console.log('📊 농장 상태:', {
  money: game.money,
  crops: game.crops.length,
});

export { FarmGame, GAME_CONFIG };
