---
name: "ESP32 Tetris"
tag: "C++"
description: "Tetris on a 240 \u00d7 240 display, controlled with an analog joystick."
url: "https://github.com/mstuttgart/esp32-tetris"
order: 4
image: "/esp.webp"
alt: "Breadboard prototype with an ESP32, a joystick and a color display"
---

## Building the prototype

A breadboard connects an ESP32 DevKit V1 to a KY-023 joystick and an ST7789 display. The joystick provides two analog axes. The display uses hardware SPI to draw the board on a 240 × 240 pixel screen.

## Signal path

| Component | Interface | Role |
| --- | --- | --- |
| KY-023 | ADC1, GPIO 34 and 35 | Read the two axes |
| ESP32 | C++ game loop | Update the board at 60 FPS |
| ST7789 | SPI | Display the current frame |

The repository includes the full wiring table and firmware.
