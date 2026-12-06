---
id: machine-learning
title: Machine learning at the edge: from a fitted line to a neural network on a chip
stage: Connected systems
minutes: 80
summary: Fit models to data by least squares and gradient descent, build logistic classifiers and small neural networks, recognise overfitting, and budget the memory, time and energy of a model running on a microcontroller.
real: How a watch spots an irregular heartbeat with a model smaller than a photo
keywords: machine learning, ai, artificial intelligence, neural network, train a model, linear regression, line of best fit, calibration curve, least squares, gradient descent, learning rate, loss, logistic regression, classifier, sigmoid, overfitting, validation, accuracy, false alarm, tinyml, edge ai, tensorflow lite, quantisation, int8, model too big for arduino, gesture recognition, wake word, keyword spotting, anomaly detection, my model works in training but not in real life
builds: gesture wand, smart watch, wake word detector, fall detector, smart doorbell, robot, drone, weather station, plant monitor, vibration monitor, voice controlled lamp, step counter, sorting machine, line follower
prereq: algorithms, signals-sampling
---

## First look

A smart speaker listens all day for one phrase. It does not send everything it hears to a data centre: that would drain power, cost money and invade privacy. Instead a small, low-power chip runs a tiny model, a few tens of kilobytes in size, that answers one question many times a second: "was that the wake word?". Only when the answer is yes does the rest of the system wake up. A wrist watch does the same with your pulse, and a factory sensor does it with the vibration of a motor. This is machine learning **at the edge**: on the device, next to the sensor.

Machine learning is not magic. It is curve fitting, done with calculus, on more parameters than you could adjust by hand. This lesson builds it from the ground up. You will fit a straight line to data by solving for the minimum of an error function, then reach the same answer step by step with gradient descent. You will turn the line into a classifier, stack classifiers into a neural network, learn to tell a model that has learned from one that has merely memorised, and finally work out whether a model will fit in a microcontroller's memory, time and energy budget.

## Learning from data

A conventional program is a rule that a person wrote. For some problems nobody can write the rule. What rule separates the accelerometer trace of a person falling from that of a person sitting down heavily? In **machine learning** we choose a flexible formula with adjustable numbers, show it examples for which the right answer is known, and let an algorithm adjust the numbers until the formula gives good answers.

The vocabulary is small.

- A **model** is a function $\hat{y} = f(\mathbf{x}; \mathbf{w})$ that turns inputs $\mathbf{x}$ into a prediction $\hat{y}$ (said "y hat").
- The inputs $\mathbf{x}$ are called **features**: numbers that describe one example, such as the mean and peak of a second of sensor data.
- The adjustable numbers $\mathbf{w}$ are the **parameters**, also called weights.
- The **training data** is a set of $N$ examples $(\mathbf{x}_i, y_i)$ where the correct answer $y_i$, the **label**, is known.
- The **loss** $J(\mathbf{w})$ is a single number that measures how wrong the model is on the data. **Training** means finding the parameters that make the loss small.
- **Inference** means using the finished model on new inputs.

If the label is a quantity (a temperature, a mass) the task is **regression**. If it is a category (fall or no fall) the task is **classification**.

Training and inference are very different jobs. Training needs all the data, many passes and a lot of arithmetic, and is done on a laptop or in a data centre. Inference is one pass of a fixed formula. That is why a model can be trained on a powerful computer and then run on a chip costing less than a cup of coffee.

## Linear regression: the best straight line

The simplest model is a straight line, $\hat{y} = wx + b$, with slope $w$ and intercept $b$. You have used it whenever you drew a line of best fit. Here we make "best" exact.

For each example the **residual** is the miss, $y_i - \hat{y}_i$. Some residuals are positive and some negative, so we square them before averaging. The result is the **mean squared error** (MSE):

$$J(w, b) = \frac{1}{N}\sum_{i=1}^{N}\left(w x_i + b - y_i\right)^{2}$$

$J$ is a function of two variables, and it is smallest where both of its partial derivatives are zero, as in [[foundations/derivatives]]. Differentiate with respect to $b$ using the chain rule:

$$\frac{\partial J}{\partial b} = \frac{2}{N}\sum\left(w x_i + b - y_i\right) = 0 \quad\Rightarrow\quad w\bar{x} + b = \bar{y}$$

where $\bar{x}$ and $\bar{y}$ are the means of the data. The best line passes through the point of means. Now differentiate with respect to $w$:

$$\frac{\partial J}{\partial w} = \frac{2}{N}\sum\left(w x_i + b - y_i\right)x_i = 0$$

Substitute $b = \bar{y} - w\bar{x}$, so the bracket becomes $w(x_i - \bar{x}) - (y_i - \bar{y})$, and solve for $w$. Because $\sum(x_i - \bar{x}) = 0$, the factor $x_i$ may be replaced by $(x_i - \bar{x})$, giving

$$w = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^{2}}, \qquad b = \bar{y} - w\,\bar{x}$$

This is the **least squares** solution. It is exact and needs one pass over the data. The square root of the MSE, the **RMSE**, is in the same units as $y$ and says how far a typical point lies from the line.

```figure
caption: Least squares fit to five calibration points. The apricot bars are the residuals. The fitted line makes the sum of their squares as small as it can be, and it passes through the point of means.
<svg viewBox="0 0 720 360">
  <line x1="100" y1="300" x2="670" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="100" y1="300" x2="100" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <g stroke="#a9bfb2" stroke-width="2">
    <line x1="190" y1="300" x2="190" y2="307"/><line x1="280" y1="300" x2="280" y2="307"/><line x1="370" y1="300" x2="370" y2="307"/><line x1="460" y1="300" x2="460" y2="307"/><line x1="550" y1="300" x2="550" y2="307"/><line x1="640" y1="300" x2="640" y2="307"/>
    <line x1="93" y1="220" x2="100" y2="220"/><line x1="93" y1="140" x2="100" y2="140"/><line x1="93" y1="60" x2="100" y2="60"/>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle">
    <text x="100" y="322">0</text><text x="190" y="322">1</text><text x="280" y="322">2</text><text x="370" y="322">3</text><text x="460" y="322">4</text><text x="550" y="322">5</text><text x="640" y="322">6</text>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="end">
    <text x="86" y="225">4</text><text x="86" y="145">8</text><text x="86" y="65">12</text>
  </g>
  <text x="385" y="348" fill="#a9bfb2" font-size="15" text-anchor="middle">Sensor output x (V)</text>
  <text x="34" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 180)">Force y (N)</text>
  <line x1="100" y1="291.8" x2="640" y2="65" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round"/>
  <g fill="#eef3e2" stroke="#1b3a2d" stroke-width="2">
    <circle cx="190" cy="248" r="5"/><circle cx="280" cy="226" r="5"/><circle cx="370" cy="170" r="5"/><circle cx="460" cy="152" r="5"/><circle cx="550" cy="96" r="5"/>
  </g>
  <g stroke="#f0a173" stroke-width="4" stroke-linecap="round">
    <line x1="190" y1="248" x2="190" y2="254"/><line x1="280" y1="226" x2="280" y2="216.2"/><line x1="370" y1="170" x2="370" y2="178.4"/><line x1="460" y1="152" x2="460" y2="140.6"/><line x1="550" y1="96" x2="550" y2="102.8"/>
  </g>
  <text x="150" y="110" fill="#e4eeb2" font-size="15" font-weight="600">fitted line: y = 1.89x + 0.41</text>
  <text x="476" y="184" fill="#f0a173" font-size="14" font-weight="600">residual</text>
  <text x="560" y="130" fill="#eef3e2" font-size="14">measured point</text>
</svg>
```

> [!real] Least squares found a lost planet
> On 1 January 1801 Giuseppe Piazzi discovered Ceres, followed it for about six weeks, and then lost it in the glare of the Sun. Carl Friedrich Gauss, aged 24, used the method of least squares to fit an orbit to Piazzi's few observations and predicted where it would reappear. At the end of that year astronomers found Ceres close to his predicted position. Adrien-Marie Legendre published the method first, in 1805. It remains the workhorse of calibration in every laboratory.

### Worked example: calibrating a force sensor

Known forces are applied to a sensor and its output voltage is recorded:

| $x$ (V) | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $y$ (N) | 2.6 | 3.7 | 6.5 | 7.4 | 10.2 |

Find the least squares line, the RMSE, and the force when the sensor reads 3.5 V.

**Means.** $\bar{x} = 3$ and $\bar{y} = (2.6 + 3.7 + 6.5 + 7.4 + 10.2)/5 = 6.08$.

**Sums.** The deviations $x_i - \bar{x}$ are $-2, -1, 0, 1, 2$, and $y_i - \bar{y}$ are $-3.48, -2.38, 0.42, 1.32, 4.12$.

$$\sum (x_i - \bar{x})(y_i - \bar{y}) = 6.96 + 2.38 + 0 + 1.32 + 8.24 = 18.9, \qquad \sum (x_i - \bar{x})^{2} = 10$$

**Line.** $w = 18.9/10 = 1.89\ \text{N/V}$ and $b = 6.08 - 1.89\times3 = 0.41\ \text{N}$.

**Error.** The predictions are 2.30, 4.19, 6.08, 7.97 and 9.86, so the residuals are $0.30, -0.49, 0.42, -0.57, 0.34$. Their squares sum to 0.947, so $MSE = 0.947/5 = 0.189$ and $RMSE = 0.44\ \text{N}$.

**Use.** At 3.5 V: $\hat{y} = 1.89\times3.5 + 0.41 = 7.0\ \text{N}$, with a typical uncertainty of about 0.4 N.

On a microcontroller the whole trained model is two numbers and inference is one multiplication and one addition, done in fixed point as in [[computer/algorithms]].

## Gradient descent

Least squares has a formula. Most models do not, so we need a method that works for any loss that can be differentiated. Picture the loss as a landscape over the parameters, with height $J$. The partial derivatives form the **gradient**, the vector that points in the direction of steepest ascent:

$$\nabla J = \left(\frac{\partial J}{\partial w_1}, \frac{\partial J}{\partial w_2}, \dots\right)$$

To go downhill, step the opposite way. **Gradient descent** repeats one update:

$$\mathbf{w} \leftarrow \mathbf{w} - \eta\,\nabla J(\mathbf{w})$$

The step size $\eta$ (eta) is the **learning rate**. Each pass over the whole training set is called an **epoch**.

For the straight line the gradients were found in the last section:

$$\frac{\partial J}{\partial w} = \frac{2}{N}\sum(\hat{y}_i - y_i)\,x_i, \qquad \frac{\partial J}{\partial b} = \frac{2}{N}\sum(\hat{y}_i - y_i)$$

Each has the same form: the error times the input that the parameter multiplies. That pattern returns in every model below.

```c
// One epoch of gradient descent for y = w*x + b
float gw = 0, gb = 0;
for (int i = 0; i < N; i++) {
  float err = (w * x[i] + b) - y[i];
  gw += err * x[i];
  gb += err;
}
w -= eta * 2 * gw / N;
b -= eta * 2 * gb / N;
```

### How big a step?

The learning rate matters a great deal, and a one-parameter example shows why. Take the model $\hat{y} = wx$. Its loss is a parabola in $w$, which can always be written

$$J(w) = a\,(w - w^{*})^{2} + J_{min}, \qquad a = \frac{1}{N}\sum x_i^{2}$$

where $w^{*}$ is the best value. The gradient is $2a(w - w^{*})$, so one update gives

$$w_{k+1} - w^{*} = (w_k - w^{*}) - 2\eta a\,(w_k - w^{*}) = (1 - 2\eta a)\,(w_k - w^{*})$$

The distance from the optimum is multiplied by the same factor $r = 1 - 2\eta a$ at every step. Three cases follow.

- If $0 < \eta < 1/(2a)$, then $0 < r < 1$: the error shrinks steadily.
- If $1/(2a) < \eta < 1/a$, then $-1 < r < 0$: each step overshoots, but by less each time. It still converges.
- If $\eta > 1/a$, then $r < -1$: each step overshoots by more than the last. The loss grows without limit. Training **diverges**.

The curvature $a$ depends on the size of the inputs. If one feature is measured in thousands and another in thousandths, their curvatures differ by a factor of $10^{12}$ and no single learning rate suits both. This is why features are **scaled** before training, usually by subtracting the mean and dividing by the standard deviation.

With millions of examples, computing the full gradient for every step is slow. **Stochastic gradient descent** (SGD) estimates the gradient from a small random batch of examples. Each step is noisy but cheap, and it is how all large models are trained.

### Worked example: gradient descent by hand

Fit $\hat{y} = wx$ to the points $(1, 2)$, $(2, 4.5)$ and $(3, 5.5)$ starting from $w = 0$ with $\eta = 0.05$. (a) Do two updates. (b) Find the exact answer and the factor by which the error shrinks per step. (c) What is the largest learning rate that converges?

(a) $\sum x_i^{2} = 14$ and $\sum x_i y_i = 2 + 9 + 16.5 = 27.5$. The gradient is $\dfrac{2}{3}(14w - 27.5)$.

At $w = 0$: gradient $= \tfrac{2}{3}(-27.5) = -18.33$. Update: $w = 0 - 0.05\times(-18.33) = 0.917$.

At $w = 0.917$: gradient $= \tfrac{2}{3}(12.83 - 27.5) = -9.78$. Update: $w = 0.917 + 0.489 = 1.406$.

(b) Setting the gradient to zero gives $w^{*} = 27.5/14 = 1.964$. The curvature is $a = 14/3 = 4.67$, so $r = 1 - 2\times0.05\times4.67 = 0.533$. Check: the errors are 1.964, then $1.964 - 0.917 = 1.048$, then $0.559$. Each is 0.533 times the one before. After 10 steps the error is $1.964\times0.533^{10} = 0.004$.

(c) $\eta < 1/a = 0.214$. With $\eta = 0.25$ the factor is $1 - 2\times0.25\times4.67 = -1.33$: the error grows by a third at each step and flips sign. With $\eta = 1/(2a) = 0.107$ the factor is zero and one step lands exactly on the answer.

## Logistic classifiers

Now suppose the label is a category: $y = 1$ (a fall) or $y = 0$ (not a fall). A straight line gives any number from minus infinity to infinity, which is no use as a yes or no. The **logistic classifier** passes the line's output through a squashing function, the **sigmoid**:

$$z = \mathbf{w}\cdot\mathbf{x} + b = w_1x_1 + w_2x_2 + \dots + b, \qquad p = \sigma(z) = \frac{1}{1 + e^{-z}}$$

The sigmoid maps any $z$ to a value between 0 and 1. It gives 0.5 at $z = 0$, approaches 1 for large positive $z$ and 0 for large negative $z$. We read $p$ as the model's estimate of the probability that $y = 1$, and predict class 1 when $p > 0.5$, that is when $z > 0$. The set of points where $\mathbf{w}\cdot\mathbf{x} + b = 0$ is the **decision boundary**. It is a straight line in two dimensions and a flat plane in more: the dot product of [[foundations/vectors]] decides which side a point lies on.

### The loss and its gradient

Squared error works poorly here. The right loss for a probability is the **cross-entropy**:

$$L = -\big[\,y\ln p + (1 - y)\ln(1 - p)\,\big]$$

Only one term is ever active. If $y = 1$ the loss is $-\ln p$: zero when the model is certain and right ($p = 1$), and growing without limit as $p \to 0$. A confident wrong answer is punished severely.

To train by gradient descent we need $\partial L/\partial w_j$. Use the chain rule in three links: $L$ depends on $p$, $p$ on $z$, and $z$ on $w_j$.

First, the sigmoid's derivative. Writing $\sigma = (1 + e^{-z})^{-1}$:

$$\frac{d\sigma}{dz} = \frac{e^{-z}}{(1 + e^{-z})^{2}} = \frac{1}{1 + e^{-z}}\cdot\frac{e^{-z}}{1 + e^{-z}} = \sigma\,(1 - \sigma)$$

Second, the loss:

$$\frac{\partial L}{\partial p} = -\frac{y}{p} + \frac{1 - y}{1 - p} = \frac{p - y}{p\,(1 - p)}$$

Multiplying the two, the factor $p(1-p)$ cancels:

$$\frac{\partial L}{\partial z} = \frac{p - y}{p(1-p)}\cdot p(1-p) = p - y$$

Third, $\partial z/\partial w_j = x_j$ and $\partial z/\partial b = 1$. So

$$\frac{\partial L}{\partial w_j} = (p - y)\,x_j, \qquad \frac{\partial L}{\partial b} = p - y$$

Error times input again, exactly as for the straight line. That neat result is the reason the sigmoid and the cross-entropy are used together.

### Worked example: one training step for a fall detector

A fall detector has two features: $x_1$, the peak acceleration in units of $g$, and $x_2$, the time in seconds before the wearer moves again. The current parameters are $w_1 = 1.2$, $w_2 = -0.8$, $b = -2.0$. A recorded real fall ($y = 1$) has $x_1 = 3.0$ and $x_2 = 0.5$. (a) What does the model predict, and what is the loss? (b) Do one gradient descent step with $\eta = 0.5$ and find the new prediction.

(a) $z = 1.2\times3.0 - 0.8\times0.5 - 2.0 = 1.2$. $p = 1/(1 + e^{-1.2}) = 0.769$. The model says "fall" with 77% confidence. Loss: $L = -\ln 0.769 = 0.263$.

(b) The error is $p - y = -0.231$. The gradients are $-0.231\times3.0 = -0.694$ for $w_1$, $-0.231\times0.5 = -0.116$ for $w_2$, and $-0.231$ for $b$.

Update: $w_1 = 1.2 + 0.5\times0.694 = 1.547$, $w_2 = -0.8 + 0.5\times0.116 = -0.742$, $b = -2.0 + 0.5\times0.231 = -1.884$.

New prediction: $z = 1.547\times3.0 - 0.742\times0.5 - 1.884 = 2.386$, so $p = 0.916$ and $L = 0.088$. One step has made the model more confident about this example. Training repeats this for every example, many times over, so that the parameters settle where they suit all the data.

### Is the classifier any good?

**Accuracy**, the fraction of predictions that are correct, is the obvious score and often a misleading one. Faults, falls and wake words are rare. A detector that always says "nothing happened" can be 99% accurate and completely useless. Count the four possible outcomes instead: true positives ($TP$), false positives ($FP$, false alarms), false negatives ($FN$, misses) and true negatives ($TN$). Then

$$\text{precision} = \frac{TP}{TP + FP}, \qquad \text{recall} = \frac{TP}{TP + FN}$$

Precision asks: when the alarm sounds, how often is it real? Recall asks: of the real events, how many were caught? Moving the decision threshold away from 0.5 trades one for the other, and the right balance depends on what each kind of mistake costs.

### Worked example: a motor fault detector

A vibration monitor is tested on 1000 one-second windows, of which 40 contain a real bearing fault. It flags 56 windows: 32 of the real faults and 24 healthy windows. Find its accuracy, precision and recall, and compare its accuracy with a "detector" that never flags anything.

$TP = 32$, $FP = 24$, $FN = 40 - 32 = 8$, and $TN = 1000 - 32 - 24 - 8 = 936$.

Accuracy: $(32 + 936)/1000 = 96.8\%$. Precision: $32/56 = 57\%$. Recall: $32/40 = 80\%$.

The do-nothing detector gets all 960 healthy windows right: 96.0% accuracy, with zero recall. Accuracy separates the two by less than one percentage point. Precision and recall show the truth: the real monitor catches four faults in five, and a little under half of its alarms are false.

> [!real] An ECG classifier on the wrist
> In 2018 the US Food and Drug Administration cleared an app for the Apple Watch that records a single-lead electrocardiogram from the wrist and a fingertip and classifies the rhythm as normal or as showing signs of atrial fibrillation, a common irregular heartbeat. The classification runs on the watch itself. The signal chain in front of it, electrodes, amplifier, filters and sampling, is the subject of [[biomedical/bioinstrumentation]] and [[computer/signals-sampling]].

## Small neural networks

A logistic classifier can only draw a straight boundary. Many problems are not like that. The simplest is the XOR function of [[computer/digital-logic]]: the output should be 1 for the inputs (0, 1) and (1, 0), and 0 for (0, 0) and (1, 1). Plot the four points and you will find that no single straight line separates the 1s from the 0s.

The remedy is to feed the outputs of several simple units into another unit. A **neuron** computes a weighted sum of its inputs plus a bias, and passes it through a non-linear **activation function** $g$:

$$a = g\!\left(\sum_j w_j x_j + b\right)$$

A logistic classifier is one neuron with the sigmoid as its activation. Today the usual activation inside a network is the **ReLU** (rectified linear unit), $g(z) = \max(0, z)$, which costs one comparison to compute. A **layer** is a set of neurons that share the same inputs. A **neural network** is a chain of layers: the outputs of one are the inputs of the next. Layers between the input and the output are called **hidden layers**.

```figure
caption: A small fully connected network with 3 inputs, one hidden layer of 4 neurons and 2 outputs. Every line is one weight. One path from an input to an output is highlighted.
<svg viewBox="0 0 720 340">
  <g stroke="#a9bfb2" stroke-width="2" opacity="0.75">
    <line x1="150" y1="100" x2="360" y2="65"/><line x1="150" y1="100" x2="360" y2="135"/><line x1="150" y1="100" x2="360" y2="205"/><line x1="150" y1="100" x2="360" y2="275"/>
    <line x1="150" y1="170" x2="360" y2="65"/><line x1="150" y1="170" x2="360" y2="205"/><line x1="150" y1="170" x2="360" y2="275"/>
    <line x1="150" y1="240" x2="360" y2="65"/><line x1="150" y1="240" x2="360" y2="135"/><line x1="150" y1="240" x2="360" y2="205"/><line x1="150" y1="240" x2="360" y2="275"/>
    <line x1="360" y1="65" x2="570" y2="130"/><line x1="360" y1="65" x2="570" y2="210"/>
    <line x1="360" y1="135" x2="570" y2="210"/>
    <line x1="360" y1="205" x2="570" y2="130"/><line x1="360" y1="205" x2="570" y2="210"/>
    <line x1="360" y1="275" x2="570" y2="130"/><line x1="360" y1="275" x2="570" y2="210"/>
  </g>
  <path class="flow" d="M150 170 L360 135 L570 130" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <g fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5">
    <circle cx="150" cy="100" r="22"/><circle cx="150" cy="170" r="22"/><circle cx="150" cy="240" r="22"/>
  </g>
  <g fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5">
    <circle cx="360" cy="65" r="22"/><circle cx="360" cy="135" r="22"/><circle cx="360" cy="205" r="22"/><circle cx="360" cy="275" r="22"/>
  </g>
  <g fill="#4f9a6e" stroke="#eef3e2" stroke-width="2.5">
    <circle cx="570" cy="130" r="22"/><circle cx="570" cy="210" r="22"/>
  </g>
  <g fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">
    <text x="150" y="105">x1</text><text x="150" y="175">x2</text><text x="150" y="245">x3</text>
  </g>
  <g fill="#a9bfb2" font-size="14" text-anchor="middle">
    <text x="150" y="312">3 inputs</text><text x="360" y="328">4 hidden neurons</text><text x="570" y="312">2 outputs</text>
  </g>
  <text x="606" y="135" fill="#eef3e2" font-size="14">class A</text>
  <text x="606" y="215" fill="#eef3e2" font-size="14">class B</text>
  <text x="56" y="175" fill="#a9bfb2" font-size="14" text-anchor="middle">features</text>
</svg>
```

Why must the activation be non-linear? If every neuron only computed a weighted sum, a chain of layers would be a weighted sum of weighted sums, which is just another weighted sum. The whole network would collapse into one linear model. The non-linearity between layers is what lets a network bend its decision boundary.

**Counting parameters.** A layer with $n_{in}$ inputs and $n_{out}$ neurons has one weight for every input of every neuron, plus one bias per neuron:

$$\text{parameters} = n_{in}\,n_{out} + n_{out}$$

The network in the figure has $(3\times4 + 4) + (4\times2 + 2) = 26$ parameters. The number of multiplications in one inference is the number of weights, here 20.

```c
// One fully connected layer with ReLU: out = max(0, W*in + b)
void dense_relu(const float *in, int n_in, float *out, int n_out,
                const float *W, const float *b) {
  for (int j = 0; j < n_out; j++) {
    float z = b[j];
    for (int i = 0; i < n_in; i++) z += W[j * n_in + i] * in[i];
    out[j] = (z > 0) ? z : 0;
  }
}
```

Inference is nothing more than this function called once per layer. Training uses gradient descent as before. The gradients of all the parameters are found by applying the chain rule backwards through the layers, an algorithm called **backpropagation**, derived in Going deeper.

> [!real] The perceptron and the XOR problem
> In 1958 Frank Rosenblatt demonstrated the perceptron, a single trainable neuron, and built the Mark I Perceptron, a machine that learned to recognise simple shapes seen by a grid of 400 light sensors. In 1969 Marvin Minsky and Seymour Papert published a proof that a single layer of such units cannot compute XOR. Interest in neural networks faded for years. It returned in the 1980s when backpropagation made it practical to train networks with hidden layers, which can.

### Worked example: a network that computes XOR

A network has two inputs, two hidden ReLU neurons and one linear output:

$$h_1 = \max(0,\ x_1 + x_2), \qquad h_2 = \max(0,\ x_1 + x_2 - 1), \qquad \hat{y} = h_1 - 2h_2$$

Show that it computes XOR, and count its parameters.

| $x_1$ | $x_2$ | $h_1$ | $h_2$ | $\hat{y} = h_1 - 2h_2$ |
|---|---|---|---|---|
| 0 | 0 | 0 | $\max(0, -1) = 0$ | 0 |
| 0 | 1 | 1 | $\max(0, 0) = 0$ | 1 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 2 | 1 | $2 - 2 = 0$ |

The output matches XOR in every row. The first hidden neuron counts how many inputs are on. The second switches on only when both are, and the output layer uses it to cancel the count. The ReLU's kink at zero is what makes this possible.

Parameters: the hidden layer has $2\times2 + 2 = 6$ and the output layer $2\times1 + 1 = 3$, so 9 in all. A problem that no single neuron can solve needs only nine numbers once there is a hidden layer.

## Overfitting and honest testing

A model with enough parameters can fit *anything*, including the random noise in its training data. It then scores superbly on the examples it has seen and badly on new ones. This is **overfitting**: the model has memorised instead of learning. The opposite fault, **underfitting**, is a model too simple to capture the pattern, such as a straight line through data that curves.

Training loss cannot reveal overfitting, because it only ever goes down. The cure is to hold some data back.

- The **training set** (typically 60 to 80% of the data) is used to adjust the parameters.
- The **validation set** is used to make choices: the size of the network, the learning rate, when to stop.
- The **test set** is used once, at the end, to estimate how the model will do in the field.

The split must be honest. If windows cut from the same recording, or readings from the same person, appear on both sides of the split, the model is partly tested on what it has already seen and the score is too good. This is called **leakage**. Split by recording session or by person.

```figure
caption: Training and validation loss during training. Both fall at first. After about epoch 38 the validation loss rises while the training loss keeps falling: the model has begun to memorise. The best model is the one at the minimum of the validation curve.
<svg viewBox="0 0 720 360">
  <line x1="90" y1="290" x2="680" y2="290" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="290" x2="90" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <g stroke="#a9bfb2" stroke-width="2">
    <line x1="206" y1="290" x2="206" y2="297"/><line x1="322" y1="290" x2="322" y2="297"/><line x1="438" y1="290" x2="438" y2="297"/><line x1="554" y1="290" x2="554" y2="297"/><line x1="670" y1="290" x2="670" y2="297"/>
    <line x1="83" y1="175" x2="90" y2="175"/><line x1="83" y1="60" x2="90" y2="60"/>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle">
    <text x="90" y="312">0</text><text x="206" y="312">20</text><text x="322" y="312">40</text><text x="438" y="312">60</text><text x="554" y="312">80</text><text x="670" y="312">100</text>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="end">
    <text x="76" y="294">0</text><text x="76" y="179">0.5</text><text x="76" y="64">1.0</text>
  </g>
  <text x="380" y="342" fill="#a9bfb2" font-size="15" text-anchor="middle">Epochs of training</text>
  <text x="30" y="172" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 172)">Loss</text>
  <line x1="310.4" y1="60" x2="310.4" y2="290" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <path d="M90 76.1L101.6 100.5L113.2 121.9L124.8 140.6L136.4 156.9L148 171.2L159.6 183.8L171.2 194.7L182.8 204.3L194.4 212.7L206 220.1L217.6 226.5L229.2 232.1L240.8 237.1L252.4 241.4L264 245.1L275.6 248.4L287.2 251.3L298.8 253.9L310.4 256.1L322 258L333.6 259.7L345.2 261.2L356.8 262.5L368.4 263.6L380 264.6L391.6 265.5L403.2 266.3L414.8 266.9L426.4 267.5L438 268L449.6 268.5L461.2 268.9L472.8 269.2L484.4 269.5L496 269.8L507.6 270L519.2 270.2L530.8 270.4L542.4 270.5L554 270.7L565.6 270.8L577.2 270.9L588.8 271L600.4 271L612 271.1L623.6 271.2L635.2 271.2L646.8 271.3L658.4 271.3L670 271.4" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M90 83L101.6 107.7L113.2 128.5L124.8 146.1L136.4 160.9L148 173.3L159.6 183.8L171.2 192.5L182.8 199.8L194.4 205.8L206 210.8L217.6 214.9L229.2 218.2L240.8 220.9L252.4 223L264 224.6L275.6 225.7L287.2 226.6L298.8 227L310.4 227.3L322 227.2L333.6 227L345.2 226.5L356.8 225.9L368.4 225.2L380 224.3L391.6 223.2L403.2 222.1L414.8 220.8L426.4 219.5L438 218.1L449.6 216.6L461.2 215L472.8 213.3L484.4 211.5L496 209.7L507.6 207.8L519.2 205.9L530.8 203.9L542.4 201.8L554 199.6L565.6 197.4L577.2 195.2L588.8 192.8L600.4 190.5L612 188L623.6 185.5L635.2 183L646.8 180.4L658.4 177.7L670 175" fill="none" stroke="#f0a173" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <circle class="pulse" cx="310.4" cy="227.3" r="8" fill="#e4eeb2"/>
  <text x="324" y="84" fill="#e4eeb2" font-size="15" font-weight="600">stop here</text>
  <text x="520" y="162" fill="#f0a173" font-size="15" font-weight="600">validation loss</text>
  <text x="520" y="258" fill="#eef3e2" font-size="15" font-weight="600">training loss</text>
  <text x="150" y="84" fill="#a9bfb2" font-size="14" text-anchor="middle">still learning</text>
  <text x="500" y="110" fill="#a9bfb2" font-size="14" text-anchor="middle">memorising: overfitting</text>
</svg>
```

Ways to reduce overfitting, roughly in order of value:

1. **More data, and more varied data.** Record more people, more days, more sensor positions. Nothing else works as well.
2. **A smaller model.** Fewer parameters cannot memorise as much. At the edge this also saves memory and energy.
3. **Early stopping.** Keep the parameters from the epoch where the validation loss was lowest.
4. **Regularisation.** Add a penalty $\lambda\sum w_j^{2}$ to the loss. Its gradient is $2\lambda w_j$, so every update also shrinks each weight a little towards zero. Large weights, which a model needs in order to fit noise, become expensive.

> [!try] Catch your own model overfitting
> Collect 20 readings from any noisy sensor against a known quantity. Fit a straight line to 10 of them and a polynomial of degree 9 to the same 10 (a spreadsheet can do both). The polynomial passes through every point. Now test both on the other 10 readings and compare the errors.

## Running a model on a microcontroller

A trained network is a list of numbers and a fixed sequence of multiply-and-add operations. Whether it can run at the edge is a budgeting question of the kind met in [[computer/microcontrollers]].

**Flash.** The parameters are constants, stored in flash. As 32-bit floats they take 4 bytes each.

**RAM.** Inference needs working memory for the activations. For a chain of layers, only one layer's inputs and outputs are needed at a time, so the peak is the largest sum of a layer's input and output sizes.

**Time.** One multiply-accumulate (MAC) per weight. If a MAC takes $c$ clock cycles on a processor with clock frequency $f_{clk}$:

$$t_{inf} \approx \frac{N_{MAC}\,c}{f_{clk}}$$

**Energy.** The processor draws its active current for $t_{inf}$ and sleeps for the rest of the time, so the average current follows from the duty-cycle formula.

### Quantisation

Most microcontrollers have no fast floating-point hardware, and flash is scarce. **Quantisation** converts the weights and activations from 32-bit floats to 8-bit integers. Each real value $x$ is represented by an integer $q$ through a scale $S$:

$$q = \text{round}\!\left(\frac{x}{S}\right), \qquad x \approx S\,q, \qquad S = \frac{\max|x|}{127}$$

This is the fixed-point arithmetic of [[computer/algorithms]] with the scale chosen from the data instead of being a power of two. The rounding error is at most $S/2$ per value. For example, if the largest weight in a layer has magnitude 0.635, then $S = 0.005$, and a weight of 0.213 is stored as $\text{round}(42.6) = 43$, which stands for 0.215.

The model becomes 4 times smaller, and the arithmetic becomes integer multiply-accumulate, which even the smallest processors do quickly. A network is a long chain of sums in which thousands of small rounding errors partly cancel, so accuracy usually falls only slightly. It must still be checked on the test set after quantising.

Finally, a model at the edge rarely sees raw samples. A front end reduces a window of data to a few informative features first: the filters and averages of [[computer/signals-sampling]], or the energy in a set of frequency bands. Good features let a small model do the work of a large one.

> [!real] Always listening on a few milliwatts
> Phones and smart speakers detect their wake word with a small neural network running continuously on a low-power processor, separate from the main one. The audio is cut into short overlapping windows, each window is reduced to the energy in a few dozen frequency bands, and the network scores a second or so of these features at a time. Keyword models of this kind fit in a few tens of kilobytes, and open-source tools let you run one on a hobby microcontroller board.

### Worked example: will the keyword spotter fit?

A keyword spotter takes 490 features (49 time steps of 10 frequency bands) into a fully connected network with layers of 64, 32 and 4 neurons. It will run on a 64 MHz microcontroller with 256 KB of flash and 32 KB of RAM. Assume 10 clock cycles per MAC with 8-bit weights, an active current of 8 mA and 0.3 mA for the microphone and sleeping processor. The model runs 20 times a second. Find (a) the number of parameters and the flash needed as floats and as 8-bit integers, (b) the peak activation memory with 8-bit activations, (c) the inference time, (d) the life of a 220 mAh coin cell.

(a) Layer by layer: $490\times64 + 64 = 31\,424$, then $64\times32 + 32 = 2080$, then $32\times4 + 4 = 132$. Total: 33 636 parameters. As floats that is $33\,636\times4 = 134\,544$ bytes, 131 KB, half of the flash. As 8-bit integers it is 33 636 bytes, about 33 KB. The first layer holds 93% of the parameters.

(b) The largest layer has 490 inputs and 64 outputs: $490 + 64 = 554$ bytes. RAM is no problem.

(c) MACs: $490\times64 + 64\times32 + 32\times4 = 33\,536$. Time: $33\,536\times10/(64\times10^{6}) = 5.24\ \text{ms}$.

(d) Running 20 times a second, the processor is active for $20\times5.24\ \text{ms} = 105\ \text{ms}$ in each second, a duty cycle of 0.105.

$$I_{avg} = 8\times0.105 + 0.3\times(1 - 0.105) = 0.838 + 0.269 = 1.11\ \text{mA}$$

Life: $220/1.11 = 199\ \text{h}$, about 8 days.

The model fits easily. The battery is the weak point, and three quarters of the current goes on inference. The options are the ones this course has developed: run the model less often and only when a cheap loudness check passes, shrink the first layer by using fewer features, or choose a processor with a lower active current. That is edge engineering: the model, the signal processing, the processor and the battery are designed together.

## Going deeper

### Backpropagation

Training a network needs the derivative of the loss with respect to every weight in every layer. Backpropagation computes them all in one backward sweep by reusing intermediate results. Take a network with one hidden layer. For one example:

$$\mathbf{z}^{(1)} = W^{(1)}\mathbf{x} + \mathbf{b}^{(1)}, \quad \mathbf{h} = g(\mathbf{z}^{(1)}), \quad \hat{y} = \mathbf{w}^{(2)}\cdot\mathbf{h} + b^{(2)}, \quad L = (\hat{y} - y)^{2}$$

Work backwards from the loss. Define the **error signal** at the output:

$$\delta^{(2)} = \frac{\partial L}{\partial \hat{y}} = 2(\hat{y} - y)$$

The output is a weighted sum of the hidden values, so, as before, each gradient is the error signal times that weight's input:

$$\frac{\partial L}{\partial w^{(2)}_j} = \delta^{(2)}\,h_j, \qquad \frac{\partial L}{\partial b^{(2)}} = \delta^{(2)}$$

Now pass the error signal back through the output weights to the hidden neurons. Hidden value $h_j$ affects the loss only through $\hat{y}$, so $\partial L/\partial h_j = \delta^{(2)} w^{(2)}_j$. Going back through the activation multiplies by its slope:

$$\delta^{(1)}_j = \delta^{(2)}\,w^{(2)}_j\,g'(z^{(1)}_j)$$

For the ReLU, $g'$ is 1 if the neuron was active and 0 if it was not. And once more, error signal times input:

$$\frac{\partial L}{\partial W^{(1)}_{jk}} = \delta^{(1)}_j\,x_k, \qquad \frac{\partial L}{\partial b^{(1)}_j} = \delta^{(1)}_j$$

For deeper networks the same two steps repeat: multiply by the weights going backwards, multiply by the activation's slope, and at each layer form the products of error signals and inputs. The backward sweep costs about the same as a forward pass, which is what made training large networks practical. It also shows a hazard. The error signal is multiplied by a slope at every layer. The sigmoid's slope is never more than $\tfrac{1}{4}$, so in a deep stack of sigmoids the signal shrinks towards zero and the early layers stop learning. The ReLU, with a slope of exactly 1 where it is active, avoids this, which is one reason it replaced the sigmoid inside networks.

### Worked example: one step of backpropagation

A tiny network has one input, one hidden ReLU neuron and a linear output: $h = \max(0, w_1x + b_1)$ and $\hat{y} = w_2h + b_2$. The parameters are $w_1 = 0.5$, $b_1 = 0.1$, $w_2 = -0.4$, $b_2 = 0.3$. For the training example $x = 2$, $y = 1$, with loss $L = (\hat{y} - y)^{2}$, do one gradient descent step with $\eta = 0.1$ and find the loss before and after.

**Forward pass.** $z_1 = 0.5\times2 + 0.1 = 1.1$, so $h = 1.1$. $\hat{y} = -0.4\times1.1 + 0.3 = -0.14$. Loss: $(-0.14 - 1)^{2} = 1.300$.

**Backward pass.** Output error signal: $\delta^{(2)} = 2(-0.14 - 1) = -2.28$.

Output layer: $\partial L/\partial w_2 = -2.28\times1.1 = -2.508$ and $\partial L/\partial b_2 = -2.28$.

Hidden error signal: the neuron is active, so $g' = 1$ and $\delta^{(1)} = -2.28\times(-0.4)\times1 = 0.912$.

Hidden layer: $\partial L/\partial w_1 = 0.912\times2 = 1.824$ and $\partial L/\partial b_1 = 0.912$.

**Update.** $w_2 = -0.4 + 0.2508 = -0.149$. $b_2 = 0.3 + 0.228 = 0.528$. $w_1 = 0.5 - 0.1824 = 0.318$. $b_1 = 0.1 - 0.0912 = 0.009$.

**Check.** New forward pass: $z_1 = 0.318\times2 + 0.009 = 0.644$, $h = 0.644$, $\hat{y} = -0.149\times0.644 + 0.528 = 0.432$. Loss: $(0.432 - 1)^{2} = 0.323$.

One step has cut the loss from 1.30 to 0.32. Notice the direction of each change. The output weight was negative while the target needed a larger output, so it moved towards zero. The hidden weight *decreased*, because with a negative output weight a smaller hidden value raises the output. Backpropagation worked that out from the chain rule alone.

### Bias and variance

The error of a model on new data has two sources. **Bias** is error from the model being too simple to represent the truth. **Variance** is error from the model being so flexible that it changes greatly with the particular training set it happened to see. Small models have high bias and low variance. Large models have the reverse. The U-shaped validation curve is the sum of the two, and the practical methods of the last section, from early stopping to regularisation, are all ways of moving along that trade-off. The state estimators of [[robotics/estimation]] face the same choice between trusting a model and trusting noisy data.

## Explore it

```lab
title: Find the learning rate
intro: Run gradient descent on the one-parameter model from the worked example and see how the learning rate decides whether training crawls, converges or blows up.
var eta = 0.05 | 0.005..0.3 step 0.005 | Learning rate |
var k = 10 | 0..30 step 1 | Number of steps |
var w0 = 0 | -3..6 step 0.1 | Starting weight |
const a = 4.6667
const ws = 1.9643
out r = 1 - 2*eta*a | Factor per step (must lie between -1 and 1) |
out gap = abs(w0 - ws)*abs(r)^k | Distance from the best weight after k steps |
out J = a*(w0 - ws)^2*(r^2)^k | Extra loss after k steps |
out etamax = 1/a | Largest learning rate that converges |
plot J vs k | Extra loss against number of steps
try: Predict the factor per step for a learning rate of 0.1, then check. Find the learning rate that reaches the answer in a single step, and explain it using the factor. Now raise the rate above 0.214 and watch the loss. Why does a rate of 0.2 still converge even though every step overshoots?
```

## Formulas to know

- $J = \dfrac{1}{N}\sum(\hat{y}_i - y_i)^{2}$ :: mean squared error, the loss for regression
- $w = \dfrac{\sum(x_i - \bar{x})(y_i - \bar{y})}{\sum(x_i - \bar{x})^{2}}, \quad b = \bar{y} - w\bar{x}$ :: the least squares straight line
- $\mathbf{w} \leftarrow \mathbf{w} - \eta\,\nabla J$ :: one step of gradient descent with learning rate $\eta$
- $r = 1 - 2\eta a$ :: factor by which the error changes per step on a loss $a(w - w^{*})^{2}$; training converges only if $\eta < 1/a$
- $\sigma(z) = \dfrac{1}{1 + e^{-z}}, \quad \dfrac{d\sigma}{dz} = \sigma(1 - \sigma)$ :: the sigmoid and its derivative
- $L = -[\,y\ln p + (1-y)\ln(1-p)\,]$ :: cross-entropy loss for a classifier that outputs probability $p$
- $\dfrac{\partial L}{\partial w_j} = (p - y)\,x_j$ :: gradient for a logistic classifier: error times input
- $\text{precision} = \dfrac{TP}{TP + FP}, \quad \text{recall} = \dfrac{TP}{TP + FN}$ :: how trustworthy the alarms are, and how many real events are caught
- $\text{parameters} = n_{in}n_{out} + n_{out}$ :: size of one fully connected layer
- $t_{inf} \approx \dfrac{N_{MAC}\,c}{f_{clk}}$ :: inference time from the number of multiply-accumulates and the cycles each one takes
- $q = \text{round}(x/S), \quad S = \dfrac{\max|x|}{127}$ :: 8-bit quantisation of a weight, with error at most $S/2$

## Watch out

- A low training loss proves nothing. Judge a model only on data it has never seen, and keep the test set untouched until the end.
- If readings from the same recording or the same person are on both sides of the train and test split, the test score is too optimistic. Split by session or by person.
- Accuracy is misleading when one class is rare. Report precision and recall, or the full table of outcomes.
- A learning rate that is too large makes the loss rise or oscillate. One that is too small wastes time. Scale the features first, then tune it.
- A network with no non-linear activation between its layers is only a linear model, however many layers it has.
- More parameters do not mean a better model. They mean more flash, more time, more energy and more risk of overfitting.
- Always re-test after quantising to 8 bits. The loss of accuracy is usually small, but not always.
- The model can only be as good as the data and features it is given. A sensor mounted differently in the field from in training will defeat any network.

## Check yourself

1. [mcq] What is the difference between training and inference?
   - ( ) Training runs on the device and inference in a data centre
   - (x) Training adjusts the parameters using labelled data, and inference uses the fixed parameters on new inputs
   - ( ) Training uses integers and inference uses floats
   - ( ) They are two names for the same thing
   > Training is the expensive search for good parameters. Inference is one pass of the finished formula, which is why it can run on a small chip.
2. [num] A calibration line is $\hat{y} = 1.89x + 0.41$. What does it predict for $x = 3.5$?
   = 7.03 ± 0.03 | calc: 1.89*3.5+0.41
   > $1.89\times3.5 + 0.41 = 6.615 + 0.41 = 7.03$.
3. [mcq] In gradient descent, each step moves the parameters
   - ( ) in the direction of the gradient
   - (x) in the direction opposite to the gradient
   - ( ) at right angles to the gradient
   - ( ) to a random nearby point
   > The gradient points uphill. Subtracting $\eta$ times the gradient moves downhill, towards lower loss.
4. [num] A model's four residuals are 1, $-2$, 3 and 0. Find the mean squared error.
   = 3.5 ± 0.01 | calc: (1^2+2^2+3^2+0^2)/4
   > $(1 + 4 + 9 + 0)/4 = 3.5$.
5. [mcq] The output of the sigmoid function always lies
   - ( ) between $-1$ and 1
   - (x) between 0 and 1
   - ( ) above 0, with no upper limit
   - ( ) between $-\infty$ and $+\infty$
   > $\sigma(z) = 1/(1 + e^{-z})$ approaches 0 for large negative $z$ and 1 for large positive $z$, which is why it can be read as a probability.
6. [num] A weight is 2.0 and the gradient of the loss with respect to it is $-3.0$. What is the weight after one gradient descent step with a learning rate of 0.1?
   = 2.3 ± 0.005 | calc: 2.0-0.1*(-3.0)
   > $w \leftarrow w - \eta\,\partial J/\partial w = 2.0 - 0.1\times(-3.0) = 2.3$. A negative gradient means the loss falls as $w$ rises, so $w$ increases.
7. [mcq] The loss during training rises and swings more wildly at every step. The most likely cause is that
   - ( ) the model is overfitting
   - ( ) there is too little data
   - (x) the learning rate is too large
   - ( ) the weights are stored as 8-bit integers
   > When $\eta$ exceeds the stability limit, each step overshoots the minimum by more than the last and the loss diverges.
8. [num] Find $\sigma(0.8)$, the sigmoid of 0.8.
   = 0.69 ± 0.005 | calc: 1/(1+exp(-0.8))
   > $1/(1 + e^{-0.8}) = 1/(1 + 0.4493) = 0.690$.
9. [num] A fully connected layer has 20 inputs and 10 neurons. How many parameters does it have?
   = 210 ± 0 | calc: 20*10+10
   > $n_{in}n_{out} + n_{out} = 200$ weights $+\ 10$ biases $= 210$.
10. [mcq] A model has a very low loss on its training data and a much higher loss on validation data. This is
   - ( ) underfitting
   - (x) overfitting
   - ( ) quantisation error
   - ( ) a learning rate that is too small
   > The model has fitted details of the training set, including its noise, that do not carry over to new data.
11. [mcq] Why can a single neuron not compute the XOR of two inputs?
   - ( ) It has too few weights to store four answers
   - (x) Its decision boundary is a straight line, and no straight line separates the XOR classes
   - ( ) The sigmoid cannot output exactly 0 or 1
   - ( ) XOR is not a differentiable function
   > The points (0,1) and (1,0) lie on one diagonal and (0,0) and (1,1) on the other. No single line has one pair on each side. A hidden layer is needed.
12. [num] A classifier outputs $p = 0.9$ for an example whose true label is 1. Find the cross-entropy loss.
   = 0.105 ± 0.002 | calc: -ln(0.9)
   > With $y = 1$ the loss is $-\ln p = -\ln 0.9 = 0.105$.
13. [num] For a data set, $\sum(x_i - \bar{x})(y_i - \bar{y}) = 84$ and $\sum(x_i - \bar{x})^{2} = 35$, with $\bar{x} = 4$ and $\bar{y} = 11$. Find the intercept $b$ of the least squares line.
   = 1.4 ± 0.02 | calc: 11-(84/35)*4
   > $w = 84/35 = 2.4$, and $b = \bar{y} - w\bar{x} = 11 - 2.4\times4 = 1.4$.
14. [mcq] What is the main benefit of quantising a model from 32-bit floats to 8-bit integers for a microcontroller?
   - ( ) It always improves accuracy
   - ( ) It removes the need for a test set
   - (x) The model is 4 times smaller and uses fast integer arithmetic
   - ( ) It lets the model train on the device
   > Each weight takes 1 byte instead of 4, and integer multiply-accumulate is fast even without floating-point hardware. Accuracy usually falls slightly and must be re-checked.
15. [num] A fault detector produces 45 true positives, 30 false positives and 15 false negatives. Find its precision.
   = 0.6 ± 0.005 | calc: 45/(45+30)
   > Precision $= TP/(TP + FP) = 45/75 = 0.60$. Its recall is $45/60 = 0.75$.
16. [num] A network has 8 inputs, then fully connected layers of 12, 6 and 2 neurons. How many parameters does it have in total?
   = 200 ± 0 | calc: (8*12+12)+(12*6+6)+(6*2+2)
   > $(96 + 12) + (72 + 6) + (12 + 2) = 108 + 78 + 14 = 200$.
17. [num] A model needs 120 000 multiply-accumulates per inference. Each takes 12 clock cycles on an 80 MHz microcontroller. Find the inference time in milliseconds.
   = 18 ± 0.2 ms | calc: 120000*12/80e6*1000
   > $120\,000\times12 = 1.44\times10^{6}$ cycles, and $1.44\times10^{6}/(80\times10^{6}) = 0.018\ \text{s} = 18\ \text{ms}$.
18. [open] Explain what overfitting is, how you would detect it, and three things you could do to reduce it. Include how you would split the data for a gesture recogniser trained on recordings from 12 people.
   > Overfitting: the model fits particular features and noise of the training examples, so it does well on them and poorly on new data. Detection: hold out data; plot training and validation loss against epochs; overfitting shows as validation loss levelling off or rising while training loss keeps falling, or as a large gap between training and validation accuracy. Remedies (any three, explained): collect more and more varied data; use a smaller model or fewer features; stop early at the validation minimum; add L2 regularisation, which shrinks weights; augment the data (for example add noise or small time shifts). Splitting: by person, not by window, for example 8 people for training, 2 for validation and 2 for testing, so that no person's recordings appear on both sides. A random split of windows would leak each person's style into the test set and give an over-optimistic score. The test set is used once at the end.
19. [num] The model $\hat{y} = wx$ is trained by gradient descent with mean squared error on three points whose $x$ values are 2, 4 and 6. What is the largest learning rate for which training converges? Use $\eta_{max} = 1/a$ with $a = \frac{1}{N}\sum x_i^{2}$.
   = 0.0536 ± 0.0006 | calc: 1/((2^2+4^2+6^2)/3)
   > $a = (4 + 16 + 36)/3 = 18.67$, so $\eta_{max} = 1/18.67 = 0.0536$. Larger inputs mean a steeper loss and a smaller safe learning rate, which is why features are scaled.
20. [num] A logistic classifier with one feature has $w = 0.5$ and $b = 0$. For a training example with $x = 2$ and true label $y = 0$, do one gradient descent step on $w$ with learning rate 0.2. What is the new value of $w$?
   = 0.208 ± 0.003 | calc: 0.5-0.2*(1/(1+exp(-1))-0)*2
   > $z = 0.5\times2 = 1$, so $p = \sigma(1) = 0.731$. Gradient: $(p - y)x = 0.731\times2 = 1.462$. New weight: $0.5 - 0.2\times1.462 = 0.208$. The model was confidently wrong, so the weight falls sharply.
21. [num] The weights of a layer lie between $-0.5$ and $0.5$ and are quantised to 8-bit integers with scale $S = 0.5/127$. What integer is stored for a weight of 0.3?
   = 76 ± 0 | calc: round(0.3/(0.5/127))
   > $0.3/S = 0.3\times127/0.5 = 76.2$, which rounds to 76. It stands for $76\times0.003937 = 0.2992$, an error of 0.0008, well under $S/2 = 0.002$.
22. [num] A network has two inputs, two hidden ReLU neurons and one sigmoid output. For the input $(1, -2)$: $h_1 = \max(0,\ 0.5x_1 - 1.0x_2 + 0.2)$, $h_2 = \max(0,\ -1.5x_1 + 0.5x_2 + 1.0)$, and the output is $\sigma(0.8h_1 - 1.2h_2 - 1.0)$. Find the output.
   = 0.761 ± 0.005 | calc: 1/(1+exp(-(0.8*(0.5*1-1.0*(-2)+0.2)-1.2*0-1.0)))
   > $h_1 = \max(0,\ 0.5 + 2.0 + 0.2) = 2.7$. $h_2 = \max(0,\ -1.5 - 1.0 + 1.0) = \max(0, -1.5) = 0$. Output: $\sigma(0.8\times2.7 - 0 - 1.0) = \sigma(1.16) = 0.761$.
23. [num] A wearable runs a model 25 times a second. Each inference takes 2.0 ms at 6.0 mA, and the device draws 0.05 mA the rest of the time. How many days does a 300 mAh battery last?
   = 36 ± 0.5 days | calc: 300/(6*0.05+0.05*0.95)/24
   > The processor is active for $25\times2.0\ \text{ms} = 50\ \text{ms}$ per second, a duty cycle of 0.05. $I_{avg} = 6.0\times0.05 + 0.05\times0.95 = 0.3475\ \text{mA}$. Life: $300/0.3475 = 863\ \text{h} = 36$ days.
24. [open] You want a wand that recognises three gestures (circle, flick, shake) using an accelerometer and a microcontroller with 64 KB of flash and no floating-point hardware. Describe the whole design, from sampling to the deployed model, with the sums you would do at each stage.
   > A full answer covers: sampling (hand motion has content up to roughly 10 to 20 Hz, so sample each axis at about 100 Hz with the sensor's built-in anti-alias filter; a gesture lasts about 1 to 2 s, so a window is 100 to 200 samples per axis). Features (do not feed raw samples if a few features will do: per-axis mean, standard deviation, peak, or the window downsampled to about 10 points per axis, giving perhaps 30 features, scaled to similar ranges). Data (many repetitions from several people, including a fourth class "none of these"; split by person into training, validation and test). Model (a small network, for example 30 inputs, 16 and 8 hidden ReLU neurons, 4 outputs: $(30\times16+16) + (16\times8+8) + (8\times4+4) = 668$ parameters, well under 1 KB as 8-bit integers; about 640 MACs, a fraction of a millisecond). Training (gradient descent on cross-entropy, watching validation loss and stopping early; report precision and recall per class, not only accuracy). Deployment (quantise to 8 bits, re-test, run the model on a sliding window a few times a second, require two consecutive agreeing outputs to cut false triggers; estimate the average current from the duty cycle). Checks against the budget: flash, RAM for the window buffer, inference time against the sample period.

## Key terms

- **Model**: a formula with adjustable parameters that maps inputs to a prediction.
- **Feature**: one of the numbers describing an example that is fed to a model.
- **Loss**: a single number measuring how wrong a model is on a set of data.
- **Least squares**: choosing parameters to minimise the sum of the squared residuals.
- **Gradient descent**: repeatedly stepping the parameters in the direction that lowers the loss fastest.
- **Learning rate**: the size of each gradient descent step.
- **Sigmoid**: the function $1/(1 + e^{-z})$, which squashes any number into the range 0 to 1.
- **Cross-entropy**: the loss used for classifiers, which heavily penalises confident wrong answers.
- **Decision boundary**: the surface in feature space where a classifier's prediction changes from one class to another.
- **Neuron**: a unit that applies a non-linear activation to a weighted sum of its inputs.
- **ReLU**: the activation $\max(0, z)$.
- **Backpropagation**: the use of the chain rule, layer by layer from the output backwards, to find every gradient in a network.
- **Overfitting**: fitting the training data so closely that performance on new data gets worse.
- **Validation set**: data held back from training and used to choose the model and when to stop.
- **Precision and recall**: the fraction of alarms that are real, and the fraction of real events that raise an alarm.
- **Quantisation**: storing weights and activations as small integers with a scale factor to save memory and time.
- **Inference**: running a trained model on new input.
