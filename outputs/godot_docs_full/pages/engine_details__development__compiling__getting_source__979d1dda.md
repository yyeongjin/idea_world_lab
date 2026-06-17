# Source: https://docs.godotengine.org/en/stable/engine_details/development/compiling/getting_source.html

Godot Engine 4.6 documentation in English
Engine development
Building from source
Getting the source
Edit on GitHub
Learn how to contribute!
Getting the source

Downloading the Godot source code

Before
getting into the SCons build system
and compiling Godot, you need to actually download the Godot source code.
The source code is available on
GitHub
and while you can manually download it via the website, in general you want to
do it via the
git
version control system.
If you are compiling in order to make contributions or pull requests, you should
follow the instructions from the
Pull Request workflow
.
If you don't know much about
git
yet, there are a great number of
tutorials
available on various websites.
In general, you need to install
git
and/or one of the various GUI clients.
Afterwards, to get the latest development version of the Godot source code
(the unstable
master
branch), you can use
git
clone
.
If you are using the
git
command line client, this is done by entering
the following in a terminal:
git
clone
https://github.com/godotengine/godot.git
# You can add the --depth 1 argument to omit the commit history (shallow clone).
# A shallow clone is faster, but not all Git operations (like blame) will work.
Copy to clipboard
For any stable release, visit the
release page
and click on the link for the release you want.
You can then download and extract the source from the download link on the page.
With
git
, you can also clone a stable release by specifying its branch or tag
after the
--branch
(or just
-b
) argument:
# Clone the continuously maintained stable branch (`4.6` as of writing).
git
clone
https://github.com/godotengine/godot.git
-b
4
.6
# Clone the `4.6-stable` tag. This is a fixed revision that will never change.
git
clone
https://github.com/godotengine/godot.git
-b
4
.6-stable
# After cloning, optionally go to a specific commit.
# This can be used to access the source code at a specific point in time,
# e.g. for development snapshots, betas and release candidates.
cd
godot
git
checkout
f4af8201bac157b9d47e336203d3e8a8ef729de2
Copy to clipboard
The
maintenance branches
are used to release further patches on each minor version.
You can get the source code for each release and pre-release in
.tar.xz
format from
godotengine/godot-builds on GitHub
.
This lacks version control information but has a slightly smaller download size.
After downloading the Godot source code,
you can
continue to compiling Godot
.
Previous
Next
User-contributed notes
Please read the
User-contributed notes policy
before submitting a comment.