---
name: "CHIP-8 Emulator"
tag: "C · Linux"
description: "A CHIP-8 interpreter with a shared C core and two Linux frontends."
url: "https://github.com/mstuttgart/chip8-emulator"
order: 7
image: "/covers/chip8.png"
alt: "Invaders title screen in the emulator"
---

## One core, two frontends

The emulator separates CPU and system logic from graphics. Both interfaces use the same C implementation, so changing the window toolkit leaves the instruction interpreter untouched.

## Running a ROM

The SDL2 frontend starts from the command line. The GTK4 frontend adds menus and a native file chooser for browsing ROMs.
