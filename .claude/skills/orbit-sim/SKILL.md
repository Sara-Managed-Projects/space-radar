---
name: orbit-sim
description: How to pick and check an integrator for an orbit or gravity simulation in a Lab sim or a game. Use before writing one, and when a sim drifts.
---

# Orbit simulations

Written from textbooks (Newton's laws, symplectic integration). Harmony of the Spheres (GPL-3.0 by its package file) was read for ideas only;
no code or data from it is here or may be brought here.

- Work in units where the numbers are near one (AU, years, solar masses), not metres and seconds.
- Long runs of bound orbits: a symplectic method (velocity Verlet, or a fourth-order one such as Yoshida). Energy error stays bounded.
- Close encounters or launches: an adaptive method, or a smaller step chosen from the shortest orbital period present. Do not use Euler.
- Soften or merge bodies that touch, and say on the page which. Softening changes the physics near the point.
- A test for every sim: a circular two-body orbit returns to its start within a set distance after one period, and the relative energy error over 100 orbits
  stays under a limit written beside the test. A conserved quantity that drifts is a bug in the step, not in the drawing.
- Draw rate and step rate are separate: step with a fixed dt, draw what the state is.
- Say what was left out: relativity, other bodies, oblateness.
