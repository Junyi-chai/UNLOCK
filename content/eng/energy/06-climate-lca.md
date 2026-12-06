---
id: climate-lca
title: Climate and life-cycle assessment: the planet's energy balance and a product's footprint
stage: Climate and impact
minutes: 100
summary: Derive Earth's temperature from its energy balance, quantify how carbon dioxide changes it, convert fuel and electricity use into emissions, and carry out a life-cycle assessment of a product.
real: Why Venus is hot enough to melt lead although it absorbs less sunlight than Earth
keywords: climate, greenhouse effect, global warming, energy balance, albedo, stefan-boltzmann, radiative forcing, climate sensitivity, co2, carbon dioxide, ppm, methane, co2 equivalent, emission factor, carbon footprint, how much co2 does my project produce, is an electric car really cleaner, embodied carbon, embodied energy, life-cycle assessment, lca, functional unit, system boundary, energy payback, carbon payback, recycling, is it better to repair or replace, sustainability
builds: off-grid weather station, air quality monitor, co2 sensor, e-bike, solar phone charger, 3d printed product, reusable water bottle, greenhouse, electric go-kart, school carbon audit, model greenhouse experiment
prereq: energy-systems
---

## First look

Venus is closer to the Sun than Earth is, but its bright clouds reflect three quarters of the sunlight that reaches it. It absorbs *less* solar power per square metre than Earth does. Yet its surface is at about 460 °C, hot enough to melt lead. Mars, with a thin atmosphere, is at about $-60$ °C. Earth sits at a comfortable average of 15 °C. One physical idea, the balance between energy arriving and energy leaving, explains all three, and the same idea tells us what happens when the composition of Earth's atmosphere is changed.

This lesson has two parts. In the first you will build the simplest model of a planet's climate, derive Earth's temperature from first principles, and quantify the effect of adding carbon dioxide. In the second you will learn the accounting that connects engineering decisions to that physics: how to convert fuel and electricity into emissions, and how to assess a product over its whole life, from mine to scrapyard. By the end you will be able to answer, with numbers, questions such as "how far must an electric car drive before it is cleaner than a petrol one?"

## Earth's energy balance

### Radiation from a warm body

Every object emits electromagnetic radiation because of its temperature. A perfect emitter, called a **black body**, at absolute temperature $T$ radiates a power per unit area

$$j = \sigma T^{4},$$

where $\sigma = 5.67\times10^{-8}\ \text{W/(m}^2\,\text{K}^4)$ is the **Stefan-Boltzmann constant**. A real surface emits a fraction $\varepsilon$ of this, its **emissivity**. The fourth power makes radiation a powerful regulator: a body 1% hotter radiates 4% more.

The wavelength of the radiation depends on temperature too. The Sun's surface, at about 5800 K, radiates mostly visible and near-infrared light, called **shortwave** radiation. Earth, at about 288 K, radiates in the far infrared, called **longwave** radiation. The two bands barely overlap, and the atmosphere treats them very differently. That difference is the whole story of the greenhouse effect.

### Power in

Sunlight arrives at Earth with an irradiance $S = 1361\ \text{W/m}^2$, the solar constant met in [[energy/solar-pv]]. Earth, of radius $R$, blocks a disc of sunlight of area $\pi R^{2}$, so it intercepts a power $S\pi R^{2}$.

Not all of it is absorbed. Clouds, ice, deserts and the air itself reflect a fraction back to space. This fraction is the **albedo**, $a$, and for Earth it is about 0.30. The absorbed power is

$$P_\text{in} = (1 - a)\,S\,\pi R^{2} .$$

### Power out

Earth radiates from its whole surface, of area $4\pi R^{2}$. If it radiates to space as a black body at an **effective temperature** $T_e$,

$$P_\text{out} = 4\pi R^{2}\,\sigma T_e^{4} .$$

### Balance

Over a year or more, a planet with a steady climate must lose as much energy as it gains. Setting $P_\text{in} = P_\text{out}$ and cancelling $\pi R^{2}$:

$$\frac{(1-a)\,S}{4} = \sigma T_e^{4} \quad\Rightarrow\quad T_e = \left[\frac{(1-a)\,S}{4\sigma}\right]^{1/4} .$$

The factor of 4 is the ratio of a sphere's surface area to the area of the disc it presents to the Sun. It says that the average sunlight over the whole globe, day and night, pole and equator, is $S/4 = 340\ \text{W/m}^2$. Notice also that the planet's radius has cancelled: the result holds for a planet of any size.

### Worked example: the temperature of an airless Earth

Find Earth's effective temperature with $S = 1361\ \text{W/m}^2$ and $a = 0.30$. Then find the power radiated per square metre by a surface at Earth's actual mean temperature of 15 °C.

Absorbed sunlight, averaged over the globe: $\dfrac{(1 - 0.30) \times 1361}{4} = 238\ \text{W/m}^2$.

$$T_e = \left[\frac{238}{5.67\times10^{-8}}\right]^{1/4} = 254.6\ \text{K} = -18.6\ \text{°C}$$

A surface at 15 °C, which is 288 K, radiates $\sigma T^{4} = 5.67\times10^{-8} \times 288^{4} = 390\ \text{W/m}^2$.

The balance requires Earth to send 238 W/m² to space, which corresponds to a temperature of $-18.6$ °C. The surface is 33 K warmer than that and radiates 390 W/m². The difference of about 150 W/m² does not reach space. Something between the surface and space is intercepting it. That something is the atmosphere.

```figure
caption: Earth's energy balance as global averages in W/m², rounded. The surface radiates far more than the planet loses to space, because the atmosphere absorbs most of it and radiates part back down. Convection and evaporation, which also carry about 100 W/m² upwards, are left out.
<svg viewBox="0 0 720 350">
  <rect x="40" y="150" width="640" height="50" fill="#2f6b54" opacity="0.45"/>
  <rect x="40" y="300" width="640" height="12" fill="#4f9a6e"/>
  <path d="M84.5 40 H135.5 V128 L128 140 V278 H140 L110 300 L80 278 H92 V140 L84.5 128 Z" fill="#e4eeb2"/>
  <path d="M182.5 140 V66 H172 L190 40 L208 66 H197.5 V140 Z" fill="#e4eeb2" opacity="0.6"/>
  <path d="M330 300 V226 H318 L360 200 L402 226 H390 V300 Z" fill="#f0a173"/>
  <path d="M454.5 175 H505.5 V276 H517 L480 300 L443 276 H454.5 Z" fill="#f0a173" opacity="0.7"/>
  <path d="M582 160 V66 H570 L600 40 L630 66 H618 V160 Z" fill="#f0a173"/>
  <text x="110" y="26" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Sunlight in 340</text>
  <text x="216" y="100" fill="#e4eeb2" font-size="15" font-weight="600">Reflected 100</text>
  <text x="142" y="244" fill="#e4eeb2" font-size="15" font-weight="600">Absorbed 240</text>
  <text x="270" y="181" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Atmosphere</text>
  <text x="600" y="26" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Heat to space 240</text>
  <text x="40" y="336" fill="#eef3e2" font-size="14">Surface, average 15 °C</text>
  <text x="360" y="336" fill="#f0a173" font-size="14" font-weight="600" text-anchor="middle">Surface emits 398</text>
  <text x="510" y="336" fill="#f0a173" font-size="14" font-weight="600" text-anchor="middle">Back radiation 342</text>
</svg>
```

## The greenhouse effect

### Which gases, and why

Nitrogen and oxygen, which make up 99% of dry air, are almost transparent to both sunlight and infrared. The gases that matter are present in small amounts: water vapour, carbon dioxide (CO₂), methane (CH₄), nitrous oxide (N₂O) and ozone. Their molecules have three or more atoms, or an uneven distribution of charge, and they can bend and stretch in ways that absorb and emit infrared radiation at particular wavelengths. They let most sunlight through and absorb much of the outgoing longwave radiation. These are the **greenhouse gases**.

A gas that absorbs radiation also emits it, in all directions. So the atmosphere radiates partly upwards to space and partly back down to the surface. The surface therefore receives energy from two sources, the Sun and the sky, and must warm until it can shed both.

### A one-layer model

Model the atmosphere as a single thin layer at temperature $T_a$ that is perfectly transparent to sunlight and absorbs all of the longwave radiation from the surface. Let the surface be at $T_s$ and write $F_s = (1-a)S/4$ for the absorbed sunlight.

```figure
caption: The one-layer greenhouse model. The layer lets sunlight through, absorbs the surface's infrared radiation and emits equally up and down. The surface must then radiate twice what the planet loses to space.
<svg viewBox="0 0 720 300">
  <defs>
    <marker id="gs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="gi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <rect x="100" y="112" width="520" height="16" fill="#2f6b54" stroke="#a9bfb2" stroke-width="2"/>
  <rect x="100" y="250" width="520" height="12" fill="#4f9a6e"/>
  <line x1="180" y1="30" x2="180" y2="242" stroke="#e4eeb2" stroke-width="4" marker-end="url(#gs)"/>
  <line x1="330" y1="248" x2="330" y2="136" stroke="#f0a173" stroke-width="4" marker-end="url(#gi)"/>
  <line x1="450" y1="110" x2="450" y2="38" stroke="#f0a173" stroke-width="4" marker-end="url(#gi)"/>
  <line x1="530" y1="130" x2="530" y2="242" stroke="#f0a173" stroke-width="4" marker-end="url(#gi)"/>
  <text x="194" y="66" fill="#e4eeb2" font-size="15" font-weight="600">Sunlight absorbed: 238</text>
  <text x="344" y="200" fill="#f0a173" font-size="15" font-weight="600">Surface emits 476</text>
  <text x="464" y="66" fill="#f0a173" font-size="15" font-weight="600">Layer emits 238 up</text>
  <text x="544" y="200" fill="#f0a173" font-size="15" font-weight="600">and 238 down</text>
  <text x="90" y="126" fill="#eef3e2" font-size="14" text-anchor="end">Layer, Ta</text>
  <text x="90" y="262" fill="#eef3e2" font-size="14" text-anchor="end">Surface, Ts</text>
  <text x="360" y="288" fill="#a9bfb2" font-size="14" text-anchor="middle">All values in W/m²</text>
</svg>
```

Write an energy balance at each level.

**Top of the atmosphere.** The only longwave radiation escaping to space comes from the layer, so

$$F_s = \sigma T_a^{4} .$$

The layer's temperature equals the effective temperature: $T_a = T_e$.

**The layer.** It absorbs $\sigma T_s^{4}$ from the surface and emits $\sigma T_a^{4}$ from each of its two faces:

$$\sigma T_s^{4} = 2\,\sigma T_a^{4} .$$

Combining the two,

$$T_s = 2^{1/4}\,T_e = 1.19\,T_e .$$

For Earth this gives $T_s = 1.19 \times 254.6 = 303\ \text{K}$, or 30 °C. The model overshoots the real 15 °C because the real atmosphere does not absorb *all* of the longwave radiation: some wavelengths pass straight through.

### A leaky layer

Let the layer absorb only a fraction $\varepsilon$ of the surface's radiation. A body that absorbs a fraction $\varepsilon$ at some wavelength also emits with emissivity $\varepsilon$ there (Kirchhoff's law), so the layer emits $\varepsilon\sigma T_a^{4}$ from each face. The balances become:

$$\text{Top:}\quad F_s = (1-\varepsilon)\,\sigma T_s^{4} + \varepsilon\,\sigma T_a^{4} \qquad\qquad \text{Layer:}\quad \varepsilon\,\sigma T_s^{4} = 2\,\varepsilon\,\sigma T_a^{4}$$

The layer equation gives $\sigma T_a^{4} = \tfrac12\sigma T_s^{4}$. Substituting into the first,

$$F_s = \left(1 - \frac{\varepsilon}{2}\right)\sigma T_s^{4} \quad\Rightarrow\quad T_s = T_e\left(\frac{2}{2 - \varepsilon}\right)^{1/4} .$$

With $\varepsilon = 0$ there is no greenhouse effect and $T_s = T_e$. With $\varepsilon = 1$ the earlier result returns. Adding greenhouse gases raises $\varepsilon$, and the surface warms.

### Worked example: tuning the model to Earth

(a) What value of $\varepsilon$ reproduces Earth's mean surface temperature of 288 K? (b) If added greenhouse gases raise $\varepsilon$ by 0.01, by how much does the surface warm in this model?

**(a)** From $T_s = T_e\,[2/(2-\varepsilon)]^{1/4}$:

$$\frac{2}{2-\varepsilon} = \left(\frac{288}{254.6}\right)^{4} = 1.638 \quad\Rightarrow\quad \varepsilon = 2 - \frac{2}{1.638} = 0.779 .$$

The atmosphere behaves as if it absorbs about 78% of the surface's longwave radiation.

**(b)** With $\varepsilon = 0.789$: $T_s = 254.6 \times [2/1.211]^{1/4} = 254.6 \times 1.1336 = 288.6\ \text{K}$.

The surface warms by about 0.6 K. A one-percentage-point change in the atmosphere's infrared absorption shifts the surface temperature by more than half a degree. The climate is sensitive to small changes in the composition of the air because the flows of energy being balanced are so large.

> [!real] Three planets, one equation
> Venus has an albedo of about 0.76 and receives 2600 W/m² from the Sun, giving an effective temperature of about 229 K, colder than Earth's. Its atmosphere is about 96% carbon dioxide at 90 times Earth's surface pressure, and its surface is at about 735 K. Mars has an effective temperature of about 210 K and a thin atmosphere that warms it by only a few kelvin. The same energy balance gives all three effective temperatures. What differs is how hard it is for infrared radiation to escape.

> [!real] A prediction made in 1896
> The Swedish chemist Svante Arrhenius published the first calculation of how carbon dioxide affects Earth's temperature in 1896. Working by hand from measurements of infrared light from the Moon, he estimated that doubling the concentration would warm the planet by 5 to 6 °C. Modern estimates are about half that, but his method, an energy balance with an absorbing atmosphere, is the one in this section, and he correctly identified that the effect depends on the logarithm of the concentration.

## Radiative forcing and climate sensitivity

### Forcing

A **radiative forcing**, $\Delta F$ in W/m², is a change imposed on the planet's energy balance at the top of the atmosphere, before the temperature has had time to respond. A positive forcing means more energy is coming in than going out, so the planet warms until balance is restored. Forcing is the common currency in which very different influences can be compared: greenhouse gases, changes in the Sun, volcanic dust, changes in albedo.

For carbon dioxide, detailed calculations of absorption across the infrared spectrum are well fitted by

$$\Delta F = 5.35\,\ln\!\left(\frac{C}{C_0}\right)\ \text{W/m}^2,$$

where $C$ is the concentration and $C_0$ a reference concentration, usually the value of about 280 parts per million (ppm) before the industrial era.

The forcing depends on the *logarithm* of the concentration. The central absorption band of CO₂ is already saturated, meaning the atmosphere is opaque there. Extra CO₂ acts by widening the edges of the band, and each further addition has a smaller effect. The practical consequence is that each *doubling* of CO₂ adds the same forcing:

$$\Delta F_{2\times} = 5.35\,\ln 2 = 3.7\ \text{W/m}^2 .$$

This is small compared with the 238 W/m² of absorbed sunlight, about 1.6%. It matters because nothing else changes to cancel it.

### Sensitivity without feedbacks

How much warming restores the balance? Suppose the planet radiates to space as $\sigma T_e^{4}$. A small rise $\Delta T$ increases the outgoing radiation by

$$\frac{d}{dT}\left(\sigma T^{4}\right)\Delta T = 4\sigma T_e^{3}\,\Delta T .$$

Balance returns when this equals the forcing, so

$$\Delta T_0 = \frac{\Delta F}{4\sigma T_e^{3}} = \frac{\Delta F}{\lambda_0}, \qquad \lambda_0 = 4\sigma T_e^{3} = 3.7\ \text{W/(m}^2\,\text{K)} .$$

For a doubling of CO₂ this gives $\Delta T_0 = 3.7/3.7 = 1.0\ \text{K}$. More careful treatments give about 1.2 K. This is the response of a planet on which nothing but temperature changes.

### Feedbacks

On the real Earth other things do change as it warms, and they alter the balance in turn.

- **Water vapour.** Warm air holds more water vapour, which is itself a greenhouse gas. This amplifies the warming.
- **Ice and snow.** Less ice means a darker surface and a lower albedo, so more sunlight is absorbed. This also amplifies.
- **Clouds.** They both reflect sunlight and trap infrared. Their net response is the largest uncertainty.
- **Lapse rate.** The upper air warms faster than the surface in the tropics, which lets the planet radiate a little more. This opposes the warming.

Feedbacks are described by a single **climate feedback parameter** $\lambda$, the extra power lost to space per kelvin of surface warming once all of them have acted. The warming at equilibrium is

$$\Delta T = \frac{\Delta F}{\lambda} .$$

The **equilibrium climate sensitivity** is the warming for a doubling of CO₂, $\Delta T_{2\times} = 3.7/\lambda$. Many independent lines of evidence, from the instrumental record, from past climates and from physical models, put it at about 3 K, with a likely range of roughly 2.5 to 4 K. That corresponds to $\lambda \approx 1.2\ \text{W/(m}^2\,\text{K)}$: the amplifying feedbacks cancel about two thirds of the planet's basic ability to shed extra heat.

Combining the forcing formula with the sensitivity gives a compact rule:

$$\Delta T = \Delta T_{2\times}\,\frac{\ln(C/C_0)}{\ln 2} .$$

### Worked example: forcing and warming from carbon dioxide

The CO₂ concentration has risen from 280 ppm to about 420 ppm. Find (a) the forcing from CO₂, (b) the equilibrium warming with no feedbacks and with a climate sensitivity of 3 K, and (c) the concentration at which the equilibrium warming from CO₂ alone would reach 2.0 K.

**(a)** $\Delta F = 5.35\ln(420/280) = 5.35 \times 0.405 = 2.17\ \text{W/m}^2$.

**(b)** No feedbacks: $\Delta T_0 = 2.17/3.74 = 0.58\ \text{K}$.

With $\Delta T_{2\times} = 3\ \text{K}$: $\Delta T = 3 \times \dfrac{\ln 1.5}{\ln 2} = 3 \times 0.585 = 1.75\ \text{K}$.

**(c)** $2.0 = 3 \times \dfrac{\ln(C/280)}{\ln 2}$, so $\ln(C/280) = 0.462$ and $C = 280\,e^{0.462} = 444\ \text{ppm}$.

The observed warming so far is a little over 1 °C, less than the 1.75 K equilibrium figure. Two things account for the gap. The oceans take decades to centuries to warm, so the climate has not yet caught up with the forcing already applied. And other human influences act as well: methane and other gases add to the forcing, while fine particles from burning fuels reflect sunlight and offset part of it. The last section of this lesson models the delay.

> [!real] A volcano tests the theory
> When Mount Pinatubo in the Philippines erupted in June 1991, it injected roughly 20 million tonnes of sulphur dioxide into the stratosphere. The gas formed a haze of fine droplets that spread around the globe and reflected sunlight, a negative forcing that peaked at about $-3\ \text{W/m}^2$. Global average temperature fell by about 0.5 °C over the following year and recovered as the haze cleared. Climate models had predicted the size and timing of the cooling in advance, which was an important test of the physics.

## Counting carbon: from concentration to tonnes

### Parts per million and gigatonnes

Concentration is measured in ppm by volume, which for a gas is the same as parts per million of molecules. Emissions are measured in gigatonnes of CO₂ (1 Gt = $10^{12}$ kg). The link between them is the mass of the atmosphere.

### Worked example: what one ppm weighs

The atmosphere has a mass of $5.15\times10^{18}$ kg and a mean molar mass of 28.97 g/mol. The molar mass of CO₂ is 44.01 g/mol. (a) Find the mass of CO₂ that corresponds to 1 ppm. (b) Humanity emits roughly 40 Gt of CO₂ a year. If 45% of it stays in the air, how fast does the concentration rise?

**(a)** Amount of air: $\dfrac{5.15\times10^{18}}{0.02897} = 1.778\times10^{20}\ \text{mol}$.

One ppm of that is $1.778\times10^{14}\ \text{mol}$ of CO₂, with a mass of

$$1.778\times10^{14} \times 0.04401 = 7.82\times10^{12}\ \text{kg} = 7.82\ \text{Gt}.$$

**(b)** $40 \times 0.45 = 18\ \text{Gt}$ a year remains airborne, so the rise is $18/7.82 = 2.3\ \text{ppm}$ a year.

That is close to what is measured. The fraction that stays in the air, the **airborne fraction**, is a little under half. The rest is taken up, in roughly equal shares, by the oceans (which become more acidic as a result) and by plants and soils.

> [!real] The Keeling curve
> In 1958 the American chemist Charles David Keeling began measuring carbon dioxide at the Mauna Loa observatory in Hawaii, far from local sources. The first readings were about 315 ppm. The record, kept up ever since, shows a yearly zigzag as northern forests take up CO₂ in summer and release it in winter, on top of a steady climb that has now passed 420 ppm. It is the longest continuous record of its kind, and the most direct evidence that the atmosphere's composition is changing.

### Why the total matters

Carbon dioxide is removed from the atmosphere only slowly, and a substantial part of each tonne emitted remains for centuries. Because of this, and because of the way the logarithmic forcing and the saturating uptake by the oceans happen to offset each other, the warming caused by CO₂ is nearly proportional to the *total* amount ever emitted: roughly 0.45 K for every 1000 Gt of CO₂. This gives the idea of a **carbon budget**: for any chosen temperature limit there is a fixed total that can be emitted, and when it is spent, net emissions must be zero. Halting the rise in temperature requires emissions to fall to net zero, not merely to stop growing.

### Other gases and CO₂-equivalent

Different gases absorb different amounts of infrared and last for different times. To put them on one scale, each is given a **global warming potential** (GWP): the total forcing caused by 1 kg of the gas over a chosen period, usually 100 years, divided by that caused by 1 kg of CO₂. Methane has a GWP of about 28 to 30 and nitrous oxide about 270. Some refrigerants and the insulating gas SF₆ have values in the thousands or tens of thousands. Emissions of each gas are multiplied by its GWP and added, giving **CO₂-equivalent**, written CO₂e.

## Emission factors

An **emission factor** converts an activity into emissions: kilograms of CO₂ per litre of fuel, per kilowatt-hour of electricity, per kilogram of steel. With emission factors, any energy account from [[energy/energy-systems]] becomes a carbon account:

$$\text{emissions} = \sum_i (\text{activity})_i \times (\text{emission factor})_i .$$

### Fuels: chemistry sets the number

For a fuel, the emission factor comes straight from the chemistry of combustion, because every carbon atom ends up in one molecule of CO₂. The molar masses are 12 g/mol for carbon and 44 g/mol for CO₂, so each kilogram of carbon burned produces $44/12 = 3.67\ \text{kg}$ of CO₂.

### Worked example: emission factors from first principles

Find the CO₂ emitted (a) per kWh of heat from natural gas, taken as methane with a heating value of 50 MJ/kg, (b) per kWh of electricity from a gas-fired power station of 55% efficiency, (c) per kWh of electricity from a coal station of 38% efficiency, burning coal that is 60% carbon by mass with a heating value of 24 MJ/kg, and (d) per kilometre by a car using 6.0 litres of petrol per 100 km. Treat petrol as octane, C₈H₁₈, with density 0.745 kg/L.

**(a)** $\text{CH}_4 + 2\text{O}_2 \rightarrow \text{CO}_2 + 2\text{H}_2\text{O}$. One mole of methane (16 g) gives one mole of CO₂ (44 g), so 1 kg of methane gives $44/16 = 2.75\ \text{kg}$ of CO₂.

1 kg of methane releases $50\ \text{MJ} = 13.9\ \text{kWh}$ of heat. Emission factor: $2.75/13.9 = 0.198\ \text{kg/kWh}$ of heat.

**(b)** Each kWh of electricity needs $1/0.55 = 1.82\ \text{kWh}$ of heat: $0.198/0.55 = 0.36\ \text{kg/kWh}$.

**(c)** 1 kg of coal contains 0.60 kg of carbon and gives $0.60 \times 3.67 = 2.20\ \text{kg}$ of CO₂ and $24/3.6 = 6.67\ \text{kWh}$ of heat. That is $0.33\ \text{kg/kWh}$ of heat, and $0.33/0.38 = 0.87\ \text{kg/kWh}$ of electricity.

**(d)** One mole of octane (114.2 g) gives 8 moles of CO₂ (352 g): $352/114.2 = 3.08\ \text{kg}$ of CO₂ per kg, or $3.08 \times 0.745 = 2.30\ \text{kg}$ per litre. At 6.0 L per 100 km the car emits $0.06 \times 2.30 = 0.138\ \text{kg/km}$, or 138 g/km.

Burning a kilogram of fuel produces about three kilograms of CO₂, because the oxygen comes from the air. Coal electricity emits about 2.4 times as much as gas electricity, for two reasons that multiply: coal has more carbon per unit of heat (it has less hydrogen), and coal stations are less efficient.

| Source | Approximate emission factor |
|---|---|
| Natural gas, burned for heat | 0.20 kg CO₂ per kWh of heat |
| Petrol or diesel | 0.25 kg CO₂ per kWh of heat; 2.3 to 2.7 kg per litre |
| Coal, burned for heat | 0.33 kg CO₂ per kWh of heat |
| Electricity from coal, over the life cycle | about 0.8 to 1.0 kg CO₂e per kWh |
| Electricity from gas, over the life cycle | about 0.4 to 0.5 kg CO₂e per kWh |
| Electricity from solar PV, over the life cycle | about 0.02 to 0.05 kg CO₂e per kWh |
| Electricity from wind, hydro or nuclear, over the life cycle | about 0.01 to 0.03 kg CO₂e per kWh |

The **carbon intensity** of grid electricity is the average over whatever plant is running. It ranges from under 50 g/kWh in countries with mostly hydro or nuclear power to over 700 g/kWh where coal dominates, and it changes from hour to hour. Always look up the figure for the place and year in question.

### Emissions that are not from energy

Some processes release CO₂ through their chemistry, whatever the energy source.

> [!real] The chemistry of cement
> Cement is made by heating limestone, calcium carbonate, to about 1450 °C. The reaction $\text{CaCO}_3 \rightarrow \text{CaO} + \text{CO}_2$ releases 44 g of CO₂ for every 56 g of lime produced, 0.79 kg per kg, before any fuel is counted. More than half of the cement industry's emissions come from this reaction and not from the kiln's fuel, so they cannot be removed by switching to clean energy. Making cement accounts for about 8% of the world's CO₂ emissions.

## Life-cycle assessment

A battery car has no exhaust pipe, but making its battery causes emissions. A solar panel generates clean electricity, but purifying its silicon takes a great deal of energy. To compare options fairly, every stage of a product's life has to be counted. The method for doing this is **life-cycle assessment** (LCA), and it is standardised internationally (ISO 14040).

### The stages of a life

1. **Raw materials**: mining, drilling, growing, and refining into usable materials.
2. **Manufacture**: making parts and assembling the product.
3. **Transport**: between every stage, and to the user.
4. **Use**: the energy and consumables the product needs while it works, and its maintenance.
5. **End of life**: reuse, recycling, incineration or landfill.

An assessment that covers all five is called "cradle to grave". One that stops at the factory exit is "cradle to gate".

```figure
caption: The stages of a product's life inside a system boundary. A life-cycle assessment counts every flow of energy and material that crosses the boundary, at every stage.
<svg viewBox="0 0 720 330">
  <defs>
    <marker id="la" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
    <marker id="lb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="lc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <rect x="34" y="100" width="628" height="146" rx="10" fill="none" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="8 6"/>
  <rect x="50" y="130" width="100" height="60" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="174" y="130" width="100" height="60" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="298" y="130" width="100" height="60" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="422" y="130" width="100" height="60" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="546" y="130" width="100" height="60" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <line x1="150" y1="160" x2="170" y2="160" stroke="#eef3e2" stroke-width="3" marker-end="url(#la)"/>
  <line x1="274" y1="160" x2="294" y2="160" stroke="#eef3e2" stroke-width="3" marker-end="url(#la)"/>
  <line x1="398" y1="160" x2="418" y2="160" stroke="#eef3e2" stroke-width="3" marker-end="url(#la)"/>
  <line x1="522" y1="160" x2="542" y2="160" stroke="#eef3e2" stroke-width="3" marker-end="url(#la)"/>
  <path class="flow" d="M596 190 V228 H100 V196" fill="none" stroke="#e4eeb2" stroke-width="3" marker-end="url(#lb)"/>
  <line x1="348" y1="50" x2="348" y2="94" stroke="#e4eeb2" stroke-width="4" marker-end="url(#lb)"/>
  <line x1="348" y1="250" x2="348" y2="290" stroke="#f0a173" stroke-width="4" marker-end="url(#lc)"/>
  <text x="100" y="156" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">Raw</text>
  <text x="100" y="174" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">materials</text>
  <text x="224" y="165" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">Manufacture</text>
  <text x="348" y="165" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">Transport</text>
  <text x="472" y="165" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">Use</text>
  <text x="596" y="165" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">End of life</text>
  <text x="250" y="218" fill="#e4eeb2" font-size="14" text-anchor="middle">Recycling</text>
  <text x="348" y="38" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Energy and materials in</text>
  <text x="348" y="314" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Emissions and waste out</text>
  <text x="656" y="90" fill="#a9bfb2" font-size="14" text-anchor="end">System boundary</text>
</svg>
```

### The four steps of an assessment

1. **Goal and scope.** State the question, the **system boundary** (what is counted and what is left out) and, above all, the **functional unit**.
2. **Inventory.** List every input of material and energy and every emission, for each stage, per functional unit.
3. **Impact assessment.** Convert the inventory into impacts using factors, for example kg of CO₂e for climate. Other categories include water use, acidification, toxicity and land use.
4. **Interpretation.** Find which stages dominate, test how sensitive the answer is to the assumptions, and draw conclusions.

### The functional unit

The functional unit is the *service* delivered, in a measurable form. Products are compared per unit of service, never per item. One LED lamp and one filament lamp are not equivalent: the LED lasts fifteen times as long. The fair comparison is per million lumen-hours of light. For cars it is per kilometre travelled, for packaging per litre of drink delivered, for a power station per kWh generated. Choosing the wrong functional unit is the commonest way for an assessment to give a misleading answer.

### Embodied energy and carbon

The energy used to make a product is its **embodied energy**, and the emissions caused are its **embodied carbon**. Rough values for common materials show the range.

| Material | Embodied carbon, kg CO₂e per kg (approximate) |
|---|---|
| Timber | about 0.3 to 0.5 |
| Concrete | about 0.1 to 0.2 |
| Steel (from ore) | about 2 |
| Steel (recycled) | about 0.5 |
| Plastics | about 2 to 4 |
| Aluminium (from ore) | about 10 to 15 |
| Aluminium (recycled) | about 0.5 to 1 |
| Lithium-ion battery cells | roughly 60 to 100 kg per kWh of capacity |

Per kilogram, concrete looks harmless and aluminium terrible. But a building uses hundreds of tonnes of concrete and a drinks can 15 g of aluminium. Always multiply by the mass used, and remember the functional unit.

> [!real] Why aluminium cans are worth collecting
> Making aluminium from its ore means separating the metal from oxygen by electrolysis, which takes about 14 kWh of electricity for every kilogram. Melting used aluminium to recycle it needs only about 5% of that energy, because the chemical work has already been done. The metal can be recycled again and again without loss of quality. This is why aluminium has one of the highest recycling rates of any material, and why the end-of-life stage can change an assessment completely.

### Payback times

For anything that saves or generates energy, two numbers summarise the life cycle.

$$\text{energy payback time} = \frac{\text{embodied energy}}{\text{energy generated or saved per year}}$$

$$\text{carbon payback time} = \frac{\text{embodied carbon}}{\text{emissions avoided per year}}$$

If the payback time is much shorter than the product's life, it is worth making. The life-cycle carbon intensity of a generator is its total life-cycle emissions divided by all the energy it produces.

### Worked example: carbon payback of a solar module

Making and installing a 400 W solar module causes 250 kg of CO₂e. At its site it generates 400 kWh in its first year, and its output falls by 0.5% a year. It lasts 30 years. (a) If its electricity displaces grid electricity with an intensity of 0.30 kg/kWh, find the carbon payback time. (b) Find the life-cycle carbon intensity of its electricity.

**(a)** Emissions avoided in the first year: $400 \times 0.30 = 120\ \text{kg}$. Payback time: $250/120 = 2.1$ years.

**(b)** The yearly outputs form a geometric series with ratio 0.995:

$$E = 400 \times \frac{1 - 0.995^{30}}{1 - 0.995} = 400 \times 27.92 = 11\,170\ \text{kWh}.$$

$$\text{intensity} = \frac{250\ \text{kg}}{11\,170\ \text{kWh}} = 0.022\ \text{kg/kWh} = 22\ \text{g/kWh}$$

The module repays its carbon debt in about two years and then runs for another 28. Its electricity carries about 22 g/kWh, a small fraction of the 360 g/kWh from the gas station of the earlier example. Notice that the answer to (a) depends on what is displaced: on a grid that is already clean, the payback takes longer, although the module's own intensity in (b) is unchanged.

### Worked example: electric car or petrol car?

Use the illustrative figures below to compare the two over a life of 200 000 km. Making a petrol car emits 6.0 t of CO₂e. Making an electric car emits 10.0 t, the extra being mostly its battery. The petrol car uses 6.0 L per 100 km; burning petrol emits 2.30 kg per litre, and producing and delivering the fuel adds 20%. The electric car uses 17 kWh per 100 km from the battery, charging is 90% efficient, and the grid's intensity is 0.30 kg/kWh. Find (a) each car's emissions per km in use, (b) the distance at which the electric car breaks even, (c) the lifetime totals, and (d) the break-even distance on a coal-heavy grid at 0.70 kg/kWh.

**(a)** Petrol: $0.060 \times 2.30 \times 1.20 = 0.165\ \text{kg/km}$.

Electric: $\dfrac{0.17}{0.90} \times 0.30 = 0.057\ \text{kg/km}$.

**(b)** The electric car starts 4.0 t behind and gains $0.165 - 0.057 = 0.109\ \text{kg}$ every kilometre:

$$d = \frac{4000}{0.109} = 36\,800\ \text{km},$$

about two or three years of typical driving.

**(c)** Petrol: $6.0 + 0.165 \times 200 = 39.1\ \text{t}$. Electric: $10.0 + 0.057 \times 200 = 21.3\ \text{t}$. The electric car's life-cycle emissions are 45% lower.

**(d)** Electric in use: $(0.17/0.90) \times 0.70 = 0.132\ \text{kg/km}$. Break-even: $4000/(0.165 - 0.132) = 121\,000\ \text{km}$. The electric car still comes out ahead over 200 000 km, but only just: 36.4 t against 39.1 t.

```figure
caption: Cumulative life-cycle emissions of the two cars. The electric car starts higher because of its battery, but its line is less steep. They cross at the break-even distance.
<svg viewBox="0 0 720 360">
  <line x1="90" y1="300" x2="690" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="300" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="196.7" y1="227.5" x2="196.7" y2="300" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 5"/>
  <line x1="90" y1="264" x2="670" y2="65.7" stroke="#f0a173" stroke-width="4" stroke-linecap="round"/>
  <line x1="90" y1="240" x2="670" y2="172" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <circle cx="196.7" cy="227.5" r="6" fill="#eef3e2"/>
  <text x="380" y="346" fill="#a9bfb2" font-size="15" text-anchor="middle">Distance driven (thousand km)</text>
  <text x="34" y="170" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 170)">Emissions so far (t CO₂e)</text>
  <text x="90" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="235" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">50</text>
  <text x="380" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">100</text>
  <text x="525" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">150</text>
  <text x="670" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">200</text>
  <text x="78" y="245" fill="#a9bfb2" font-size="13" text-anchor="end">10</text>
  <text x="78" y="185" fill="#a9bfb2" font-size="13" text-anchor="end">20</text>
  <text x="78" y="125" fill="#a9bfb2" font-size="13" text-anchor="end">30</text>
  <text x="78" y="65" fill="#a9bfb2" font-size="13" text-anchor="end">40</text>
  <text x="590" y="68" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">Petrol car: 39 t</text>
  <text x="668" y="204" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">Electric car: 21 t</text>
  <text x="210" y="266" fill="#eef3e2" font-size="14">Break-even at 37 000 km</text>
</svg>
```

Three lessons generalise from this example. The use stage dominates for anything that consumes energy throughout a long life, so efficiency in use usually matters more than emissions in manufacture. The answer depends strongly on the electricity supply, which is changing. And an honest assessment states its assumptions, so that a reader can see what would change the conclusion.

## Going deeper

### The planet takes time to respond

The equilibrium results above say where the temperature ends up, not how fast it gets there. Add a heat capacity to the model. Let $C$ be the heat capacity of the climate system per square metre of surface, in J/(m² K), dominated by the upper ocean. If the surface is $T$ warmer than its original equilibrium, the net power into each square metre is the forcing minus the extra radiation to space, so

$$C\,\frac{dT}{dt} = \Delta F - \lambda T .$$

This is the same first-order equation as the cooling tank and the grid frequency in [[energy/storage-grids]]. For a forcing switched on at $t = 0$ and held constant, the solution is

$$T(t) = \frac{\Delta F}{\lambda}\left(1 - e^{-t/\tau}\right), \qquad \tau = \frac{C}{\lambda} .$$

Two features deserve attention. The time constant is $C/\lambda$, so a *more sensitive* climate (smaller $\lambda$) responds *more slowly*: the large final warming takes longer to appear. And while the temperature is still rising, the planet is out of balance. The imbalance, $\Delta F - \lambda T$, is energy accumulating in the oceans, and it is measured today by thousands of drifting floats that record ocean temperatures. It is of the order of 1 W/m².

If the forcing rises steadily, $\Delta F = bt$, the solution is

$$T(t) = \frac{b}{\lambda}\Big[t - \tau\left(1 - e^{-t/\tau}\right)\Big] .$$

After the first few time constants the temperature rises at the same rate as its equilibrium value but lags behind it by a time $\tau$. The warming already "in the pipeline" at any moment is the difference, $b\tau/\lambda$.

### Worked example: the ocean's delay

Model the climate system as a layer of ocean 100 m deep covering 70% of the globe. Sea water has density 1025 kg/m³ and specific heat capacity 3990 J/(kg K). Take $\lambda = 1.24\ \text{W/(m}^2\,\text{K)}$. (a) Find the heat capacity per square metre of the Earth's surface and the time constant. (b) If CO₂ were doubled instantly, what would the warming be after 10 years and after 30 years? (c) If forcing rises steadily by 0.04 W/m² a year, find the warming after 50 years and compare it with the equilibrium warming for the forcing reached at that time.

**(a)** $C = 0.70 \times 1025 \times 3990 \times 100 = 2.86\times10^{8}\ \text{J/(m}^2\,\text{K)}$.

$\tau = \dfrac{C}{\lambda} = \dfrac{2.86\times10^{8}}{1.24} = 2.31\times10^{8}\ \text{s} = 7.3\ \text{years}$.

**(b)** The final warming is $3.71/1.24 = 3.0\ \text{K}$.

After 10 years: $T = 3.0\,(1 - e^{-10/7.3}) = 3.0 \times 0.744 = 2.2\ \text{K}$.

After 30 years: $T = 3.0\,(1 - e^{-30/7.3}) = 3.0 \times 0.983 = 2.9\ \text{K}$.

**(c)** $b/\lambda = 0.04/1.24 = 0.0324\ \text{K}$ a year.

$$T(50) = 0.0324 \times \big[50 - 7.34\,(1 - e^{-50/7.34})\big] = 0.0324 \times 42.67 = 1.38\ \text{K}$$

The forcing after 50 years is $0.04 \times 50 = 2.0\ \text{W/m}^2$, whose equilibrium warming is $2.0/1.24 = 1.62\ \text{K}$. The realised warming is 0.24 K behind, which equals $b\tau/\lambda$ as predicted.

The real ocean is 4 km deep, and heat mixes slowly from the surface layer into the depths. That adds a second, much longer time constant of centuries. The practical meaning is the same but stronger: some of the warming from today's concentrations has not yet appeared, and the deep ocean will go on warming, and sea level rising, long after the surface temperature has steadied.

### More layers

The one-layer model can be extended. With $N$ fully absorbing layers stacked one above another, repeating the balance at each layer gives

$$T_s = T_e\,(N + 1)^{1/4} .$$

Each added layer raises the surface temperature, without limit. This is the answer to the common objection that "the CO₂ band is already saturated, so adding more can do nothing". Radiation escapes to space from the highest level at which the air is still opaque. Adding gas raises that level into colder, thinner air, which radiates less, so the planet must warm to restore the balance. Venus is the extreme case: its surface temperature of 735 K corresponds to about a hundred such layers.

### Limits of life-cycle assessment

LCA is the best tool available, and it has real limits that an engineer should state.

- **Allocation.** A refinery makes petrol, diesel and plastics feedstock from the same crude oil. How its emissions are shared between them is a choice, and different reasonable choices give different answers.
- **Data quality.** Inventory data are averages, often years old, from particular countries. Results quoted to three significant figures are rarely justified.
- **Boundaries.** Leaving out a stage, such as the road a car drives on or the server behind an app, can change a ranking.
- **Rebound.** A more efficient product is cheaper to run, so people may use it more. Efficient lighting has led to more light being used. The saving in practice can be smaller than the saving per unit of service.
- **More than carbon.** A choice that cuts CO₂ may increase water use, toxicity or land take. A full assessment reports several impact categories and does not hide the trade-offs.

The discipline of LCA is the discipline of the whole of this course: define the system, draw its boundary, account for everything that crosses it, and test how the answer depends on what you assumed.

## Explore it

```lab
title: Turn the carbon dioxide dial
intro: Set the carbon dioxide concentration, the planet's albedo and the climate sensitivity, and see the forcing and the eventual warming.
var C = 420 | 280..1200 step 5 | Carbon dioxide concentration | ppm
var S2 = 3 | 1.5..5 step 0.1 | Climate sensitivity | K per doubling
var a = 0.30 | 0.25..0.35 step 0.002 | Albedo |
out F = 5.35*ln(C/280) | Radiative forcing from carbon dioxide | W/m²
out dT = S2*ln(C/280)/ln(2) | Equilibrium warming | K
out dT0 = F/3.74 | Warming with no feedbacks | K
out Te = (1361*(1-a)/(4*5.67e-8))^0.25 - 273.15 | Effective temperature of the planet | °C
out Fa = 1361*(0.30-a)/4 | Forcing from the change in albedo | W/m²
plot dT, dT0 vs C | Equilibrium warming against concentration, with and without feedbacks
line lim = 2 | A warming of 2 K
try: Predict the concentration at which the warming reaches 2 K for a sensitivity of 3 K per doubling, then find it on the plot. Why does the curve flatten as the concentration rises? Now return to 420 ppm and find the albedo that would cancel the forcing from carbon dioxide. How large a change in reflectivity is that, and what does it tell you about the role of ice and clouds?
```

## Formulas to know

- $j = \sigma T^{4}$ :: power radiated per unit area by a black body at absolute temperature $T$
- $T_e = \left[\dfrac{(1-a)S}{4\sigma}\right]^{1/4}$ :: effective temperature of a planet with albedo $a$ in sunlight of irradiance $S$
- $T_s = T_e\left(\dfrac{2}{2-\varepsilon}\right)^{1/4}$ :: surface temperature under one atmospheric layer that absorbs a fraction $\varepsilon$ of longwave radiation
- $\Delta F = 5.35\ln\!\left(\dfrac{C}{C_0}\right)$ :: radiative forcing in W/m² when CO₂ changes from $C_0$ to $C$
- $\Delta T = \dfrac{\Delta F}{\lambda}$ :: equilibrium warming for a forcing, with climate feedback parameter $\lambda$
- $\Delta T = \Delta T_{2\times}\,\dfrac{\ln(C/C_0)}{\ln 2}$ :: equilibrium warming from CO₂ in terms of the climate sensitivity
- $1\ \text{ppm CO}_2 \approx 7.8\ \text{Gt CO}_2$ :: the mass of carbon dioxide corresponding to one part per million in the atmosphere
- $\text{emissions} = \text{activity} \times \text{emission factor}$ :: converting fuel, electricity or material use into kg of CO₂e
- $t_\text{payback} = \dfrac{\text{embodied carbon}}{\text{emissions avoided per year}}$ :: carbon payback time of a product that saves or generates energy
- $T(t) = \dfrac{\Delta F}{\lambda}\left(1 - e^{-t/\tau}\right),\ \tau = \dfrac{C}{\lambda}$ :: warming over time after a step in forcing

## Watch out

- Use kelvin in the Stefan-Boltzmann law. The fourth power of a Celsius temperature is meaningless.
- The average sunlight on Earth is $S/4$, not $S$. The planet intercepts a disc but radiates from a sphere.
- The greenhouse effect is not the atmosphere "trapping" sunlight. Sunlight passes through. The atmosphere absorbs and re-emits the surface's infrared radiation.
- Forcing from CO₂ goes with the logarithm of concentration. Equal ratios, not equal increments, give equal forcing, so 280 to 560 ppm has the same effect as 560 to 1120 ppm.
- Do not confuse tonnes of carbon with tonnes of CO₂. Multiply carbon by $44/12 = 3.67$ to get CO₂.
- Compare products per functional unit, never per item. A product that lasts ten times as long delivers ten times the service.
- An emission factor for electricity belongs to a particular grid and year. Using the wrong one can reverse a conclusion.
- "Zero emissions" at the point of use is not zero over the life cycle. Count manufacture, the energy supply and the end of life.

## Check yourself

1. [mcq] Why is the average solar power absorbed per square metre of Earth's surface equal to $(1-a)S/4$ and not $(1-a)S$?
   - ( ) Three quarters of sunlight is absorbed by the atmosphere
   - (x) Earth intercepts sunlight over a disc of area $\pi R^{2}$ but has a surface area of $4\pi R^{2}$
   - ( ) The Sun shines for only six hours a day on average
   - ( ) Earth's orbit is elliptical
   > The intercepted power $S\pi R^{2}$ is spread over the whole sphere, $4\pi R^{2}$, so the average is $S/4$. Reflection is handled separately by the factor $(1-a)$.
2. [mcq] A planet's albedo rises, with nothing else changed. Its effective temperature
   - ( ) rises
   - (x) falls
   - ( ) is unchanged
   - ( ) falls only if it has an atmosphere
   > A higher albedo means more sunlight is reflected and less absorbed, so the planet balances at a lower temperature.
3. [mcq] Greenhouse gases warm the surface because they
   - ( ) absorb sunlight on its way down
   - ( ) reflect sunlight back to the surface
   - (x) absorb infrared radiation from the surface and emit part of it back down
   - ( ) make the atmosphere denser
   > They are largely transparent to sunlight but absorb longwave radiation. Since they emit in all directions, part of that energy returns to the surface.
4. [mcq] The CO₂ concentration rises from 280 to 560 ppm, and later from 560 to 1120 ppm. Compared with the first rise, the forcing added by the second is
   - ( ) twice as large
   - ( ) half as large
   - (x) the same
   - ( ) zero, because the absorption band is saturated
   > Forcing is proportional to $\ln(C/C_0)$, so each doubling adds the same 3.7 W/m².
5. [mcq] Burning 1 kg of methane produces about 2.75 kg of CO₂. The extra mass comes from
   - ( ) the hydrogen in the methane
   - (x) oxygen taken from the air
   - ( ) water vapour in the flame
   - ( ) a rounding error in the molar masses
   > Each carbon atom (12) combines with two oxygen atoms (32) from the air to make CO₂ (44).
6. [mcq] Two products are to be compared by life-cycle assessment. The comparison must be made
   - ( ) per item sold
   - ( ) per kilogram of product
   - (x) per unit of the service they deliver
   - ( ) per unit of money spent
   > The functional unit expresses the service delivered, such as lumen-hours of light or kilometres travelled, so that products with different lifetimes and performance are compared fairly.
7. [mcq] An electric car's life-cycle emissions compared with a petrol car's depend most strongly on
   - ( ) the colour of the car
   - ( ) the emissions from shipping it to the buyer
   - (x) the carbon intensity of the electricity used to charge it
   - ( ) the mass of its tyres
   > The use stage dominates for a vehicle, and for an electric car the use-stage emissions are proportional to the grid's carbon intensity.
8. [mcq] In the simple model $C\,dT/dt = \Delta F - \lambda T$, a planet with stronger amplifying feedbacks (smaller $\lambda$) will, after a step in forcing,
   - ( ) warm less and reach equilibrium sooner
   - ( ) warm more and reach equilibrium sooner
   - (x) warm more and take longer to reach equilibrium
   - ( ) warm by the same amount, more slowly
   > The final warming is $\Delta F/\lambda$ and the time constant is $C/\lambda$. Both grow as $\lambda$ falls.
9. [num] Find the power radiated per square metre by a black surface at 300 K. Take $\sigma = 5.67\times10^{-8}\ \text{W/(m}^2\,\text{K}^4)$.
   = 459 ± 5 W/m² | calc: 5.67e-8*300^4
   > $j = \sigma T^{4} = 5.67\times10^{-8} \times 8.1\times10^{9} = 459\ \text{W/m}^2$.
10. [num] Mars receives sunlight of irradiance 586 W/m² and has an albedo of 0.25. Find its effective temperature in kelvin.
   = 209.8 ± 1.5 K | calc: (586*(1-0.25)/(4*5.67e-8))^0.25
   > $T_e = \left[\dfrac{0.75 \times 586}{4 \times 5.67\times10^{-8}}\right]^{1/4} = (1.938\times10^{9})^{1/4} = 209.8\ \text{K}$.
11. [num] In the one-layer model with a layer that absorbs all longwave radiation, find the surface temperature of a planet whose effective temperature is 240 K. Answer in kelvin.
   = 285.4 ± 2 K | calc: 240*2^0.25
   > $T_s = 2^{1/4}T_e = 1.189 \times 240 = 285.4\ \text{K}$.
12. [num] Find the radiative forcing, in W/m², when CO₂ rises from 280 ppm to 350 ppm.
   = 1.19 ± 0.02 W/m² | calc: 5.35*ln(350/280)
   > $\Delta F = 5.35\ln(1.25) = 5.35 \times 0.2231 = 1.19\ \text{W/m}^2$.
13. [num] With a climate sensitivity of 3.0 K per doubling, find the equilibrium warming for a CO₂ concentration of 500 ppm, relative to 280 ppm. Answer in kelvin.
   = 2.51 ± 0.03 K | calc: 3*ln(500/280)/ln(2)
   > $\Delta T = 3.0 \times \dfrac{\ln(500/280)}{\ln 2} = 3.0 \times 0.8365 = 2.51\ \text{K}$.
14. [num] If 100 Gt of CO₂ is emitted and 45% of it remains in the atmosphere, by how many ppm does the concentration rise? Use 7.82 Gt per ppm.
   = 5.75 ± 0.06 ppm | calc: 100*0.45/7.82
   > $45\ \text{Gt}/7.82\ \text{Gt per ppm} = 5.75\ \text{ppm}$.
15. [num] Propane, C₃H₈, has a molar mass of 44.1 g/mol. How many kilograms of CO₂ are produced by burning 1.0 kg of propane? (Molar mass of CO₂: 44.01 g/mol.)
   = 2.99 ± 0.03 kg | calc: 3*44.01/44.1
   > Each mole of propane gives 3 moles of CO₂: $3 \times 44.01/44.1 = 2.99\ \text{kg}$ per kg.
16. [num] A site emits 10 kg of CO₂ and 2.0 kg of methane. Taking the global warming potential of methane as 28, find the total in kg of CO₂e.
   = 66 ± 0.7 kg | calc: 10+2*28
   > $10 + 2.0 \times 28 = 66\ \text{kg CO}_2\text{e}$. The small mass of methane dominates.
17. [num] A kettle uses 0.11 kWh for each boil and is used 4 times a day all year. The grid's carbon intensity is 0.25 kg/kWh. Find the yearly emissions in kg of CO₂.
   = 40.2 ± 0.5 kg | calc: 0.11*4*365*0.25
   > Energy $= 0.11 \times 4 \times 365 = 160.6\ \text{kWh}$. Emissions $= 160.6 \times 0.25 = 40.2\ \text{kg}$.
18. [num] A 9 W LED lamp replaces a 60 W filament lamp and runs for 15 000 hours on a grid with an intensity of 0.30 kg/kWh. How many kilograms of CO₂ does it save in use?
   = 229.5 ± 2.5 kg | calc: (60-9)*15000/1000*0.3
   > Energy saved $= 51\ \text{W} \times 15\,000\ \text{h} = 765\ \text{kWh}$. Emissions saved $= 765 \times 0.30 = 229.5\ \text{kg}$. The lamp's embodied carbon, a few kilograms, is repaid in a few hundred hours.
19. [num] A reusable cup has embodied emissions of 0.45 kg CO₂e and each wash causes 0.012 kg. A disposable cup causes 0.035 kg in total. After how many uses does the reusable cup break even? Give the exact ratio, not rounded up.
   = 19.6 ± 0.3 uses | calc: 0.45/(0.035-0.012)
   > Each use of the reusable cup saves $0.035 - 0.012 = 0.023\ \text{kg}$. Break-even: $0.45/0.023 = 19.6$ uses, so it is ahead from the twentieth use.
20. [num] A 3 MW wind turbine has life-cycle emissions of 3000 t of CO₂e. It runs for 25 years at a capacity factor of 0.35. Find the carbon intensity of its electricity in g/kWh.
   = 13.0 ± 0.2 g/kWh | calc: 3000e6/(3000*8760*0.35*25)
   > Energy $= 3000\ \text{kW} \times 8760 \times 0.35 \times 25 = 2.30\times10^{8}\ \text{kWh}$. Intensity $= 3.0\times10^{9}\ \text{g}/2.30\times10^{8}\ \text{kWh} = 13.0\ \text{g/kWh}$.
21. [num] What value of the layer absorptivity $\varepsilon$ in the leaky one-layer model gives a surface temperature of 290 K for a planet with an effective temperature of 254.6 K?
   = 0.812 ± 0.008 | calc: 2*(1-(254.6/290)^4)
   > $T_s = T_e[2/(2-\varepsilon)]^{1/4}$ gives $2 - \varepsilon = 2(T_e/T_s)^{4}$, so $\varepsilon = 2\,[1 - (254.6/290)^{4}] = 2 \times (1 - 0.594) = 0.812$.
22. [num] At what CO₂ concentration, in ppm, does the forcing relative to 280 ppm reach 3.0 W/m²?
   = 490.6 ± 5 ppm | calc: 280*exp(3/5.35)
   > $3.0 = 5.35\ln(C/280)$, so $C = 280\,e^{3.0/5.35} = 280 \times 1.752 = 490.6\ \text{ppm}$.
23. [num] An electric car causes 5.0 t more CO₂e to manufacture than a petrol car. In use the petrol car emits 180 g/km. The electric car uses 18 kWh per 100 km from a grid at 0.40 kg/kWh (charging losses are included in the 18 kWh). Find the break-even distance in km.
   = 46296 ± 500 km | calc: 5000/(0.180-0.18*0.40)
   > Electric car in use: $0.18 \times 0.40 = 0.072\ \text{kg/km}$. Saving per km: $0.180 - 0.072 = 0.108\ \text{kg}$. Break-even: $5000/0.108 = 46\,300\ \text{km}$.
24. [num] Warming is roughly 0.45 K for every 1000 Gt of CO₂ emitted. If emissions continue at 40 Gt a year, how many years pass before a further 0.5 K of warming is committed?
   = 27.8 ± 0.3 years | calc: 0.5/0.45*1000/40
   > A further 0.5 K corresponds to $0.5/0.45 \times 1000 = 1111\ \text{Gt}$. At 40 Gt a year that takes 27.8 years.
25. [num] A climate model has a heat capacity of $4.2\times10^{8}\ \text{J/(m}^2\,\text{K)}$ and a feedback parameter of 1.1 W/(m² K). A constant forcing of 2.0 W/m² is applied. Find the warming after 20 years, in kelvin. Take one year as $3.156\times10^{7}$ s.
   = 1.47 ± 0.02 K | calc: 2/1.1*(1-exp(-20/(4.2e8/1.1/3.156e7)))
   > $\tau = C/\lambda = 3.82\times10^{8}\ \text{s} = 12.1$ years. Final warming $= 2.0/1.1 = 1.82\ \text{K}$. $T(20) = 1.82\,(1 - e^{-20/12.1}) = 1.82 \times 0.809 = 1.47\ \text{K}$.
26. [num] Venus has a surface temperature of 737 K and an effective temperature of 229 K. In the model of $N$ fully absorbing layers, how many layers would give that surface temperature?
   = 106 ± 2 | calc: (737/229)^4-1
   > $T_s = T_e(N+1)^{1/4}$ gives $N = (T_s/T_e)^{4} - 1 = 3.218^{4} - 1 = 106$.
27. [open] Derive the effective temperature of a planet from its energy balance, explaining each step, and then derive the surface temperature in the one-layer greenhouse model.
   > Intercepted power is $S\pi R^{2}$; a fraction $a$ is reflected, so absorbed power is $(1-a)S\pi R^{2}$. The planet radiates as a black body from its whole area: $4\pi R^{2}\sigma T_e^{4}$. Equating and cancelling $\pi R^{2}$: $T_e = [(1-a)S/4\sigma]^{1/4}$. One-layer model: layer transparent to sunlight, opaque to longwave, emits $\sigma T_a^{4}$ up and down. Top-of-atmosphere balance: $(1-a)S/4 = \sigma T_a^{4}$, so $T_a = T_e$. Layer balance: absorbs $\sigma T_s^{4}$, emits $2\sigma T_a^{4}$, so $T_s^{4} = 2T_e^{4}$ and $T_s = 2^{1/4}T_e$. (Surface balance gives the same: $(1-a)S/4 + \sigma T_a^{4} = \sigma T_s^{4}$.) A full answer states the assumptions (steady state, uniform temperature, black-body emission) and notes that the result overshoots for Earth because the real atmosphere is partly transparent in the infrared.
28. [open] "The CO₂ absorption band is already saturated, so adding more CO₂ cannot cause more warming." Explain what is right and what is wrong in this statement.
   > Right: at the centre of the main CO₂ band the lower atmosphere is already opaque, which is why forcing grows only logarithmically, not linearly, with concentration. Wrong: (1) the edges (wings) of the band are not saturated, and added CO₂ widens the range of wavelengths that are absorbed; (2) radiation to space comes from the highest level at which the air is still opaque, and adding CO₂ raises that level to colder air, which emits less, so the planet must warm to restore balance; the multi-layer model, where each added layer raises $T_s$, illustrates this; (3) each doubling still adds about 3.7 W/m², and feedbacks multiply the response. Venus shows that warming does not stop when a band saturates.
29. [open] You are asked whether a school should replace its working five-year-old laptops with new ones that use 30% less electricity. Describe the life-cycle assessment you would carry out, including the functional unit, the boundary, the data you need and what you expect to find.
   > Functional unit: for example one pupil-year of computing at a stated performance. Boundary: cradle to grave for both options, including manufacture of the new laptops, electricity in use, and end of life of the old ones (reuse, recycling); note that the old laptops' manufacturing emissions are already spent and are not counted against keeping them. Data: embodied carbon of a new laptop (typically a few hundred kg CO₂e, most of the life-cycle total), power use and hours per year of old and new, grid carbon intensity, expected remaining life, repair and battery replacement. Calculation: carbon payback time = embodied carbon of new laptop / (annual electricity saved × grid intensity). Expectation: a laptop uses perhaps 30 to 60 kWh a year, so a 30% saving is only a few kg CO₂ a year against a few hundred kg to manufacture, giving a payback of decades; extending the life of the existing laptops is better for carbon. Interpretation: test sensitivity to hours of use and grid intensity; mention other impacts (rare metals, e-waste) and non-carbon reasons for replacement (security, reliability).

## Key terms

- **Black body**: an ideal surface that absorbs all radiation falling on it and emits the maximum possible at its temperature.
- **Albedo**: the fraction of incoming sunlight that a planet or surface reflects.
- **Effective temperature**: the temperature of a black body that would radiate the same power to space as the planet does.
- **Longwave radiation**: the infrared radiation emitted by bodies at Earth-like temperatures.
- **Greenhouse gas**: a gas that absorbs and emits longwave radiation, such as water vapour, carbon dioxide and methane.
- **Radiative forcing**: an imposed change in the planet's energy balance at the top of the atmosphere, in W/m².
- **Climate sensitivity**: the equilibrium warming of the surface for a doubling of the carbon dioxide concentration.
- **Feedback**: a change triggered by warming that itself alters the energy balance, amplifying or reducing the warming.
- **Global warming potential**: the warming effect of 1 kg of a gas over a set period relative to 1 kg of carbon dioxide.
- **Emission factor**: the emissions caused per unit of an activity, such as kg of CO₂ per kWh.
- **Carbon intensity**: the emissions per unit of electricity generated, usually in g CO₂e per kWh.
- **Carbon budget**: the total amount of carbon dioxide that can be emitted while keeping warming below a chosen limit.
- **Life-cycle assessment**: a method of adding up the environmental impacts of a product over every stage of its life.
- **Functional unit**: the measured service that a product delivers, used as the basis of comparison in an assessment.
- **System boundary**: the line that defines which processes are counted in an assessment.
- **Embodied carbon**: the emissions caused by making a product, before it is used.
- **Carbon payback time**: the time for a product's savings in use to equal the emissions caused by making it.
