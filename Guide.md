# WeaponKit Guide

WeaponKit is a Construct 3 behavior that turns any object into a weapon. You add it to a gun, a turret, an enemy or a spaceship, and it keeps track of the ammo, the time between shots, the fire mode and the reload. Without it, every weapon needs its own variables, timers and events for "may I shoot now?", and those events grow with every weapon you add. With it, you use one action, **Fire**, and create your bullet in one trigger, **On fired**. The rest is set in the Properties Bar.

## Table of Contents

1. [Scenarios Where This Addon Excels](#1-scenarios-where-this-addon-excels)
2. [Core Concepts](#2-core-concepts)
3. [Project Setup](#3-project-setup)
4. [Behavior Properties](#4-behavior-properties)
5. [Firing: Fire and On fired](#5-firing-fire-and-on-fired)
6. [Fire Modes](#6-fire-modes)
7. [Shotguns and Spread](#7-shotguns-and-spread)
8. [Ammo](#8-ammo)
9. [Reload Types](#9-reload-types)
10. [Bars, Texts and Sounds](#10-bars-texts-and-sounds)
11. [Changing a Weapon While the Game Runs](#11-changing-a-weapon-while-the-game-runs)
12. [Actions Reference](#12-actions-reference)
13. [Conditions Reference](#13-conditions-reference)
14. [Expressions Reference](#14-expressions-reference)
15. [Triggers Reference](#15-triggers-reference)
16. [System Use Cases](#16-system-use-cases)
17. [Game Use Cases](#17-game-use-cases)
18. [C3 Debugger](#18-c3-debugger)
19. [Scripting](#19-scripting)
20. [Saving and Loading](#20-saving-and-loading)
21. [Example Project](#21-example-project)
22. [Updating from 1.2](#22-updating-from-12)
23. [Tips and Common Mistakes](#23-tips-and-common-mistakes)

## 1. Scenarios Where This Addon Excels

- **A game with many different weapons.** A pistol, a shotgun and a minigun use the same two events. Only their properties are different.
- **Weapons that reload in different ways.** Fill a whole magazine, load shells one at a time, use spare ammo, recharge like a battery, or get too hot.
- **Weapons with a feel of their own.** A bow that shoots further the longer you pull, a minigun that has to spin up, or a rifle that fires three quick shots.
- **Enemies and turrets.** They do not need input. Use Fire every tick, and WeaponKit decides when a shot is allowed.
- **Upgrades and power-ups.** Every setting that matters can change while the game runs, such as fire rate, max ammo or bullets per shot.
- **Things that are not guns.** A dash with two charges, a spell that uses mana or a camera with 12 photos is also "a limited number of uses that comes back".

## 2. Core Concepts

### The problem this addon solves

A simple weapon looks easy: on click, create a bullet. Then you want a limit on how fast it fires, so you add a timer. Then ammo, so you add a variable and a condition. Then a reload, so you add another timer, and a check that the gun does not fire while it reloads. Then a second weapon, and you copy everything.

WeaponKit does all of that for each object by itself. This is a complete weapon with ammo, a fire rate and a reload:

```text
Event: Mouse -> On Left button clicked
  Action: Gun (WeaponKit) -> Fire

Event: Gun (WeaponKit) -> On fired
  Action: Gun -> Spawn another object: Bullet at image point "Muzzle"
```

### Key design decisions

- **WeaponKit does not create bullets.** It tells you when a bullet should appear, and you decide what that is: a bullet, a laser, a sound, an animation or all of them. This is why it works with every kind of game.
- **Fire is a request.** You can use it as often as you want. If the weapon is reloading, empty or still waiting for the next shot, nothing is fired. You do not need to check **Can fire** first.
- **Every object has its own weapon.** Ten turrets of the same type have ten separate ammo counts and reloads. In a trigger such as On fired, only the object that fired is picked.
- **Time follows the game.** The fire rate, reload and charge slow down with the time scale, and stop when it is 0.

### Key concepts at a glance

| Term | What it means |
| --- | --- |
| **Current ammo** | The ammo that is in the weapon now. |
| **Max ammo** | The most ammo the weapon can hold. |
| **Reserve ammo** | Spare ammo that is not in the weapon. Only the Speed reload type uses it by itself. |
| **Fire mode** | How shots come out: Single shot, Automatic, Burst, Charge or Spin-up. |
| **Reload type** | How ammo comes back: Magazine, Per bullet, Speed reload, Passive or Overheat. |
| **Shot and bullet** | A shot uses 1 ammo. It can be one bullet or several, and On fired triggers for every bullet. |

## 3. Project Setup

### Step 1: Install

Download the `.c3addon` file, open Construct 3, and choose **Menu > View > Addon manager > Install new addon**. Restart Construct when it asks.

### Step 2: Add the behavior

1. Select your gun object.
2. In the Properties Bar, click **Behaviors**, then **Add new behavior**, and choose **WeaponKit**.
3. Open the image of the gun, and add an image point called `Muzzle` at the end of the barrel.

### Step 3: Set the weapon

For a simple pistol, set **Max ammo** and **Starting ammo** to 6, **Fire rate** to 0.25 and **Reload time** to 1. Leave the other properties as they are.

### Step 4: Add the events

The Bullet object has Construct's own **Bullet** behavior.

```text
Event: System -> Every tick
  Action: Gun -> Set angle toward (Mouse.X, Mouse.Y)

Event: Mouse -> On Left button clicked
  Action: Gun (WeaponKit) -> Fire

Event: Keyboard -> On R pressed
  Action: Gun (WeaponKit) -> Reload

Event: Gun (WeaponKit) -> On fired
  Action: Gun -> Spawn another object: Bullet at image point "Muzzle"
  // Spawn gives the bullet the angle of the gun

Event: System -> Every tick
  Action: AmmoText -> Set text to Gun.WeaponKit.CurrentAmmo & " / " & Gun.WeaponKit.MaxAmmo
```

Preview the project. The pistol fires 6 bullets and reloads when you press R. It also reloads by itself when you fire it while it is empty, because **Auto reload** is on.

### Step 5: Try another weapon

Set **Fire mode** to Automatic, and replace **On Left button clicked** with **Left button is down**. You now have a machine gun.

> In this guide, `Gun (WeaponKit) -> Fire` means: the Fire action in the WeaponKit list of the Gun object. If you rename the behavior, the name in the brackets and in expressions such as `Gun.WeaponKit.CurrentAmmo` changes too.

## 4. Behavior Properties

| Property | Type | Default | Description |
| --- | --- | --- | --- |
| Max ammo | Integer | 30 | The most ammo the weapon can hold. -1 is infinite. For Overheat, it is the number of shots until the weapon is too hot. |
| Starting ammo | Integer | 30 | The ammo when the weapon is created. Usually the same as Max ammo. |
| Fire rate | Number | 0.1 | Seconds between shots. Lower is faster. |
| Fire mode | List | Single shot | Single shot, Automatic, Burst, Charge or Spin-up. |
| Burst count | Integer | 3 | Shots in a burst. Only used by Burst. |
| Burst delay | Number | 0.05 | Seconds between the shots of a burst. Only used by Burst. |
| Reload time | Number | 2 | Seconds for a reload. What it counts depends on the [reload type](#9-reload-types). |
| Reload type | List | Magazine | Magazine, Per bullet, Speed reload, Passive or Overheat. |
| Auto reload | Checkbox | On | Reload by itself when Fire is used while the weapon is empty. Turn it off for Passive. |
| Reserve ammo | Integer | -1 | Spare ammo at the start. Only used by Speed reload. -1 is infinite. |
| Charge time | Number | 1 | Charge: seconds to a full charge. Spin-up: seconds to full speed. |
| Bullets per shot | Integer | 1 | How many times On fired triggers for each shot. |
| Spread | Number | 0 | How wide the shot is, in degrees, from 0 to 360. |

Settings for some common weapons:

| Weapon | Max ammo | Fire rate | Fire mode | Reload type | Reload time | Other |
| --- | --- | --- | --- | --- | --- | --- |
| Pistol | 12 | 0.2 | Single shot | Magazine | 1.2 | |
| Machine gun | 30 | 0.08 | Automatic | Magazine | 2 | Spread 6 |
| Burst rifle | 10 | 0.5 | Burst | Magazine | 1.5 | Burst count 3, Burst delay 0.06 |
| Shotgun | 6 | 0.8 | Single shot | Per bullet | 3 | Bullets per shot 6, Spread 24 |
| Bow | -1 | 0.6 | Charge | Magazine | 0 | Charge time 1 |
| Minigun | 60 | 0.05 | Spin-up | Overheat | 3 | Charge time 1.5, Spread 8 |
| Laser | 20 | 0.1 | Automatic | Passive | 0.3 | Auto reload off |

Remember to give Starting ammo the same number as Max ammo.

## 5. Firing: Fire and On fired

**Fire** asks the weapon to shoot. **On fired** is where the shot happens in your game. Keep these apart: input goes to Fire, and everything you see or hear goes in On fired.

```text
Event: Mouse -> On Left button clicked
  Action: Gun (WeaponKit) -> Fire

Event: Gun (WeaponKit) -> On fired
  Action: Gun -> Spawn another object: Bullet at image point "Muzzle"
  Action: Audio -> Play "shot"
  Action: Gun -> Set animation to "Fire" (play from beginning)
```

**The fire rate** is the shortest time between two shots, in seconds. For shots per second, use 1 divided by that number: a Fire rate of 0.1 is 10 shots each second.

```text
Event: Player -> On collision with FastHands
  Action: Gun (WeaponKit) -> Set fire rate: 1 / 15
  // 15 shots each second
```

**Reset fire cooldown** lets the weapon fire again right away. Use it as a reward, for example after a headshot:

```text
Event: Bullet -> On collision with EnemyHead
  Action: Gun (WeaponKit) -> Reset fire cooldown
```

**Can fire** is for showing things, not for protecting Fire:

```text
Event: Gun (WeaponKit) -> Can fire
  Action: Crosshair -> Set opacity to 100

Event: Gun (WeaponKit) -> Can fire (inverted)
  Action: Crosshair -> Set opacity to 40
```

Good to know:

- On fired runs right inside the Fire action. The next action in the same event already sees the bullet and the new ammo.
- A second event with On fired must use **System: Pick last created** before it changes the bullet. Otherwise it changes every bullet on the screen.
- To lock a weapon, do not use Fire. There is no separate "disabled" setting.

## 6. Fire Modes

| Fire mode | Use Fire in | What happens |
| --- | --- | --- |
| **Single shot** | On clicked | One shot per click. |
| **Automatic** | Button is down | Keeps firing while the button is held. |
| **Burst** | On clicked | Several quick shots. The whole burst uses 1 ammo. |
| **Charge** | Button is down | Charges while the button is held, and fires when it is released. |
| **Spin-up** | Button is down | Fires slowly at first, then faster and faster. |

### Single shot and Automatic

WeaponKit treats these two the same way. The difference is the input: **On clicked** gives one shot, **is down** keeps firing. The two names are there so your events can ask which kind of weapon it is.

### Burst

One Fire gives **Burst count** shots with **Burst delay** seconds between them, for 1 ammo. The Fire rate counts from the first shot, so make it longer than the whole burst.

```text
Event: Mouse -> On Left button clicked
  Action: Rifle (WeaponKit) -> Fire
  // On fired triggers 3 times, a moment apart
```

A burst that has started always finishes, also when the last ammo was used for it.

### Charge

Use Fire **every tick** while the button is held. WeaponKit notices when you stop, and fires. In On fired, `ChargeProgress` is how far the shot was charged, from 0 to 1.

```text
Event: Mouse -> Left button is down
  Action: Bow (WeaponKit) -> Fire

Event: Bow (WeaponKit) -> On fired
  Action: Bow -> Spawn another object: Arrow at image point "Muzzle"
  Action: Arrow (Bullet) -> Set speed to 300 + 800 * Bow.WeaponKit.ChargeProgress
```

- A short tap also fires, with a small charge. [Use case 5](#5-bow-with-a-minimum-pull) shows how to refuse weak shots.
- Starting a reload cancels the charge. A full weapon cannot reload, so to cancel at any time, set the fire mode to another one and back:

```text
Event: Mouse -> On Right button clicked
  Action: Bow (WeaponKit) -> Set fire mode: Single shot
  Action: Bow (WeaponKit) -> Set fire mode: Charge
  // the charge is gone and nothing is fired
```

If the left button is still held, a new charge starts at once.

### Spin-up

The first shot comes right away. The next shots start at a fifth of the normal speed, and reach full speed after **Charge time** seconds. When you stop, the weapon slows down again. `ChargeProgress` is how fast it spins, also between shots.

```text
Event: Mouse -> Left button is down
  Action: Minigun (WeaponKit) -> Fire

Event: System -> Every tick
  Action: Barrel -> Rotate 900 * Minigun.WeaponKit.ChargeProgress * dt degrees clockwise
```

### One set of events for every fire mode

```text
Event: Mouse -> On Left button clicked
  Action: Gun (WeaponKit) -> Fire

Event: Mouse -> Left button is down
  Condition: Gun (WeaponKit) -> Is fire mode Single shot (inverted)
  Condition: Gun (WeaponKit) -> Is fire mode Burst (inverted)
  Action: Gun (WeaponKit) -> Fire
```

## 7. Shotguns and Spread

**Bullets per shot** makes On fired trigger several times for one shot, and the shot still uses 1 ammo. **Spread** is how wide the shot is. WeaponKit gives you the angle of each bullet in `SpreadAngle`, and you add it to the angle of the gun:

```text
Event: Shotgun (WeaponKit) -> On fired
  Action: Shotgun -> Spawn another object: Bullet at image point "Muzzle"
  Action: Bullet -> Set angle to Shotgun.Angle + Shotgun.WeaponKit.SpreadAngle degrees
```

| Bullets per shot | Spread | Result |
| --- | --- | --- |
| 6 | 24 | A shotgun. The 6 bullets are divided evenly over 24 degrees. |
| 3 | 30 | Three bullets at -15, 0 and 15 degrees. |
| 12 | 360 | A full circle. |
| 1 | 8 | One bullet in a random direction, at most 4 degrees to each side. |
| 5 | 0 | Five bullets in the same direction. |

It works together with every fire mode. A burst of 3 with 5 bullets per shot triggers On fired 15 times.

**A sound for the shot, not for each bullet.** On fired triggers for every bullet, so a sound there plays 6 times at once. Give the gun an instance variable `LastShot` with the value -1, and use:

```text
Event: Shotgun (WeaponKit) -> On fired
  Condition: System -> Compare two values: Shotgun.LastShot not equal to tickcount
  Action: Shotgun -> Set LastShot to tickcount
  Action: Audio -> Play "shotgun"
  // all bullets of a shot come in the same tick, so this runs once
```

The same event is the right place for recoil, screen shake and muzzle flashes.

## 8. Ammo

### Set, add and compare

**Set ammo** changes the current, max or reserve ammo to a number. **Add ammo** adds to the current or reserve ammo, and a negative amount takes ammo away. **Compare ammo** checks one of the three.

```text
Event: Player -> On collision with AmmoBox
  Action: Gun (WeaponKit) -> Add ammo: 10 to Current ammo
  Action: AmmoBox -> Destroy

Event: Player -> On collision with BigMagazine
  Action: Gun (WeaponKit) -> Set ammo: Max ammo to 40
  Action: Gun (WeaponKit) -> Reload instantly
  // a bigger Max ammo does not fill the weapon by itself
```

- Add ammo never goes above Max ammo or below 0.
- Setting Max ammo lower than the current ammo also lowers the current ammo.
- **On ammo added** only triggers when ammo really went into the weapon. It does not trigger when the weapon was already full.

### Infinite ammo

Set Max ammo to -1. The weapon never runs out and never reloads. In Compare ammo, infinite counts as more than any number, so your "low ammo" events stay quiet. The `MaxAmmo` expression is -1, so check it before you show it:

```text
Event: System -> Every tick
  Action: AmmoText -> Set text to Gun.WeaponKit.MaxAmmo = -1 ? "Infinite" : Gun.WeaponKit.CurrentAmmo
```

### An empty weapon

**On out of ammo** triggers when Fire is used while the weapon is empty.

```text
Event: Gun (WeaponKit) -> On out of ammo
  Action: Audio -> Play "click"
```

If Auto reload is off and the button is held, Fire is used every tick, so this also triggers every tick. Then use the click instead:

```text
Event: Mouse -> On Left button clicked
  Condition: Gun (WeaponKit) -> Compare ammo: Current ammo = 0
  Condition: Gun (WeaponKit) -> Is reloading (inverted)
  Action: Audio -> Play "click"
```

## 9. Reload Types

| Reload type | What happens | Reload time is |
| --- | --- | --- |
| **Magazine** | Fills the weapon at the end of the reload. | The whole reload |
| **Per bullet** | Loads bullets one at a time. | The time to fill an empty weapon |
| **Speed reload** | Throws away the ammo that is left, then takes a full load from the reserve ammo. | The whole reload |
| **Passive** | Ammo comes back by itself, and the weapon can still fire. | The time for each bullet |
| **Overheat** | Heat instead of ammo. | The time to cool down completely |

**A weapon cannot fire while it reloads.** Passive is the exception. To let the player stop a reload by firing, use **Cancel reload** first.

### Magazine

```text
Event: Keyboard -> On R pressed
  Action: Gun (WeaponKit) -> Reload

Event: Gun (WeaponKit) -> On reload started
  Action: Gun -> Set animation to "Reload" (play from beginning)

Event: Gun (WeaponKit) -> On reload finished
  Action: Gun -> Set animation to "Idle"
```

It always fills the weapon completely and does not use reserve ammo. For spare ammo with a magazine, see [use case 9](#9-spare-ammo-without-losing-bullets).

### Per bullet

**On bullet loaded** triggers for each bullet, which is the right place for a shell sound. Bullets that are already loaded stay in the weapon when you cancel.

```text
Event: Shotgun (WeaponKit) -> On bullet loaded
  Action: Audio -> Play "shell"
```

With Max ammo 6 and Reload time 3, one shell takes half a second.

### Speed reload

The magazine is thrown away with the bullets in it, so reloading early costs ammo. It needs enough reserve ammo for a **full** load. With 5 bullets in reserve and Max ammo 6, the reload does not start.

```text
Event: Gun (WeaponKit) -> Compare ammo: Reserve ammo < Gun.WeaponKit.MaxAmmo
  Action: ReloadHint -> Set text to "No full magazine left"
```

### Passive

Ammo comes back one bullet at a time, also while firing. On reload started triggers when it begins to refill, On bullet loaded for each bullet, and On reload finished when it is full. **Is reloading** stays false, because the weapon can still fire.

**Turn off Auto reload for Passive.** With it on, firing the empty weapon starts a normal reload: it stops firing for one Reload time, and is then completely full.

```text
Event: Mouse -> Left button is down
  Action: Laser (WeaponKit) -> Fire

Event: System -> Every tick
  Action: EnergyBar -> Set width to 200 * Laser.WeaponKit.AmmoPercent
```

### Overheat

Max ammo is the number of shots until the weapon is too hot. It cools down when it is not firing. If it gets too hot, it locks until it is completely cool: On reload started triggers, Is reloading is true, and On reload finished triggers when it can fire again.

```text
Event: Gun (WeaponKit) -> On reload started
  Action: Steam -> Set visible

Event: Gun (WeaponKit) -> On reload finished
  Action: Steam -> Set invisible

Event: System -> Every tick
  Action: HeatBar -> Set width to 200 * Gun.WeaponKit.Heat
```

- Use **Reload** to cool down early. This also locks the weapon until it is cool.
- **Add ammo** cools the weapon, and a negative amount heats it.
- On out of ammo does not trigger. The weapon is too hot, not empty.

## 10. Bars, Texts and Sounds

`AmmoPercent`, `ReloadProgress`, `ChargeProgress`, `Heat` and `FireCooldownProgress` all go from 0 to 1. Multiply them by the full width of the bar.

```text
Event: System -> Every tick
  Action: AmmoText -> Set text to Gun.WeaponKit.CurrentAmmo & " / " & Gun.WeaponKit.MaxAmmo
  Action: ReloadBar -> Set width to 200 * Gun.WeaponKit.ReloadProgress
  Action: ChargeBar -> Set width to 200 * Gun.WeaponKit.ChargeProgress

Event: Gun (WeaponKit) -> Is reloading
  Action: ReloadBar -> Set visible

Event: Gun (WeaponKit) -> Is reloading (inverted)
  Action: ReloadBar -> Set invisible
```

| You want to show | Use |
| --- | --- |
| Bullets left | `CurrentAmmo` and `MaxAmmo` |
| An ammo or energy bar | `AmmoPercent` |
| The reload | `ReloadProgress`, which is 0 while not reloading |
| A power meter | `ChargeProgress` |
| A heat bar | `Heat` |
| When the next shot is ready | `FireCooldownProgress`, or `FireCooldown` in seconds |

For a row of bullet icons, use a Tiled Background as wide as one icon times `CurrentAmmo`.

With several objects of the same type, an expression in an Every tick event reads the first one. Pick the right gun with a condition first.

## 11. Changing a Weapon While the Game Runs

Every property except **Starting ammo** and **Burst delay** can change with an action. A change stays until you change it again.

```text
Event: Player -> On collision with DoubleBarrel
  Action: Gun (WeaponKit) -> Set bullets per shot: 2 with a spread of 10
  Action: Gun (WeaponKit) -> Set fire rate: Gun.WeaponKit.FireRate * 1.5
  // two bullets, but a slower gun
```

- **Set fire rate** counts from the next shot.
- **Set reload time** during a reload keeps the part that is done. A reload that is half done stays half done.
- **Set fire mode** to another mode cancels a charge.
- **Set reload type** to Speed reload needs reserve ammo. The default is infinite.

One pickup can change the whole weapon. This one turns a normal gun into an energy cannon:

```text
Event: Player -> On collision with EnergyCore
  Action: Gun (WeaponKit) -> Set fire mode: Charge
  Action: Gun (WeaponKit) -> Set charge time: 0.8
  Action: Gun (WeaponKit) -> Set reload type: Passive
  Action: Gun (WeaponKit) -> Set reload time: 0.5
  Action: Gun (WeaponKit) -> Set auto reload: Disabled

Event: Gun (WeaponKit) -> Is reload type Passive
  Action: AmmoText -> Set text to "Energy: " & Gun.WeaponKit.CurrentAmmo
```

To go back to the old value later, save it first:

```text
Event: Player -> On collision with RapidFire
  Action: Gun -> Set OldRate to Gun.WeaponKit.FireRate
  Action: Gun (WeaponKit) -> Set fire rate: 0.05
  Action: System -> Wait 5 seconds
  Action: Gun (WeaponKit) -> Set fire rate: Gun.OldRate
```

If the player can get a second RapidFire during those 5 seconds, use a fixed number in the last action. Otherwise the fast value is saved as the old one.

## 12. Actions Reference

### Firing

| Action | Description |
| --- | --- |
| Fire | Fire the weapon, if it is ready. Use it every tick for Automatic, Charge and Spin-up. |
| Set fire mode | Choose Single shot, Automatic, Burst, Charge or Spin-up. |
| Set fire rate | Set the seconds between shots. Lower is faster. |
| Set burst count | Set how many shots a burst fires. |
| Set bullets per shot | Set how many bullets a shot fires, and how wide they spread. |
| Set charge time | Set the seconds to a full charge, or until Spin-up reaches full speed. |
| Reset fire cooldown | Let the weapon fire again right away. |

### Ammo

| Action | Description |
| --- | --- |
| Set ammo | Set the current, max or reserve ammo. Use -1 for infinite max or reserve ammo. |
| Add ammo | Add to the current or reserve ammo. A negative amount takes ammo away. |

### Reload

| Action | Description |
| --- | --- |
| Reload | Start reloading, unless the weapon is full or already reloading. An Overheat weapon cools down. |
| Reload instantly | Fill the weapon right away. It uses no reserve ammo and does not trigger On reload finished. |
| Cancel reload | Stop reloading. Bullets that are already loaded stay in the weapon. |
| Set reload type | Choose Magazine, Per bullet, Speed reload, Passive or Overheat. |
| Set reload time | Set the seconds for a reload. |
| Set auto reload | Choose if the weapon reloads by itself when it is fired while empty. |

## 13. Conditions Reference

All of these can be inverted, except Compare ammo. There, choose another comparison.

| Condition | Description |
| --- | --- |
| Can fire | True when the weapon is ready: it has ammo, is not reloading and the fire rate time has passed. |
| Is fire mode | True while the weapon uses the chosen fire mode. |
| Is ammo full | True when the weapon has all the ammo it can hold. Always true for infinite ammo. |
| Compare ammo | Compare the current, max or reserve ammo with a number. |
| Is reloading | True while the weapon is reloading, or is too hot to fire. |
| Is reload type | True while the weapon uses the chosen reload type. |

## 14. Expressions Reference

| Expression | Returns | Description |
| --- | --- | --- |
| CurrentAmmo | Number | The ammo in the weapon. |
| MaxAmmo | Number | The most ammo the weapon can hold. -1 is infinite. |
| ReserveAmmo | Number | The spare ammo. -1 is infinite. |
| AmmoPercent | Number | How full the weapon is, from 0 to 1. 0 for infinite ammo. |
| FireMode | Text | "single", "automatic", "burst", "charge" or "spin_up". |
| FireRate | Number | Seconds between shots. |
| BurstCount | Number | Shots in a burst. |
| SpreadAngle | Number | In On fired: the angle to add for this bullet, in degrees. 0 at any other time. |
| ChargeProgress | Number | How far Charge or Spin-up is, from 0 to 1. |
| FireCooldown | Number | Seconds until the weapon can fire again. |
| FireCooldownProgress | Number | How ready the next shot is, from 0 to 1. |
| ReloadType | Text | "magazine", "per_bullet", "speed_reload", "passive_reload" or "overheat". |
| ReloadTime | Number | Seconds for a reload. |
| ReloadProgress | Number | How far the reload is, from 0 to 1. 0 while not reloading. |
| Heat | Number | How hot an Overheat weapon is, from 0 to 1. 0 for the other types. |

## 15. Triggers Reference

| Trigger | Description |
| --- | --- |
| On fired | For every bullet, including each shot of a burst and each bullet of a shotgun. Create your bullet here. |
| On out of ammo | When Fire is used while the weapon is empty. Not for Overheat. |
| On ammo added | When Add ammo puts ammo in the weapon. |
| On reload started | When a reload starts, Passive starts refilling, or Overheat gets too hot. |
| On bullet loaded | For each bullet that Per bullet or Passive puts in the weapon. |
| On reload finished | When a reload is done, Passive is full, or Overheat is cool again. |

## 16. System Use Cases

Small examples that show one part of WeaponKit at a time.

### Firing

Decides when a shot is allowed, and tells you with On fired.

**A. A shot counter.** Scenario: count how many bullets the player fired.

```text
Event: Gun (WeaponKit) -> On fired
  Action: System -> Add 1 to ShotsFired
  // counting clicks would also count the shots that were refused
```

**B. A shot you can hold ready.** Scenario: a cannon shows a green light when it can fire.

```text
Event: Cannon (WeaponKit) -> Can fire
  Action: Light -> Set color to green

Event: Cannon (WeaponKit) -> Can fire (inverted)
  Action: Light -> Set color to red
```

**C. A reward for a hit.** Scenario: a hit lets the slow cannon fire again at once.

```text
Event: Shell -> On collision with Tank
  Action: Cannon (WeaponKit) -> Reset fire cooldown
```

### Fire modes

Decides how the shots come out.

**A. A switch on the rifle.** Scenario: press B to change between single and burst.

```text
Event: Keyboard -> On B pressed
  Sub-event: Rifle (WeaponKit) -> Is fire mode Single shot
    Action: Rifle (WeaponKit) -> Set fire mode: Burst
  Sub-event: System -> Else
    Action: Rifle (WeaponKit) -> Set fire mode: Single shot
```

The Else matters. With two separate events, the second one would switch it back at once.

**B. A glow that grows.** Scenario: the gun lights up while it charges.

```text
Event: System -> Every tick
  Action: Glow -> Set opacity to 100 * Gun.WeaponKit.ChargeProgress
```

**C. A longer burst.** Scenario: each kill adds a shot to the burst, up to 8.

```text
Event: Enemy -> On destroyed
  Action: Rifle (WeaponKit) -> Set burst count: min(Rifle.WeaponKit.BurstCount + 1, 8)
```

### Ammo

Counts what is in the weapon and what is spare.

**A. Low ammo warning.** Scenario: the ammo text turns red at 5 bullets.

```text
Event: Gun (WeaponKit) -> Compare ammo: Current ammo <= 5
  Action: AmmoText -> Set font color to red

Event: Gun (WeaponKit) -> Compare ammo: Current ammo > 5
  Action: AmmoText -> Set font color to white
```

**B. Do not waste a pickup.** Scenario: a full weapon leaves the box on the ground.

```text
Event: Player -> Is overlapping AmmoBox
  Condition: Gun (WeaponKit) -> Is ammo full (inverted)
  Action: Gun (WeaponKit) -> Add ammo: 10 to Current ammo
  Action: AmmoBox -> Destroy
```

**C. An alternate fire that costs more.** Scenario: a right click fires a rocket for 5 bullets.

```text
Event: Mouse -> On Right button clicked
  Condition: Gun (WeaponKit) -> Compare ammo: Current ammo >= 5
  Action: Gun (WeaponKit) -> Add ammo: -5 to Current ammo
  Action: Gun -> Spawn another object: Rocket at image point "Muzzle"
```

### Reloading

Brings the ammo back.

**A. A reload ring.** Scenario: a bar above the player fills during the reload.

```text
Event: Gun (WeaponKit) -> Is reloading
  Action: ReloadBar -> Set position to (Player.X, Player.Y - 40)
  Action: ReloadBar -> Set width to 60 * Gun.WeaponKit.ReloadProgress
```

**B. No reload while running.** Scenario: sprinting stops the reload.

```text
Event: Keyboard -> On Shift pressed
  Action: Gun (WeaponKit) -> Cancel reload
```

**C. A perk for fast reloads.** Scenario: a perk halves the reload time.

```text
Event: System -> On function "GetFastHands"
  Action: Gun (WeaponKit) -> Set reload time: Gun.WeaponKit.ReloadTime / 2
```

### Heat

Limits a weapon by how long it fires, not by ammo.

**A. A warning sound.** Scenario: a beep plays when the gun is almost too hot.

```text
Event: System -> Compare two values: Gun.WeaponKit.Heat >= 0.8
  Condition: System -> Trigger once
  Action: Audio -> Play "beep"
```

**B. Cold water.** Scenario: standing in water cools the gun faster.

```text
Event: System -> Every 0.2 seconds
  Condition: Player -> Is overlapping Water
  Action: Gun (WeaponKit) -> Add ammo: 2 to Current ammo
  // for Overheat, more ammo means less heat
```

## 17. Game Use Cases

### 1. The simplest pistol

**Scenario:** The player clicks to shoot and the gun reloads by itself.

Properties: Max ammo 6, Starting ammo 6, Fire rate 0.25, Reload time 1.

```text
Event: Mouse -> On Left button clicked
  Action: Gun (WeaponKit) -> Fire

Event: Gun (WeaponKit) -> On fired
  Action: Gun -> Spawn another object: Bullet at image point "Muzzle"
```

Auto reload is on by default, so there is no reload event.

### 2. Machine gun that gets less accurate

**Scenario:** A machine gun is precise for the first shots, and spreads more the longer it fires.

Properties: Fire mode Automatic, Max ammo 30, Fire rate 0.08. The gun has an instance variable `Kick`.

```text
Event: Mouse -> Left button is down
  Action: Gun (WeaponKit) -> Fire

Event: Gun (WeaponKit) -> On fired
  Action: Gun -> Spawn another object: Bullet at image point "Muzzle"
  Action: Bullet -> Set angle to Gun.Angle + Gun.WeaponKit.SpreadAngle degrees
  Action: Gun -> Set Kick to min(Gun.Kick + 1, 16)

Event: System -> Every tick
  Action: Gun -> Set Kick to max(Gun.Kick - 10 * dt, 0)
  Action: Gun (WeaponKit) -> Set bullets per shot: 1 with a spread of Gun.Kick
```

With 1 bullet per shot, the direction is random inside the spread.

### 3. Pump shotgun that can stop its reload

**Scenario:** Shells go in one by one, and the player can fire before the shotgun is full.

Properties: Max ammo 6, Fire rate 0.8, Reload type Per bullet, Reload time 3, Bullets per shot 6, Spread 24.

```text
Event: Mouse -> On Left button clicked
  Condition: Shotgun (WeaponKit) -> Compare ammo: Current ammo > 0
  Action: Shotgun (WeaponKit) -> Cancel reload
  Action: Shotgun (WeaponKit) -> Fire

Event: Shotgun (WeaponKit) -> On fired
  Action: Shotgun -> Spawn another object: Bullet at image point "Muzzle"
  Action: Bullet -> Set angle to Shotgun.Angle + Shotgun.WeaponKit.SpreadAngle degrees

Event: Shotgun (WeaponKit) -> On bullet loaded
  Action: Audio -> Play "shell"
```

The ammo condition matters. Without it, clicking with an empty shotgun would cancel the reload and never load a shell.

### 4. Burst rifle with recoil

**Scenario:** Every click fires three quick shots that push the gun up a little.

Properties: Fire mode Burst, Burst count 3, Burst delay 0.06, Fire rate 0.5.

```text
Event: Mouse -> On Left button clicked
  Action: Rifle (WeaponKit) -> Fire

Event: Rifle (WeaponKit) -> On fired
  Action: Rifle -> Spawn another object: Bullet at image point "Muzzle"
  Action: Rifle -> Rotate 3 degrees counter-clockwise
  Action: Audio -> Play "shot"
```

The whole burst uses 1 ammo, so Max ammo 10 means 10 bursts.

### 5. Bow with a minimum pull

**Scenario:** A longer pull shoots further, and a pull that is too short does not shoot at all.

Properties: Fire mode Charge, Charge time 1, Max ammo 10, Fire rate 0.4.

```text
Event: Mouse -> Left button is down
  Action: Bow (WeaponKit) -> Fire

Event: Bow (WeaponKit) -> On fired
  Condition: System -> Compare two values: Bow.WeaponKit.ChargeProgress < 0.3
  Action: Bow (WeaponKit) -> Add ammo: 1 to Current ammo
  // too weak: give the arrow back and create nothing

Event: Bow (WeaponKit) -> On fired
  Condition: System -> Compare two values: Bow.WeaponKit.ChargeProgress >= 0.3
  Action: Bow -> Spawn another object: Arrow at image point "Muzzle"
  Action: Arrow (Bullet) -> Set speed to 300 + 800 * Bow.WeaponKit.ChargeProgress
```

Giving the arrow back also triggers On ammo added. Keep pickup sounds in the pickup event.

### 6. Bolt-action sniper with a scope

**Scenario:** A slow, strong rifle zooms in with the right button and hides the scope between shots.

Properties: Max ammo 5, Fire rate 1.5, Reload time 2.5.

```text
Event: Mouse -> On Left button clicked
  Action: Sniper (WeaponKit) -> Fire

Event: Mouse -> Right button is down
  Condition: Sniper (WeaponKit) -> Can fire
  Action: Scope -> Set visible
  Action: System -> Set layer "Game" scale to 2

Event: Sniper (WeaponKit) -> Can fire (inverted)
  Action: Scope -> Set invisible
  Action: System -> Set layer "Game" scale to 1

Event: Mouse -> On Right button released
  Action: Scope -> Set invisible
  Action: System -> Set layer "Game" scale to 1

Event: Bullet -> On collision with EnemyHead
  Action: Sniper (WeaponKit) -> Reset fire cooldown
  // a headshot lets the player fire again at once
```

### 7. Minigun that spins up and overheats

**Scenario:** The minigun starts slowly, becomes very fast, and locks if the player holds the button too long.

Properties: Fire mode Spin-up, Charge time 1.5, Fire rate 0.05, Reload type Overheat, Max ammo 60, Starting ammo 60, Reload time 3, Spread 8.

```text
Event: Mouse -> Left button is down
  Action: Minigun (WeaponKit) -> Fire

Event: Minigun (WeaponKit) -> On fired
  Action: Minigun -> Spawn another object: Bullet at image point "Muzzle"
  Action: Bullet -> Set angle to Minigun.Angle + Minigun.WeaponKit.SpreadAngle degrees

Event: System -> Every tick
  Action: Player (8Direction) -> Set max speed to 200 - 120 * Minigun.WeaponKit.ChargeProgress
  Action: HeatBar -> Set width to 200 * Minigun.WeaponKit.Heat

Event: Minigun (WeaponKit) -> On reload started
  Action: StatusText -> Set text to "Too hot!"

Event: Minigun (WeaponKit) -> On reload finished
  Action: StatusText -> Set text to ""
```

### 8. Laser with a battery

**Scenario:** A laser uses energy that comes back by itself, so the player has to choose when to fire.

Properties: Fire mode Automatic, Max ammo 20, Starting ammo 20, Reload type Passive, Reload time 0.3, Auto reload off.

```text
Event: Mouse -> Left button is down
  Action: Laser (WeaponKit) -> Fire

Event: Laser (WeaponKit) -> On fired
  Action: Laser -> Spawn another object: Beam at image point "Muzzle"

Event: System -> Every tick
  Action: EnergyBar -> Set width to 200 * Laser.WeaponKit.AmmoPercent
```

The energy also comes back while firing. A Reload time shorter than the Fire rate means the laser never runs out.

### 9. Spare ammo without losing bullets

**Scenario:** The classic shooter rule: a reload tops up the magazine from the spare ammo, and nothing is thrown away.

Properties: Max ammo 6, Reload type Magazine, Reserve ammo 24, Auto reload off. The gun has instance variables `Before` and `Loaded`.

```text
Event: Keyboard -> On R pressed
  Condition: Gun (WeaponKit) -> Compare ammo: Reserve ammo > 0
  Action: Gun (WeaponKit) -> Reload

Event: Gun (WeaponKit) -> On reload started
  Action: Gun -> Set Before to Gun.WeaponKit.CurrentAmmo

Event: Gun (WeaponKit) -> On reload finished
  Action: Gun -> Set Loaded to min(Gun.WeaponKit.MaxAmmo - Gun.Before, Gun.WeaponKit.ReserveAmmo)
  Action: Gun (WeaponKit) -> Set ammo: Current ammo to Gun.Before + Gun.Loaded
  Action: Gun (WeaponKit) -> Add ammo: -Gun.Loaded to Reserve ammo

Event: System -> Every tick
  Action: AmmoText -> Set text to Gun.WeaponKit.CurrentAmmo & " / " & Gun.WeaponKit.ReserveAmmo
```

With 2 bullets in the gun and 3 spare, a reload gives 5 and 0. Do not use infinite reserve ammo here.

### 10. Ammo crates

**Scenario:** Yellow crates fill the weapon, blue crates add spare magazines.

Properties: Reload type Speed reload, Max ammo 12, Reserve ammo 24. The Crate has an instance variable `Kind`.

```text
Event: Player -> On collision with Crate
  Condition: Crate -> Kind = "magazine"
  Action: Gun (WeaponKit) -> Add ammo: Gun.WeaponKit.MaxAmmo to Reserve ammo
  Action: Crate -> Destroy

Event: Player -> On collision with Crate
  Condition: Crate -> Kind = "bullets"
  Condition: Gun (WeaponKit) -> Is ammo full (inverted)
  Action: Gun (WeaponKit) -> Add ammo: 6 to Current ammo
  Action: Crate -> Destroy

Event: Gun (WeaponKit) -> On ammo added
  Action: Audio -> Play "pickup"
```

For Speed reload, give reserve ammo in full magazines. A smaller rest cannot be used.

### 11. Switching between weapons

**Scenario:** The player carries three guns, and each gun remembers its own ammo.

```text
Layer structure:
  HUD       AmmoText
  Game      Player, Gun (three copies), Bullet, Enemy
```

The Gun has an instance variable `Slot`: 0, 1 or 2. Each copy has its own WeaponKit properties. `Weapon` is a global variable.

```text
Event: Keyboard -> On Space pressed
  Action: Gun (WeaponKit) -> Cancel reload
  Action: System -> Set Weapon to (Weapon + 1) % 3

Event: System -> Every tick
  Action: Gun -> Set position to Player
  Action: Gun -> Set invisible

Event: Gun -> Slot = Weapon
  Action: Gun -> Set visible
  Action: AmmoText -> Set text to Gun.WeaponKit.CurrentAmmo & " / " & Gun.WeaponKit.MaxAmmo

Event: Mouse -> Left button is down
  Condition: Gun -> Slot = Weapon
  Action: Gun (WeaponKit) -> Fire

Event: Gun (WeaponKit) -> On fired
  Action: Gun -> Spawn another object: Bullet at image point "Muzzle"
  Action: Bullet -> Set angle to Gun.Angle + Gun.WeaponKit.SpreadAngle degrees
```

Remove the Cancel reload action to let a gun keep reloading while it is put away.

### 12. A pistol in each hand

**Scenario:** The left button fires the left pistol, the right button fires the right one.

```text
Event: Mouse -> On Left button clicked
  Condition: Gun -> Hand = "left"
  Action: Gun (WeaponKit) -> Fire

Event: Mouse -> On Right button clicked
  Condition: Gun -> Hand = "right"
  Action: Gun (WeaponKit) -> Fire

Event: Keyboard -> On R pressed
  Action: Gun (WeaponKit) -> Reload
  // no condition, so both pistols reload

Event: Gun (WeaponKit) -> On fired
  Action: Gun -> Spawn another object: Bullet at image point "Muzzle"
```

### 13. Tower defense turret

**Scenario:** Each tower aims at the closest enemy in range and fires by itself.

Properties: Fire mode Automatic, Fire rate 0.6, Max ammo -1.

```text
Event: System -> For each Tower
  Condition: Enemy -> Pick nearest to (Tower.X, Tower.Y)
  Condition: System -> Compare two values: distance(Tower.X, Tower.Y, Enemy.X, Enemy.Y) < Tower.Range
  Action: Tower -> Set angle toward (Enemy.X, Enemy.Y)
  Action: Tower (WeaponKit) -> Fire

Event: Tower (WeaponKit) -> On fired
  Action: Tower -> Spawn another object: Bullet at image point "Muzzle"
```

For each is important. Without it, all towers use the enemy that is closest to the first tower.

### 14. Enemy that is weak while it reloads

**Scenario:** A soldier fires at the player, and comes out of cover to reload.

Properties: Fire mode Burst, Max ammo 4, Fire rate 1, Reload time 2.5.

```text
Event: Soldier -> Has line of sight to Player
  Action: Soldier -> Set angle toward (Player.X, Player.Y)
  Action: Soldier (WeaponKit) -> Fire

Event: Soldier (WeaponKit) -> On fired
  Action: Soldier -> Spawn another object: EnemyBullet at image point "Muzzle"

Event: Soldier (WeaponKit) -> On reload started
  Action: Soldier -> Set animation to "Reloading"

Event: Bullet -> On collision with Soldier
  Condition: Soldier (WeaponKit) -> Is reloading
  Action: Soldier -> Subtract 3 from Health

Event: Bullet -> On collision with Soldier
  Condition: Soldier (WeaponKit) -> Is reloading (inverted)
  Action: Soldier -> Subtract 1 from Health
```

### 15. Boss with a new pattern in every phase

**Scenario:** The boss fires aimed shots, then wide shots, then turning circles of bullets.

Properties: Fire mode Automatic, Max ammo -1, Fire rate 0.8. The Boss has the instance variables `Phase`, `Health` and `AimAngle`.

```text
Event: System -> Every tick
  Action: Boss (WeaponKit) -> Fire

Event: Boss -> Phase < 3
  Action: Boss -> Set AimAngle to angle(Boss.X, Boss.Y, Player.X, Player.Y)

Event: Boss -> Health <= 60
  Condition: Boss -> Phase = 1
  Action: Boss -> Set Phase to 2
  Action: Boss (WeaponKit) -> Set bullets per shot: 7 with a spread of 90

Event: Boss -> Health <= 30
  Condition: Boss -> Phase = 2
  Action: Boss -> Set Phase to 3
  Action: Boss (WeaponKit) -> Set bullets per shot: 16 with a spread of 360
  Action: Boss (WeaponKit) -> Set fire rate: 0.4

Event: Boss (WeaponKit) -> On fired
  Action: Boss -> Spawn another object: EnemyBullet at image point "Center"
  Action: EnemyBullet -> Set angle to Boss.AimAngle + Boss.WeaponKit.SpreadAngle degrees

Event: Boss -> Phase = 3
  Action: Boss -> Add 40 * dt to AimAngle
  // the circles turn, so the player has to keep moving
```

### 16. Dash with two charges

**Scenario:** The player can dash twice, and each dash comes back after 1.5 seconds. No gun at all.

Properties on the Player: Max ammo 2, Starting ammo 2, Fire rate 0.25, Reload type Passive, Reload time 1.5, Auto reload off.

```text
Event: Keyboard -> On Shift pressed
  Action: Player (WeaponKit) -> Fire

Event: Player (WeaponKit) -> On fired
  Action: Player (Bullet) -> Set enabled
  Action: System -> Wait 0.15 seconds
  Action: Player (Bullet) -> Set disabled

Event: System -> Every tick
  Action: DashIcons -> Set width to 32 * Player.WeaponKit.CurrentAmmo
```

The dash itself is Construct's Bullet behavior on the Player, with **Enabled** turned off in its properties. Rename WeaponKit to `Dash`, and your events read `Player.Dash.CurrentAmmo`.

### 17. Perfect reload

**Scenario:** Press R again at the right moment, and the reload is finished at once.

Properties: Reload type Magazine, Reload time 1.5.

```text
Event: Keyboard -> On R pressed
  Condition: Gun (WeaponKit) -> Is reloading
  Condition: System -> Compare two values: Gun.WeaponKit.ReloadProgress >= 0.6
  Condition: System -> Compare two values: Gun.WeaponKit.ReloadProgress <= 0.8
  Action: Gun (WeaponKit) -> Reload instantly
  Action: Audio -> Play "perfect"

Event: Keyboard -> On R pressed
  Action: Gun (WeaponKit) -> Reload
  // does nothing if the gun is full or already reloading
```

Keep the events in this order. Reload instantly does not trigger On reload finished, so hide the reload bar with Is reloading (inverted).

### 18. Power-up that wears off

**Scenario:** For 6 seconds the gun fires faster and never runs out.

`PowerUntil` is a global variable. This version also works if the player gets a second power-up in time.

```text
Event: Player -> On collision with PowerUp
  Action: PowerUp -> Destroy
  Action: System -> Set PowerUntil to time + 6
  Action: Gun (WeaponKit) -> Set ammo: Max ammo to -1
  Action: Gun (WeaponKit) -> Set fire rate: 0.05

Event: System -> Compare two values: time >= PowerUntil
  Condition: Gun (WeaponKit) -> Compare ammo: Max ammo > 1000
  Action: Gun (WeaponKit) -> Set ammo: Max ammo to 30
  Action: Gun (WeaponKit) -> Set fire rate: 0.15
```

Infinite counts as more than any number, so `Max ammo > 1000` means "still powered up".

### 19. Upgrade shop

**Scenario:** Coins buy a bigger magazine, a faster gun or an extra bullet.

```text
Event: Touch -> On tapped ButtonMagazine
  Condition: System -> Coins >= 50
  Action: System -> Subtract 50 from Coins
  Action: Gun (WeaponKit) -> Set ammo: Max ammo to Gun.WeaponKit.MaxAmmo + 5
  Action: Gun (WeaponKit) -> Reload instantly

Event: Touch -> On tapped ButtonSpeed
  Condition: System -> Coins >= 80
  Action: System -> Subtract 80 from Coins
  Action: Gun (WeaponKit) -> Set fire rate: max(0.05, Gun.WeaponKit.FireRate * 0.85)

Event: Touch -> On tapped ButtonBullets
  Condition: System -> Coins >= 200
  Action: System -> Subtract 200 from Coins
  Action: System -> Add 1 to BulletLevel
  Action: Gun (WeaponKit) -> Set bullets per shot: BulletLevel with a spread of 8 * (BulletLevel - 1)
```

There is no expression for bullets per shot, so the level is a global variable. It starts at 1.

### 20. Magic staff with mana

**Scenario:** Mana comes back slowly, and a charged fireball is bigger and costs more.

Properties: Fire mode Charge, Charge time 1.2, Max ammo 10, Starting ammo 10, Reload type Passive, Reload time 1, Auto reload off.

```text
Event: Mouse -> Left button is down
  Action: Staff (WeaponKit) -> Fire

Event: Staff (WeaponKit) -> On fired
  Action: Staff -> Spawn another object: Fireball at image point "Muzzle"
  Action: Fireball -> Set scale to 0.5 + 1.5 * Staff.WeaponKit.ChargeProgress
  Action: Fireball -> Set Damage to 5 + 30 * Staff.WeaponKit.ChargeProgress
  Action: Staff (WeaponKit) -> Add ammo: -round(3 * Staff.WeaponKit.ChargeProgress) to Current ammo
  // a shot costs 1 mana by itself, and up to 3 more for a full charge

Event: System -> Every tick
  Action: ManaBar -> Set width to 200 * Staff.WeaponKit.AmmoPercent
```

### 21. Grenades with a power meter

**Scenario:** Hold G to choose how far to throw, and let go to throw.

Properties: Fire mode Charge, Charge time 0.8, Max ammo 3, Starting ammo 3, Fire rate 1, Auto reload off. The behavior is on the Player and renamed to `Grenades`.

```text
Event: Keyboard -> G is down
  Action: Player (Grenades) -> Fire

Event: System -> Every tick
  Action: PowerMeter -> Set width to 80 * Player.Grenades.ChargeProgress

Event: Player (Grenades) -> On fired
  Action: Player -> Spawn another object: Grenade at image point "Hand"
  Action: Grenade (Bullet) -> Set speed to 150 + 450 * Player.Grenades.ChargeProgress
  Action: Grenade (Bullet) -> Set gravity to 600

Event: Player -> On collision with GrenadeBox
  Action: Player (Grenades) -> Add ammo: 1 to Current ammo
  Action: GrenadeBox -> Destroy
```

An object can have more than one WeaponKit. Give each one a clear name.

### 22. Flamethrower with fuel

**Scenario:** A stream of flames uses fuel, and the flame sound plays only while it burns.

Properties: Fire mode Automatic, Fire rate 0.03, Max ammo 200, Starting ammo 200, Spread 20, Auto reload off.

```text
Event: Mouse -> Left button is down
  Action: Flamer (WeaponKit) -> Fire

Event: Flamer (WeaponKit) -> On fired
  Action: Flamer -> Spawn another object: Flame at image point "Muzzle"
  Action: Flame -> Set angle to Flamer.Angle + Flamer.WeaponKit.SpreadAngle degrees

Event: Mouse -> Left button is down
  Condition: Flamer (WeaponKit) -> Compare ammo: Current ammo > 0
  Condition: Audio -> Tag "fire" is playing (inverted)
  Action: Audio -> Play "flames" looping with tag "fire"

Event: Mouse -> On Left button released
  Action: Audio -> Stop "fire"

Event: Flamer (WeaponKit) -> On out of ammo
  Action: Audio -> Stop "fire"
```

Destroy the flames with a Fade behavior, so they do not pile up outside the screen.

### 23. Twin-stick shooter with a gamepad

**Scenario:** Pushing the right stick aims and fires at the same time.

Properties: Fire mode Automatic, Max ammo -1, Fire rate 0.12.

```text
Event: System -> Compare two values: distance(0, 0, Gamepad.Axis(0, 2), Gamepad.Axis(0, 3)) > 40
  Action: Ship -> Set angle to angle(0, 0, Gamepad.Axis(0, 2), Gamepad.Axis(0, 3)) degrees
  Action: Ship (WeaponKit) -> Fire

Event: Ship (WeaponKit) -> On fired
  Action: Ship -> Spawn another object: Bullet at image point "Muzzle"
```

### 24. Fire button for mobile

**Scenario:** A button on the screen fires any weapon, whatever its fire mode is.

```text
Layer structure:
  Controls  FireButton, ReloadButton (parallax 0, 0)
  Game      Player, Gun, Bullet, Enemy
```

```text
Event: Touch -> On touched FireButton
  Action: Gun (WeaponKit) -> Fire

Event: Touch -> Is touching FireButton
  Condition: Gun (WeaponKit) -> Is fire mode Single shot (inverted)
  Condition: Gun (WeaponKit) -> Is fire mode Burst (inverted)
  Action: Gun (WeaponKit) -> Fire

Event: Touch -> On touched ReloadButton
  Action: Gun (WeaponKit) -> Reload
```

If the finger slides off the button, a charged shot fires, just like when the player lets go.

### 25. Tank with a cannon and a machine gun

**Scenario:** One tank has two weapons that fire at the same time.

Add WeaponKit twice to the Tank, and rename the behaviors to `Cannon` and `MachineGun`.

```text
Event: Mouse -> On Left button clicked
  Action: Tank (Cannon) -> Fire

Event: Mouse -> Right button is down
  Action: Tank (MachineGun) -> Fire

Event: Tank (Cannon) -> On fired
  Action: Tank -> Spawn another object: Shell at image point "Cannon"

Event: Tank (MachineGun) -> On fired
  Action: Tank -> Spawn another object: Bullet at image point "MachineGun"
  Action: Bullet -> Set angle to Tank.Angle + Tank.MachineGun.SpreadAngle degrees
```

Each behavior has its own ammo, reload and triggers.

### 26. Gun that can jam

**Scenario:** An old gun jams now and then, and the player presses F to fix it.

The Gun has a boolean instance variable `Jammed`.

```text
Event: Mouse -> On Left button clicked
  Condition: Gun -> Is Jammed (inverted)
  Action: Gun (WeaponKit) -> Fire

Event: Gun (WeaponKit) -> On fired
  Action: Gun -> Spawn another object: Bullet at image point "Muzzle"

Event: Gun (WeaponKit) -> On fired
  Condition: System -> Compare two values: random(1) < 0.05
  Action: Gun -> Set Jammed to true
  Action: StatusText -> Set text to "Jammed! Press F"

Event: Keyboard -> On F pressed
  Action: Gun -> Set Jammed to false
  Action: StatusText -> Set text to ""
```

This is the pattern for every lock: a stunned player, a cutscene or a safe zone. Do not use Fire while it is true.

### 27. Slow motion and pause

**Scenario:** The game slows down while the player aims, and stops in the pause menu.

All input events are in a group called `Input`.

```text
Event: Keyboard -> On Shift pressed
  Action: System -> Set time scale to 0.3
  Action: System -> Set object time scale of Player to 1
  Action: System -> Set object time scale of Gun to 1
  // the player's gun keeps its normal speed, the enemies' guns are slow

Event: Keyboard -> On Shift released
  Action: System -> Set time scale to 1

Event: Keyboard -> On Escape pressed
  Action: System -> Set time scale to 0
  Action: System -> Set group "Input" deactivated
```

Turn the input group off for the pause. Reloads and fire rates stop at time scale 0, but a weapon that is ready can still fire once.

### 28. Keep the ammo on the next level

**Scenario:** The player goes to another layout with the ammo they have left.

`SavedAmmo` and `SavedReserve` are global variables. SavedAmmo starts at -1.

```text
Event: System -> On end of layout
  Action: System -> Set SavedAmmo to Gun.WeaponKit.CurrentAmmo
  Action: System -> Set SavedReserve to Gun.WeaponKit.ReserveAmmo

Event: System -> On start of layout
  Condition: System -> SavedAmmo >= 0
  Action: Gun (WeaponKit) -> Set ammo: Current ammo to SavedAmmo
  Action: Gun (WeaponKit) -> Set ammo: Reserve ammo to SavedReserve
```

If the Gun is a **Global** object, it goes to the next layout by itself and you do not need these events.

### Other game use cases

**Top-down shooter.** Give each weapon its own fire mode and reload type, and use the `Slot` pattern from use case 11. The two events for Fire and On fired stay the same for the whole arsenal.

**Run and gun platformer.** Use Automatic with infinite ammo for the basic gun, and limited ammo for special weapons. Go back to the basic gun when Compare ammo says a special weapon is empty.

**Space shooter.** Start with one bullet per shot and raise it to 3 and 5 with a wider spread for each power-up. Overheat works well for a main laser that should not fire all the time.

**Bullet hell.** Use 360 degrees of spread for circles, and turn the aim angle a little for each shot to make spirals. Every enemy type is one object with different properties.

**Tower defense.** Each tower type is a set of properties: a slow cannon, a fast machine gun, a wide shotgun tower. Upgrades change the fire rate and bullets per shot of one tower only.

**Survival horror.** Use small magazines, long reloads and little spare ammo. On out of ammo with a dry click sound makes an empty gun scary.

**Roguelike.** Every item changes one number: fire rate, burst count, spread or charge time. The effects add up without new events for each combination.

**Battle royale or arena shooter.** Reserve ammo and Speed reload make players think about when to reload. Per bullet reloads give shotguns their own rhythm.

**Zombie wave game.** Passive ammo for the pistol means the player is never helpless. Between waves, use Reload instantly to start with full weapons.

**Stealth game.** A Charge weapon with a high minimum pull becomes a silent bow. A single shot with a long reload makes every miss matter.

**Tank game.** Use one shell, a reload of a few seconds and a bar with `ReloadProgress`. A second WeaponKit adds a machine gun that overheats.

**Naval battles.** Each side of the ship is a weapon with several bullets per shot, for a full broadside. The long reload gives time to turn the ship.

**Racing with weapons.** Give a car 3 rockets with Max ammo 3, and fill them with pickups. Without a pickup there is no reload, so turn Auto reload off.

**Mech or vehicle combat.** Put several WeaponKit behaviors on one vehicle, each with its own heat or ammo. The player manages arms, shoulders and missiles at the same time.

**Fantasy action RPG.** Spells are weapons: mana is Passive ammo, and stronger spells use Charge. A wand upgrade changes the charge time.

**Archery game.** Charge gives the power of the shot, and Max ammo is the number of arrows in the round. `ChargeProgress` can also move the string and the arms.

**Golf or mini golf.** The swing is a Charge weapon with infinite ammo. Use `ChargeProgress` for the power of the ball, and count On fired for the number of strokes.

**Basketball or throwing game.** Hold to choose the power, let go to throw. Max ammo is the number of balls, and the game ends when it is empty and the last ball has landed.

**Fishing game.** The cast is a Charge shot: a longer hold throws the line further. Max ammo is the bait, and a bait shop uses Add ammo.

**Firefighter or cleaning game.** A water hose is an Automatic weapon with a tank. Standing next to a hydrant uses Add ammo a few times each second.

**Photo safari.** The camera has 12 photos, a slow fire rate and a reload to change the film. On fired takes the picture instead of creating a bullet.

**Farming game.** A seed bag or watering can has a limited number of uses. Reload it at the well with Reload, only while the player is close enough.

**Platformer with abilities.** Dashes, double jumps or wall kicks are Passive ammo with a maximum of 2 or 3. The icons on the screen use `CurrentAmmo`.

**Fighting game.** A special move with 1 ammo and a 5 second Passive reload is a cooldown. A burst of 3 is a quick combo from one button.

**Idle or clicker game.** Automatic weapons fire without input, and upgrades lower the fire rate. Many small turrets each work by themselves.

**Boss rush.** Give the boss the Spin-up mode, so players hear the attack coming and can run for cover. Use the reload as the moment to attack.

**Party game.** Give every player the same object with an instance variable for the player number. Each one has separate ammo, so four players need no extra events.

**Puzzle shooter.** Give each level exactly the number of shots it needs, with Set ammo at the start of the layout. Restart when the weapon is empty and the puzzle is not solved.

## 18. C3 Debugger

Preview with **Debug layout** (in the menu of the Preview button), and select a weapon in the inspector. Its section has the name of the behavior.

| Field | What it means | Can you change it? |
| --- | --- | --- |
| currentAmmo | The ammo in the weapon, or Infinite. | Yes |
| maxAmmo | The most ammo it can hold, or Infinite. | Yes |
| fireMode | The current fire mode. | No |
| reloadType | The current reload type. | No |
| isReloading | True while reloading or too hot. | No |
| chargeProgress | How far Charge or Spin-up is, 0 to 1. | No |
| heat | How hot an Overheat weapon is, 0 to 1. | No |
| reloadProgress | How far the reload is, 0 to 1. | No |
| reserveAmmo | The spare ammo, or Infinite. | Yes |

Use it to answer "why does it not fire?": look at currentAmmo and isReloading first. Set currentAmmo to 0 to test the empty weapon without firing 30 bullets.

## 19. Scripting

You can use WeaponKit from JavaScript or TypeScript. You reach it through the object, with the name of the behavior in your project:

```js
const gun = runtime.objects.Gun.getFirstInstance();
const kit = gun.behaviors.WeaponKit;

kit.Fire();
```

If you renamed the behavior to `Dash`, use `gun.behaviors.Dash`.

### Actions from a script

Each action is a method, and it does exactly the same as the action in the event sheet. Some method names are different from the names in the editor, because they stay the same for older projects:

| In the editor | In a script |
| --- | --- |
| Fire | `Fire()` |
| Set fire mode | `SetFireMode(mode)` |
| Set fire rate | `SetFireRate(seconds)` |
| Set burst count | `SetBurstCount(shots)` |
| Set bullets per shot | `SetSpread(bullets, degrees)` |
| Set charge time | `SetChargeTime(seconds)` |
| Reset fire cooldown | `ResetFireCooldown()` |
| Set ammo | `SetAmmo(which, amount)` |
| Add ammo | `AddToAmmo(which, amount)` |
| Reload | `Reload()` |
| Reload instantly | `InstantReload()` |
| Cancel reload | `CancelReload()` |
| Set reload type | `SetReloadType(type)` |
| Set reload time | `SetReloadTime(seconds)` |
| Set auto reload | `SetAutoReload(enabled)` |

A list is a number that starts at 0, in the order of the editor:

| Parameter | Values |
| --- | --- |
| mode | 0 Single shot, 1 Automatic, 2 Burst, 3 Charge, 4 Spin-up |
| type | 0 Magazine, 1 Per bullet, 2 Speed reload, 3 Passive, 4 Overheat |
| which | `"current"`, `"max"` or `"reserve"`. `AddToAmmo` has no `"max"`. |
| enabled | `"enabled"` or `"disabled"` |

Use the names for `which` and `enabled`, they are easier to read. `mode` and `type` only work as numbers.

### Reading a weapon from a script

Every expression and condition is also a method:

```js
kit.CurrentAmmo();      // 12
kit.MaxAmmo();          // 30, or -1 for infinite
kit.ReserveAmmo();
kit.AmmoPercent();      // 0 to 1
kit.ChargeProgress();   // 0 to 1
kit.ReloadProgress();   // 0 to 1
kit.Heat();             // 0 to 1
kit.FireMode();         // "automatic"
kit.ReloadType();       // "magazine"

kit.CanFire();          // true or false
kit.IsReloading();
kit.IsFull();           // Is ammo full
```

In Compare ammo, the comparison is a number: 0 equal, 1 not equal, 2 less, 3 less or equal, 4 greater, 5 greater or equal.

```js
if (kit.CompareAmmo("current", 3, 5)) showLowAmmo(); // 5 bullets or less
```

### Triggers and scripts

**WeaponKit's triggers only reach the event sheet.** `kit.addEventListener("OnFire", ...)` gives no error, but your function never runs. Add a small event for each trigger you need, and put a script in it:

```text
Event: Gun (WeaponKit) -> On fired
  Action: Run script (below)
```

```js
const gun = runtime.objects.Gun.getFirstPickedInstance();
const kit = gun.behaviors.WeaponKit;
const x = gun.getImagePointX("Muzzle");
const y = gun.getImagePointY("Muzzle");

const bullet = runtime.objects.Bullet.createInstance(0, x, y);
bullet.angle = gun.angle + kit.SpreadAngle() * Math.PI / 180;
```

`SpreadAngle()` is in degrees, and angles in scripts are in radians. The 0 is the first layer of the layout.

### All weapons in a loop

```js
for (const tower of runtime.objects.Tower.instances()) {
  tower.behaviors.WeaponKit.Fire();
}
```

### A complete example: weapons from a list

One Gun object becomes any weapon. This is also the easiest way to make weapons from a JSON file.

```js
const WEAPONS = {
  pistol:  { mode: 0, rate: 0.25, ammo: 12, reload: 0, reloadTime: 1, bullets: 1, spread: 0 },
  shotgun: { mode: 0, rate: 0.8,  ammo: 6,  reload: 1, reloadTime: 3, bullets: 6, spread: 24 },
  minigun: { mode: 4, rate: 0.05, ammo: 60, reload: 4, reloadTime: 3, bullets: 1, spread: 8 },
};

function equip(gun, name) {
  const weapon = WEAPONS[name];
  const kit = gun.behaviors.WeaponKit;

  kit.CancelReload();
  kit.SetFireMode(weapon.mode);
  kit.SetFireRate(weapon.rate);
  kit.SetSpread(weapon.bullets, weapon.spread);
  kit.SetReloadType(weapon.reload);
  kit.SetReloadTime(weapon.reloadTime);
  kit.SetAmmo("max", weapon.ammo);
  kit.InstantReload();
  kit.ResetFireCooldown();
}

function ammoLabel(gun) {
  const kit = gun.behaviors.WeaponKit;
  if (kit.IsReloading()) return "Reloading " + Math.round(kit.ReloadProgress() * 100) + "%";
  if (kit.MaxAmmo() === -1) return "Infinite";
  return kit.CurrentAmmo() + " / " + kit.MaxAmmo();
}
```

Each `equip` gives a full weapon. To let players keep the ammo of each weapon, save `kit.CurrentAmmo()` for the old weapon first, and use `kit.SetAmmo("current", saved)` after it.

## 20. Saving and Loading

Construct's own **Save** and **Load** actions include WeaponKit. You do not need extra events.

```text
Event: Keyboard -> On F5 pressed
  Action: System -> Save game to slot "quick"

Event: Keyboard -> On F9 pressed
  Action: System -> Load game from slot "quick"
```

| Saved | Not saved |
| --- | --- |
| Current, max and reserve ammo | The time until the next shot |
| Fire mode, fire rate, burst count and burst delay | The shots of a burst that are still to come |
| Bullets per shot, spread and charge time | |
| Reload type, reload time and auto reload | |
| A reload, a charge or heat that is in progress | |

After loading, a weapon can fire right away, and a burst that was going on is not finished. Saves from games made with version 1.2 still load. The settings that are new in 1.3 then keep the value of the Properties Bar.

To save only the ammo, for example in Local Storage, use the pattern of [use case 28](#28-keep-the-ammo-on-the-next-level) and store the variables.

## 21. Example Project

[`examples/WeaponKit Examples.c3p`](examples/WeaponKit%20Examples.c3p) shows every feature in 12 small layouts. Install WeaponKit first, then open the file in Construct 3. It has less than 50 events, so it also works in the free edition.

| Layout | Shows |
| --- | --- |
| 1 Fire and reload | The smallest working weapon |
| 2 Fire modes | All five fire modes |
| 3 Reload types | All five reload types |
| 4 Triggers | A message for each trigger |
| 5 Ammo pickups | Current and reserve ammo, low ammo warning |
| 6 Power-ups | Changing the settings while the game runs |
| 7 Shotgun | Bullets per shot, spread, stopping a reload |
| 8 Bow | A charged shot that flies further |
| 9 Minigun | Spin-up, Overheat and random spread |
| 10 Turret | A weapon without input |
| 11 Switch weapons | Several weapons that keep their own ammo |
| 12 Small game | Everything together |

## 22. Updating from 1.2

**You do not have to change anything.** Projects made with 1.2 keep all their events and settings. The old actions, conditions and expressions still work, but they are hidden from the lists when you add new events.

| Before | Now |
| --- | --- |
| Set current ammo, Set max ammo, Set reserve ammo | **Set ammo** |
| Add ammo, Add reserve ammo, Subtract ammo, Reload bullets | **Add ammo** |
| Has ammo, Compare current ammo | **Compare ammo** |
| On partial reload start | **On bullet loaded** |
| Reloading | **Is reloading**, or `ReloadProgress` |
| PerBulletReloadTime | `ReloadTime / MaxAmmo` |
| FireModeID, SingleFireModeID, AutomaticFireModeID, BurstFireModeID | `FireMode`, or **Is fire mode** |
| ReloadTypeID and the four ReloadTypeID... expressions | `ReloadType`, or **Is reload type** |

These only have a new name:

| Before | Now |
| --- | --- |
| On fire | On fired |
| On empty | On out of ammo |
| On add ammo | On ammo added |
| On reload start | On reload started |
| On reload complete | On reload finished |
| On partial reload | On bullet loaded |
| Start reload | Reload |
| Instant reload | Reload instantly |
| Compare fire mode | Is fire mode |
| Compare reload type | Is reload type |

**Some fixes can change how a game plays.** Check these after updating:

- Set auto reload to Enabled now turns auto reload on. Before, it always turned it off.
- Compare current ammo works. Before, it caused an error and was never true.
- Starting ammo 0 and Reload time 0 are used. Before, they became 30 and 2.
- `ReloadProgress` goes from 0 to 1 for Per bullet. Before, it started almost full.
- Ammo picked up during a Per bullet reload can no longer put the weapon above Max ammo.

## 23. Tips and Common Mistakes

- **Automatic, Charge or Spin-up only fires once.** Fire is in "On clicked". Use "button is down".
- **Single shot keeps firing.** Fire is in "button is down". Use "On clicked".
- **Bullets appear while the gun is reloading.** The bullet is created in the click event. Create it in On fired.
- **All shotgun bullets fly the same way.** Add `SpreadAngle` to the angle of the bullet, in On fired.
- **The shotgun sound is much too loud.** It plays once for every bullet. Use the `LastShot` event from [Shotguns and Spread](#7-shotguns-and-spread).
- **The dry click sound plays all the time.** On out of ammo triggers every tick while the button is held and Auto reload is off. Play the sound in "On clicked".
- **The gun starts with more ammo than it can hold.** Starting ammo is not limited by Max ammo. Change both properties.
- **Raising Max ammo does not add bullets.** Use Reload instantly after it, if you want a full weapon.
- **Speed reload does nothing.** There is not enough reserve ammo for a full load.
- **A Passive weapon stops firing when it is empty, then is full at once.** Turn off Auto reload.
- **A second On fired event changes all bullets.** Add "Pick last created" first.
- **All weapons fire together.** Pick one with a condition, such as `Slot = Weapon`, before the Fire action.
