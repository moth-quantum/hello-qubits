# Hello Quantum: taking your first steps into quantum computation

*An interactive tutorial in Hello Qubits, written out in full so that it can be read, taught or followed without the game, by people or by AI models.*

An interactive version of Hello Quantum by Dr James Wootton. Learn the fundamentals of quantum computing by asking qubits questions, giving them answers with X, Z and H, making them talk to each other with CZ, and then stepping beyond Clifford gates and beyond two qubits.

## How to use this file

- **Playing the game:** run Hello Qubits and choose *Hello Quantum tutorial* on the title screen. Each puzzle below is one screen.
- **Reading it:** each puzzle gives the starting values, the buttons and exactly what each does, the goal, a solution, and what it shows. Every number here was produced by the simulator in `tools/tutorial_engine.py`, which does exactly what the game does.
- **Teaching from it (people or AI tutors):** take one puzzle at a time. Before revealing what happens, ask the learner to predict it. Don't invent numbers: compute them with `tools/tutorial_engine.py` (needs only numpy), or use the ones given here.

## Conventions

- Two qubits, called qubit 1 and qubit 2.
- A value is a number from -1 to +1. In the game: black circle +1, white circle -1, grey 0.
- Values are written with the qubit number after each letter: X1 is X on qubit 1, Z1Z2 is the correlation of the Z outputs of both qubits, Y1X2 is Y on qubit 1 with X on qubit 2. (In code, `tools/tutorial_engine.py` writes these as two-letter strings, first letter qubit 1: `XI`, `ZZ`, `YX`.)
- A **turn about a pole** G by angle theta applies exp(-i theta G / 2). For example ry(theta) on qubit 1 is a turn about Y1 by theta, and rx(theta) is a turn about X1.
- The game board is the diamond from Hello Qubits, extended with the Y values: qubit 1's own values (Z1, X1, Y1) run down the left edge, qubit 2's down the right edge, and each correlation sits where its two rows meet.

## 1. Asking qubits questions

Normal computers store and process information using bits, which take one of two values, usually called 0 and 1. Quantum computers use qubits: quantum objects that can be made to give us a bit. Getting a bit from a qubit is like asking it a question that it answers with 0 or 1. Of the infinite set of possible questions, two have become favourites. We draw a qubit as a pair of circles, one for each question. A black circle means the qubit is certain to answer 0, a white circle certain to answer 1, and a grey (outline) circle means it will decide randomly at the moment it is asked.

### Puzzle 0.1: Black or white?

Normal computers use bits: 0 or 1. Quantum computers use qubits, which give us a bit when we ask them a question.

We draw a qubit as a pair of circles, one for each of our two favourite questions. Here Z1 is the bottom circle of qubit 1 and X1 is its top circle.

Black means the qubit is certain to answer 0. White means certain to answer 1. Grey means it will decide at random when asked.

Qubits start life as |0⟩: the bottom circle is black. Use the X gate to make the bottom circle white.

- **Board shows:** Z1, X1 only.
- **Start:** Z1 = +1.000.
- **Buttons:**
  1. *X on qubit 1*: turn about X1 by +1 pi. Can move: Z1. Discs: (Z1, Y1).
- **Goal:** Z1 = -1 (within 0.05).
- **A solution:** buttons 1. Afterwards: Z1 = -1.000.
- **What it shows:** The X gate flips the bottom circle, just like flipping a light switch. The qubit would now answer 1 when asked about its bottom circle. This state is called |1⟩. The top circle stayed grey: random stays random.

### Puzzle 0.2: One certainty at a time

The H gate swaps the two circles of a qubit.

Starting from |0⟩, swap the black circle up to the top, so that the qubit is certain of its answer to the top question instead.

- **Board shows:** Z1, X1 only.
- **Start:** Z1 = +1.000.
- **Buttons:**
  1. *X on qubit 1*: turn about X1 by +1 pi. Can move: Z1. Discs: (Z1, Y1).
  2. *H on qubit 1*: turn about (X1 + Z1)/sqrt2 by +1 pi. Can move: Z1, X1.
- **Goal:** X1 = +1 (within 0.05).
- **A solution:** buttons 2. Afterwards: X1 = +1.000.
- **What it shows:** When the top circle is certain, the bottom one is completely random, and vice versa. A qubit can only be certain of its answer to one question at a time. This new state is called |+⟩.

### Puzzle 0.3: The minus state

Now make the top circle white instead. This state is called |-⟩.

There is more than one way: you can do an X before the H, or a Z after it. The Z gate flips the top circle, just as X flips the bottom one.

- **Board shows:** Z1, X1 only.
- **Start:** Z1 = +1.000.
- **Buttons:**
  1. *X on qubit 1*: turn about X1 by +1 pi. Can move: Z1. Discs: (Z1, Y1).
  2. *Z on qubit 1*: turn about Z1 by +1 pi. Can move: X1. Discs: (X1, Y1).
  3. *H on qubit 1*: turn about (X1 + Z1)/sqrt2 by +1 pi. Can move: Z1, X1.
- **Goal:** X1 = -1 (within 0.05).
- **A solution:** buttons 1, 3. Afterwards: X1 = -1.000.
- **What it shows:** X then H gives |-⟩, and so does H then Z. Notice that X does nothing to a grey circle, and neither does Z: random stays random.

## 2. Two qubits

With two qubits, describing each one by its own two circles is not enough. Their answers can be random on their own but certain to agree or disagree when both are asked at once. So we add circles for every pair of questions: where the rows of the two qubits meet, a black circle means the answers are certain to agree, white means certain to disagree, and grey means agreement is random.

### Puzzle 1.1: Where did the certainty go?

These two qubits have been through a little quantum program. Now all four of their own circles are grey: whichever question you ask either qubit, the answer is random.

So where has the certainty gone? Look at Z1Z2, nestled between the bottom circles. It is black: the two bottom answers are random, but certain to agree.

X1X2, where the top rows meet, is white: the top answers are certain to disagree. Z1X2 and X1Z2 are grey: those agree only at random.

Use X on qubit 2 to turn the agreement of the bottom answers into a disagreement.

- **Board shows:** Z1, X1, Z2, X2, Z1Z2, X1X2, Z1X2, X1Z2 only.
- **Start:** Z1Z2 = +1.000, X1X2 = -1.000.
- **Outlined:** Z1Z2, X1X2.
- **Buttons:**
  1. *X on qubit 2*: turn about X2 by +1 pi. Can move: Z2, Z1Z2, X1Z2. Discs: (Z2, Y2), (Z1Z2, Z1Y2), (X1Z2, X1Y2).
- **Goal:** Z1Z2 = -1 (within 0.05).
- **A solution:** buttons 1. Afterwards: Z1Z2 = -1.000, X1X2 = -1.000.
- **What it shows:** Changing qubit 2's bottom circle also changes how it relates to qubit 1: agreements become disagreements. So X flips a whole row of circles, not just one. The qubits truly did not know their answers until asked, yet they always conspire to agree or disagree.

### Puzzle 1.2: Agree on top

Same two qubits. Their top answers are certain to disagree (X1X2 is white).

Z flips a qubit's top circle, and with it the whole top row of that qubit. Make the top answers certain to agree.

- **Board shows:** Z1, X1, Z2, X2, Z1Z2, X1X2, Z1X2, X1Z2 only.
- **Start:** Z1Z2 = +1.000, X1X2 = -1.000.
- **Buttons:**
  1. *Z on qubit 1*: turn about Z1 by +1 pi. Can move: X1, X1Z2, X1X2. Discs: (X1, Y1), (X1Z2, Y1Z2), (X1X2, Y1X2).
  2. *Z on qubit 2*: turn about Z2 by +1 pi. Can move: X2, Z1X2, X1X2. Discs: (X2, Y2), (Z1X2, Z1Y2), (X1X2, X1Y2).
- **Goal:** X1X2 = +1 (within 0.05).
- **A solution:** buttons 1. Afterwards: Z1Z2 = +1.000, X1X2 = +1.000.
- **What it shows:** One Z on either qubit is enough. Two would flip X1X2 twice and put it back. With these eight circles we have a full description of the answers to expect, whatever pair of questions we ask.

## 3. Giving qubits answers

Qubits all start as |0⟩: when asked about their bottom circle, they answer 0. X flips a qubit's bottom circle and its whole row. Z flips its top circle and that row. H swaps the two circles of a qubit, along with their rows. These are Clifford operations: gates with a straightforward effect on the circles.

### Puzzle 2.1: Flip both

Two qubits at the start of their lives: both bottom circles are black, and so is Z1Z2, because both bottom answers will be 0 and so certainly agree.

Make both qubits answer 1 to their bottom question. Watch what happens to Z1Z2.

- **Board shows:** Z1, X1, Z2, X2, Z1Z2, X1X2, Z1X2, X1Z2 only.
- **Start:** Z1 = +1.000, Z2 = +1.000, Z1Z2 = +1.000.
- **Buttons:**
  1. *X on qubit 1*: turn about X1 by +1 pi. Can move: Z1, Z1Z2, Z1X2. Discs: (Z1, Y1), (Z1Z2, Y1Z2), (Z1X2, Y1X2).
  2. *X on qubit 2*: turn about X2 by +1 pi. Can move: Z2, Z1Z2, X1Z2. Discs: (Z2, Y2), (Z1Z2, Z1Y2), (X1Z2, X1Y2).
- **Goal:** Z1 = -1, Z2 = -1 (within 0.05).
- **A solution:** buttons 1, 2. Afterwards: Z1 = -1.000, Z2 = -1.000, Z1Z2 = +1.000.
- **What it shows:** Each X flipped a whole row, so Z1Z2 was flipped twice and is black again. Both qubits now answer 1, so their answers still agree.

### Puzzle 2.2: Swap the rows

H swaps the two circles of a qubit, and their whole rows with them.

Move the certainty of both qubits up to their top circles, to make the state |+⟩ on each.

- **Board shows:** Z1, X1, Z2, X2, Z1Z2, X1X2, Z1X2, X1Z2 only.
- **Start:** Z1 = +1.000, Z2 = +1.000, Z1Z2 = +1.000.
- **Buttons:**
  1. *X on qubit 1*: turn about X1 by +1 pi. Can move: Z1, Z1Z2, Z1X2. Discs: (Z1, Y1), (Z1Z2, Y1Z2), (Z1X2, Y1X2).
  2. *H on qubit 1*: turn about (X1 + Z1)/sqrt2 by +1 pi. Can move: Z1, Z1Z2, Z1X2, X1, X1Z2, X1X2.
  3. *H on qubit 2*: turn about (X2 + Z2)/sqrt2 by +1 pi. Can move: Z2, X2, Z1Z2, Z1X2, X1Z2, X1X2.
  4. *X on qubit 2*: turn about X2 by +1 pi. Can move: Z2, Z1Z2, X1Z2. Discs: (Z2, Y2), (Z1Z2, Z1Y2), (X1Z2, X1Y2).
- **Goal:** X1 = +1, X2 = +1 (within 0.05).
- **A solution:** buttons 2, 3. Afterwards: X1 = +1.000, X2 = +1.000, X1X2 = +1.000.
- **What it shows:** Z1Z2 moved to X1Z2 and then to X1X2: the certainty travelled across the grid. But H alone can't explore the whole grid. For that, the qubits need to talk to each other.

### Puzzle 2.3: Plus and minus

Make qubit 1 |-⟩ (top circle white) and qubit 2 |+⟩ (top circle black).

- **Board shows:** Z1, X1, Z2, X2, Z1Z2, X1X2, Z1X2, X1Z2 only.
- **Start:** Z1 = +1.000, Z2 = +1.000, Z1Z2 = +1.000.
- **Buttons:**
  1. *X on qubit 1*: turn about X1 by +1 pi. Can move: Z1, Z1Z2, Z1X2. Discs: (Z1, Y1), (Z1Z2, Y1Z2), (Z1X2, Y1X2).
  2. *Z on qubit 1*: turn about Z1 by +1 pi. Can move: X1, X1Z2, X1X2. Discs: (X1, Y1), (X1Z2, Y1Z2), (X1X2, Y1X2).
  3. *H on qubit 1*: turn about (X1 + Z1)/sqrt2 by +1 pi. Can move: Z1, Z1Z2, Z1X2, X1, X1Z2, X1X2.
  4. *H on qubit 2*: turn about (X2 + Z2)/sqrt2 by +1 pi. Can move: Z2, X2, Z1Z2, Z1X2, X1Z2, X1X2.
- **Goal:** X1 = -1, X2 = +1 (within 0.05).
- **A solution:** buttons 3, 2, 4. Afterwards: X1 = -1.000, X2 = +1.000, X1X2 = -1.000.
- **What it shows:** Now the top answers are certain to disagree, so X1X2 is white.

## 4. Making qubits talk to each other

When programming quantum computers, our goal is to guide the limited certainty of the qubits on a journey from input to output. For that we need gates that act on more than one qubit at once: controlled gates. One of the most important is the controlled-Z, or CZ. There are three ways to explain what it does. They seem to say quite different things, but they are all equally true.

### Puzzle 3.1: CZ as a switch

One way to explain CZ: it looks at the bottom circle of qubit 1. If it is white, CZ does a Z to qubit 2. If it is black, it does nothing. Qubit 1 acts like a switch.

Here qubit 1's bottom circle is white, and qubit 2 is |+⟩. Use CZ to make qubit 2's top circle white.

- **Board shows:** Z1, X1, Z2, X2, Z1Z2, X1X2, Z1X2, X1Z2 only.
- **Start:** Z1 = -1.000, X2 = +1.000, Z1X2 = -1.000.
- **Buttons:**
  1. *CZ*: turn about Z1Z2 by -0.5 pi and turn about Z1 by +0.5 pi and turn about Z2 by +0.5 pi. Can move: X2, Z1X2, X1, X1Z2, X1X2.
- **Goal:** X2 = -1 (within 0.05).
- **A solution:** buttons 1. Afterwards: Z1 = -1.000, X2 = -1.000, Z1X2 = +1.000.
- **What it shows:** The switch was on, so qubit 2 got a Z.

### Puzzle 3.2: The other way round

A second explanation is exactly the same, with the roles reversed: qubit 2's bottom circle is the switch, and qubit 1 might get a Z.

Here qubit 2's bottom circle is white and qubit 1 is |+⟩. Make qubit 1's top circle white.

- **Board shows:** Z1, X1, Z2, X2, Z1Z2, X1X2, Z1X2, X1Z2 only.
- **Start:** X1 = +1.000, Z2 = -1.000, X1Z2 = -1.000.
- **Buttons:**
  1. *CZ*: turn about Z1Z2 by -0.5 pi and turn about Z1 by +0.5 pi and turn about Z2 by +0.5 pi. Can move: X2, Z1X2, X1, X1Z2, X1X2.
- **Goal:** X1 = -1 (within 0.05).
- **A solution:** buttons 1. Afterwards: X1 = -1.000, Z2 = -1.000, X1Z2 = +1.000.
- **What it shows:** It is the exact same CZ, interpreted in the completely opposite way.

### Puzzle 3.3: CZ moves circles

The third explanation is quite different: CZ simply moves circles around. It swaps X1 with X1Z2 on the left, and X2 with Z1X2 on the right.

Both qubits are |+⟩. Use CZ to move their certainty into the correlations.

- **Board shows:** Z1, X1, Z2, X2, Z1Z2, X1X2, Z1X2, X1Z2 only.
- **Start:** X1 = +1.000, X2 = +1.000, X1X2 = +1.000.
- **Buttons:**
  1. *CZ*: turn about Z1Z2 by -0.5 pi and turn about Z1 by +0.5 pi and turn about Z2 by +0.5 pi. Can move: X2, Z1X2, X1, X1Z2, X1X2.
- **Goal:** X1Z2 = +1, Z1X2 = +1 (within 0.05).
- **A solution:** buttons 1. Afterwards: Z1X2 = +1.000, X1Z2 = +1.000.
- **What it shows:** All the certainty is now in correlations: the qubits are entangled. But look at X1X2 at the very top. It went from black to grey, and nothing on this board explains where it went. Keep that mystery in mind for the next chapter.

### Puzzle 3.4: Make a Bell pair

Now put it all together. Starting from |00⟩, make the two qubits certain to agree on both their bottom answers and their top answers, while each answer on its own is random.

- **Board shows:** Z1, X1, Z2, X2, Z1Z2, X1X2, Z1X2, X1Z2 only.
- **Start:** Z1 = +1.000, Z2 = +1.000, Z1Z2 = +1.000.
- **Buttons:**
  1. *H on qubit 1*: turn about (X1 + Z1)/sqrt2 by +1 pi. Can move: Z1, Z1Z2, Z1X2, X1, X1Z2, X1X2.
  2. *H on qubit 2*: turn about (X2 + Z2)/sqrt2 by +1 pi. Can move: Z2, X2, Z1Z2, Z1X2, X1Z2, X1X2.
  3. *CZ*: turn about Z1Z2 by -0.5 pi and turn about Z1 by +0.5 pi and turn about Z2 by +0.5 pi. Can move: X2, Z1X2, X1, X1Z2, X1X2.
- **Goal:** Z1Z2 = +1, X1X2 = +1 (within 0.05).
- **A solution:** buttons 1, 2, 3, 2. Afterwards: Z1Z2 = +1.000, X1X2 = +1.000.
- **What it shows:** This is a Bell state, one of the most famous entangled states. CZ moved certainty into X1Z2 and Z1X2, and the final H swapped them into Z1Z2 and X1X2.

## 5. The full grid

Eight circles don't fully describe a pair of qubits. For a complete description, each qubit needs a third question, Y, and so a third circle. With all the agreements and disagreements between them, two qubits need a grid of 15 circles. The S gate is a quarter turn that moves a qubit's top circle (X) into its new Y circle.

### Puzzle 4.1: The third question

Here is the full grid of 15 circles. Each qubit has gained a third circle, Y1 and Y2, above the other two.

Qubit 1 is |+⟩. The S gate moves its X circle into its Y circle. Make Y1 black.

- **Board shows:** all 15 values.
- **Start:** Z2 = +1.000, X1 = +1.000, X1Z2 = +1.000.
- **Buttons:**
  1. *S on qubit 1*: turn about Z1 by +0.5 pi. Can move: X1, X1Z2, X1X2, X1Y2, Y1, Y1Z2, Y1X2, Y1Y2. Discs: (X1, Y1), (X1Z2, Y1Z2), (X1X2, Y1X2), (X1Y2, Y1Y2).
  2. *H on qubit 1*: turn about (X1 + Z1)/sqrt2 by +1 pi. Can move: Z1, Z1Z2, Z1X2, Z1Y2, X1, X1Z2, X1X2, X1Y2, Y1, Y1Z2, Y1X2, Y1Y2.
- **Goal:** Y1 = +1 (within 0.05).
- **A solution:** buttons 1. Afterwards: Z2 = +1.000, Y1 = +1.000, Y1Z2 = +1.000.
- **What it shows:** S moved the certainty from X1 to Y1. Two S gates make a Z.

### Puzzle 4.2: Solve the CZ mystery

In chapter 4, CZ turned X1X2 grey, and the small board couldn't say why. With the full grid we can.

These qubits are both certain about Y, so Y1Y2 is black and X1X2 is grey. Press CZ and watch X1X2.

- **Board shows:** all 15 values.
- **Start:** Y2 = +1.000, Y1 = +1.000, Y1Y2 = +1.000.
- **Outlined:** X1X2, Y1Y2.
- **Buttons:**
  1. *CZ*: turn about Z1Z2 by -0.5 pi and turn about Z1 by +0.5 pi and turn about Z2 by +0.5 pi. Can move: X2, Y2, Z1X2, Z1Y2, X1, X1Z2, X1X2, X1Y2, Y1, Y1Z2, Y1X2, Y1Y2.
- **Goal:** X1X2 = +1 (within 0.05).
- **A solution:** buttons 1. Afterwards: Z1Y2 = +1.000, X1X2 = +1.000, Y1Z2 = +1.000.
- **What it shows:** CZ also swaps X1X2 with Y1Y2. That is the mystery solved: the top circle of the small board was being swapped with a circle that the small board didn't show.

## 6. Beyond Clifford, beyond two qubits

Every gate so far is a Clifford gate: it only swaps circles or flips them between black and white. Clifford gates are key to moving information around in quantum computers, and to error correction. But for full quantum computation we need circles that are 'mostly black' or 'a bit biased towards white': non-Clifford gates such as T. And for more qubits we need many more circles: 63 for three qubits, 255 for four, 4^n - 1 for n.

### Puzzle 5.1: Shades of grey

T is a non-Clifford gate: an eighth of a turn, half of an S. Tdg turns the other way.

Qubit 1 is |+⟩. Press T once and look at X1 and Y1: neither black nor white, but mostly black. The certainty has been spread out.

Make Y1 black.

- **Board shows:** all 15 values.
- **Start:** Z2 = +1.000, X1 = +1.000, X1Z2 = +1.000.
- **Buttons:**
  1. *T on qubit 1*: turn about Z1 by +0.25 pi. Can move: X1, X1Z2, X1X2, X1Y2, Y1, Y1Z2, Y1X2, Y1Y2. Discs: (X1, Y1), (X1Z2, Y1Z2), (X1X2, Y1X2), (X1Y2, Y1Y2).
  2. *Tdg on qubit 1*: turn about Z1 by -0.25 pi. Can move: X1, X1Z2, X1X2, X1Y2, Y1, Y1Z2, Y1X2, Y1Y2. Discs: (X1, Y1), (X1Z2, Y1Z2), (X1X2, Y1X2), (X1Y2, Y1Y2).
- **Goal:** Y1 = +1 (within 0.05).
- **A solution:** buttons 1, 1. Afterwards: Z2 = +1.000, Y1 = +1.000, Y1Z2 = +1.000.
- **What it shows:** Two T gates make an S. Non-Clifford gates let us spread certainty out, swish it around the grid, and recombine it in new and unexpected ways.

### Puzzle 5.2: Beyond two qubits

Two qubits need 15 circles. Three qubits need a cube of 63. Four need a hypercube of 255, and n qubits need 4^n - 1. The information grows exponentially.

So pictures like this one only work for small numbers of qubits. If we could easily picture a large quantum computer, we could easily simulate it, and there'd be no need to build one.

By guiding information through this huge space, quantum computers can find routes from input to output that are impossible on a normal computer. But when you are starting out, two qubits are plenty. Play freely with all the gates.

- **Board shows:** all 15 values.
- **Start:** Z2 = +1.000, Z1 = +1.000, Z1Z2 = +1.000.
- **Buttons:**
  1. *X on qubit 1*: turn about X1 by +1 pi. Can move: Z1, Z1Z2, Z1X2, Z1Y2, Y1, Y1Z2, Y1X2, Y1Y2. Discs: (Z1, Y1), (Z1Z2, Y1Z2), (Z1X2, Y1X2), (Z1Y2, Y1Y2).
  2. *Z on qubit 1*: turn about Z1 by +1 pi. Can move: X1, X1Z2, X1X2, X1Y2, Y1, Y1Z2, Y1X2, Y1Y2. Discs: (X1, Y1), (X1Z2, Y1Z2), (X1X2, Y1X2), (X1Y2, Y1Y2).
  3. *H on qubit 1*: turn about (X1 + Z1)/sqrt2 by +1 pi. Can move: Z1, Z1Z2, Z1X2, Z1Y2, X1, X1Z2, X1X2, X1Y2, Y1, Y1Z2, Y1X2, Y1Y2.
  4. *S on qubit 1*: turn about Z1 by +0.5 pi. Can move: X1, X1Z2, X1X2, X1Y2, Y1, Y1Z2, Y1X2, Y1Y2. Discs: (X1, Y1), (X1Z2, Y1Z2), (X1X2, Y1X2), (X1Y2, Y1Y2).
  5. *T on qubit 1*: turn about Z1 by +0.25 pi. Can move: X1, X1Z2, X1X2, X1Y2, Y1, Y1Z2, Y1X2, Y1Y2. Discs: (X1, Y1), (X1Z2, Y1Z2), (X1X2, Y1X2), (X1Y2, Y1Y2).
  6. *CZ*: turn about Z1Z2 by -0.5 pi and turn about Z1 by +0.5 pi and turn about Z2 by +0.5 pi. Can move: X2, Y2, Z1X2, Z1Y2, X1, X1Z2, X1X2, X1Y2, Y1, Y1Z2, Y1X2, Y1Y2.
  7. *X on qubit 2*: turn about X2 by +1 pi. Can move: Z2, Y2, Z1Z2, Z1Y2, X1Z2, X1Y2, Y1Z2, Y1Y2. Discs: (Z2, Y2), (Z1Z2, Z1Y2), (X1Z2, X1Y2), (Y1Z2, Y1Y2).
  8. *Z on qubit 2*: turn about Z2 by +1 pi. Can move: X2, Y2, Z1X2, Z1Y2, X1X2, X1Y2, Y1X2, Y1Y2. Discs: (X2, Y2), (Z1X2, Z1Y2), (X1X2, X1Y2), (Y1X2, Y1Y2).
  9. *H on qubit 2*: turn about (X2 + Z2)/sqrt2 by +1 pi. Can move: Z2, X2, Y2, Z1Z2, Z1X2, Z1Y2, X1Z2, X1X2, X1Y2, Y1Z2, Y1X2, Y1Y2.
  10. *S on qubit 2*: turn about Z2 by +0.5 pi. Can move: X2, Y2, Z1X2, Z1Y2, X1X2, X1Y2, Y1X2, Y1Y2. Discs: (X2, Y2), (Z1X2, Z1Y2), (X1X2, X1Y2), (Y1X2, Y1Y2).
  11. *T on qubit 2*: turn about Z2 by +0.25 pi. Can move: X2, Y2, Z1X2, Z1Y2, X1X2, X1Y2, Y1X2, Y1Y2. Discs: (X2, Y2), (Z1X2, Z1Y2), (X1X2, X1Y2), (Y1X2, Y1Y2).
- **Goal:** none, explore.

## Summary

1. Two values that **anticommute** (odd count) form a **disc**, and their product is its **pole**.
2. A turn turns **every disc with its pole** at once. A turn only touches words that overlap its pole.
3. The squares of all values add up to a fixed **budget**. A disc's radius shows how much of it is there; a loud pole squeezes its discs. Entanglement moves certainty from single-qubit discs into correlation discs. Values at +1 or -1 are **saturated**.
4. Values that **commute** are linked through their product: if it is loud, they are **locked twins**.
5. Turns about **correlation poles** move certainty between single qubits and correlations.
6. **Pushes** (for learning rules) link commuting values through their products and make anticommuting values compete.
7. What you can change depends on which **poles** you can turn about. Targets let the device find the turns.
