# English-first edition · Changes from the previous release

[English](CHANGES.md) · [简体中文](CHANGES.zh-CN.md) · [Open course](../course.html?lang=en) · [Review all 89 labs](review.html?lang=en)

All 23 pages open in English unless the address specifies Chinese. The English control appears first. Switching languages updates labels, titles and internal navigation while keeping the current section. Both languages now have a teaching plan, review notes, verification table and textbook line index.

The comparison below uses the previous local release as its baseline. 66 of 84 sections changed inside the module, including editorial changes. All 84 received the common interface update. The table distinguishes changes in each module from changes shared by the whole site.

## Verification

Claude Code reviewed the original code and the subsequent revisions in two static passes, with selected hand calculations. Codex made the changes and ran the browser tests. We compared 909 pairs of model outputs. Tests included 420 chapter views, 150 states of the extended labs, and 27,378 exported rows in each language. The desktop and mobile checks used offline Chrome with simulated viewport sizes.

## Featured labs

- [3D focal mechanisms and stereographic projection](../index.html?lang=en)　Arrows indicate P-wave polarity. P and T axes more than 2° from orthogonal are rejected.
- [Green’s functions and the moment tensor](../section_9_1_green_s_functions_the_moment_tensor_interactive_lab.html?lang=en)　Radial P and transverse S records are separated. For a 0.25 km M₁₂ arm at 10°, the delays are 7.235 and 12.532 ms. Amplitudes are scaled separately.
- [Source theory](../chapter_9_source_theory_interactive_lab.html?lang=en)　The water level now scales with peak spectral power. The stress-drop example uses the strain change across the fault diameter.
- [Magnitude saturation and source spectra](../section_9_4_9_7_magnitude_saturation_source_spectra_lab.html?lang=en)　The smooth asymptotes are illustrative. At 3 MPa the 0.05 Hz crossing occurs near Mw 7.19.
- [Finite-fault inversion](../finite_fault_inversion_lab.html?lang=en)　The extra-station exercise keeps the selected slip on entry and resets to [2, 1, 1] m on request.

## Chapter 1 · Introduction

- [1.1 A brief history of seismology](ch01.html?lang=en#1.1)　Module text or presentation revised.
- [1.2 Exercises](ch01.html?lang=en#1.2)　Separate velocity-model error from arrival-time bias. At 6.5 s and 3 km/s the model error is −0.250 km. A positive pick bias of 30 ms adds 0.045 km, giving −0.205 km overall. The smaller absolute error is accidental cancellation.

## Chapter 2 · Stress and strain

- [2.1 The stress tensor](ch02.html?lang=en#2.1)　The two in-plane principal stresses are −14.38 and −55.62 MPa. The maximum in-plane shear is 20.62 MPa. Including a third principal stress of 0 MPa gives a three-dimensional maximum of 27.81 MPa. The question now distinguishes the two.
- [2.2 The strain tensor](ch02.html?lang=en#2.2)　Module text or presentation revised.
- [2.3 The linear stress–strain relationship](ch02.html?lang=en#2.3)　Shared interface update only.
- [2.4 Exercises](ch02.html?lang=en#2.4)　Module text or presentation revised.

## Chapter 3 · The seismic wave equation

- [3.1 Introduction: The wave equation](ch03.html?lang=en#3.1)　Shared interface update only.
- [3.2 The momentum equation](ch03.html?lang=en#3.2)　Module text or presentation revised.
- [3.3 The seismic wave equation](ch03.html?lang=en#3.3)　Module text or presentation revised.
- [3.4 Plane waves](ch03.html?lang=en#3.4)　Module text or presentation revised.
- [3.5 Polarizations of P and S waves](ch03.html?lang=en#3.5)　Shared interface update only.
- [3.6 Spherical waves](ch03.html?lang=en#3.6)　Module text or presentation revised.
- [3.7 Methods for computing synthetic seismograms](ch03.html?lang=en#3.7)　Waveforms are synthesized in the frequency domain using the second-order finite-difference dispersion relation. Peak times are shown explicitly. This example illustrates phase error without solving for the entire wavefield on a time grid.
- [3.8 The future of seismology?](ch03.html?lang=en#3.8)　Module text or presentation revised.
- [3.9 Equations for 2-D isotropic finite differences](ch03.html?lang=en#3.9)　Module text or presentation revised.
- [3.10 Exercises](ch03.html?lang=en#3.10)　The spatial error is empirical. The time step controls the stability check. At Δx = 1 m and Δt = 1.5 ms the Courant number is 6.75. An unstable configuration shows the analytical reference and suppresses unreliable velocity and reflection estimates.

## Chapter 4 · Ray theory: Travel times

- [4.1 Snell’s law](ch04.html?lang=en#4.1)　Shared interface update only.
- [4.2 Ray paths for laterally homogeneous models](ch04.html?lang=en#4.2)　The distance error is now reported numerically because differences between rays may be smaller than a screen pixel. At the default gradient the absolute error goes from 0.3592 m at N=4 to 0.001404 m at N=64.
- [4.3 Travel time curves and delay times](ch04.html?lang=en#4.3)　Module text or presentation revised.
- [4.4 Low-velocity zones](ch04.html?lang=en#4.4)　A reflection branch from the base of the low-velocity zone is now included. The 149.7 km gap between shallow and deep turning branches applies only to turning rays. The bottom reflection is critical at 102.6 km and is already supercritical near 104 km. Tested 1,296 parameter combinations.
- [4.5 Summary of 1-D ray tracing equations](ch04.html?lang=en#4.5)　Snell’s law now determines whether the ray turns in the gradient or reflects at the base. At p=0.14 s/km the ray reflects at 30 km. For p=0.164 and 0.166 s/km the turning depths are 24.39 and 6.02 km. The horizontal and vertical display scales are independent.
- [4.6 Spherical-Earth ray tracing](ch04.html?lang=en#4.6)　At p=0 and an epicentral distance of 180°, the ray passes through the center of the sphere. The preset now identifies it as a diametral ray.
- [4.7 The Earth-flattening transformation](ch04.html?lang=en#4.7)　Module text or presentation revised.
- [4.8 Three-dimensional ray tracing](ch04.html?lang=en#4.8)　Module text or presentation revised.
- [4.9 Ray nomenclature](ch04.html?lang=en#4.9)　Module text or presentation revised.
- [4.10 Global body-wave observations](ch04.html?lang=en#4.10)　Shared interface update only.
- [4.11 Exercises](ch04.html?lang=en#4.11)　Module text or presentation revised.

## Chapter 5 · Inversion of travel time data

- [5.1 One-dimensional velocity inversion](ch05.html?lang=en#5.1)　Module text or presentation revised.
- [5.2 Straight-line fitting](ch05.html?lang=en#5.2)　Module text or presentation revised.
- [5.3 τ(p) Inversion](ch05.html?lang=en#5.3)　Module text or presentation revised.
- [5.4 Linear programming and regularization methods](ch05.html?lang=en#5.4)　Module text or presentation revised.
- [5.5 Summary: One-dimensional velocity inversion](ch05.html?lang=en#5.5)　The bottom-only observation has rank one. With 1 ms noise and damping 0.05 km², the posterior standard deviation of s₁ falls from 0.00317 to 0.00049 s/km when an interface receiver is added. Both values are shown. Without damping the bottom-only uncertainty is unbounded.
- [5.6 Three-dimensional velocity inversion](ch05.html?lang=en#5.6)　Module text or presentation revised.
- [5.7 Earthquake location](ch05.html?lang=en#5.7)　Module text or presentation revised.
- [5.8 Exercises](ch05.html?lang=en#5.8)　The example recovers a second-layer thickness of 20.0 km. As v₂ rises from 5 to 6 km/s, the intercept difference b₃−b₂ shrinks from about 5.20 to 1.74 s. The estimate becomes more sensitive to picking errors.

## Chapter 6 · Ray theory: Amplitude and phase

- [6.1 Energy in seismic waves](ch06.html?lang=en#6.1)　Module text or presentation revised.
- [6.2 Geometrical spreading in 1-D velocity models](ch06.html?lang=en#6.2)　Shared interface update only.
- [6.3 Reflection and transmission coefficients](ch06.html?lang=en#6.3)　Module text or presentation revised.
- [6.4 Turning points and Hilbert transforms](ch06.html?lang=en#6.4)　Shared interface update only.
- [6.5 Matrix methods for modeling plane waves](ch06.html?lang=en#6.5)　Module text or presentation revised.
- [6.6 Attenuation](ch06.html?lang=en#6.6)　Module text or presentation revised.
- [6.7 Exercises](ch06.html?lang=en#6.7)　This is a forward model of SH reflection and attenuation. Recovering Q from the synthetic amplitude ratio checks the algebra. A single normal-incidence reflection coefficient cannot independently constrain both velocity and density.

## Chapter 7 · Reflection seismology

- [7.1 Zero-offset sections](ch07.html?lang=en#7.1)　Shared interface update only.
- [7.2 Common midpoint stacking](ch07.html?lang=en#7.2)　Shared interface update only.
- [7.3 Sources and deconvolution](ch07.html?lang=en#7.3)　Resolution is judged from two peaks and the intervening minimum on each trace. The wavelet width is labeled FWHM. With a 30 Hz source and a 10 ms gap, the midpoint amplitude exceeds both nominal reflection amplitudes, so the raw trace has a merged peak.
- [7.4 Migration](ch07.html?lang=en#7.4)　Module text or presentation revised.
- [7.5 Velocity analysis](ch07.html?lang=en#7.5)　Shared interface update only.
- [7.6 Receiver functions](ch07.html?lang=en#7.6)　Shared interface update only.
- [7.7 Kirchhoff theory](ch07.html?lang=en#7.7)　Shared interface update only.
- [7.8 Exercises](ch07.html?lang=en#7.8)　The moveout relation uses the slope of t² versus x² to recover 1/v². This keeps travel-time and distance units distinct. Use the intercept to obtain t₀ and depth vt₀/2.

## Chapter 8 · Surface waves and normal modes

- [8.1 Love waves](ch08.html?lang=en#8.1)　Shared interface update only.
- [8.2 Rayleigh waves](ch08.html?lang=en#8.2)　Module text or presentation revised.
- [8.3 Dispersion](ch08.html?lang=en#8.3)　Matched presets isolate the effect of dispersion. The strong-dispersion example broadens from 22.49 to 51.75 s in full width at half maximum, a factor of 2.30. The matched nondispersive example stays at 1.00.
- [8.4 Global surface waves](ch08.html?lang=en#8.4)　Module text or presentation revised.
- [8.5 Observing surface waves](ch08.html?lang=en#8.5)　Shared interface update only.
- [8.6 Normal modes](ch08.html?lang=en#8.6)　The fixed-phase-speed model uses a Rayleigh speed of 0.92β. At ℓ=10 it gives about 0.96 mHz. The 8% speed difference is an input assumption. It does not measure error against observed Earth modes or PREM.
- [8.7 Exercises](ch08.html?lang=en#8.7)　Module text or presentation revised.

## Chapter 9 · Earthquakes and source theory

- [9.1 Green’s functions and the moment tensor](ch09.html?lang=en#9.1)　Module text or presentation revised.
- [9.2 Earthquake faults](ch09.html?lang=en#9.2)　Module text or presentation revised.
- [9.3 Radiation patterns and beach balls](ch09.html?lang=en#9.3)　Module text or presentation revised.
- [9.4 Far-field pulse shapes](ch09.html?lang=en#9.4)　Forward and backward durations differ by a factor of 5.67 at vᵣ/c=0.7. The reference Brune corner is fixed at given rupture speed and length. The half-amplitude crossing of the product spectrum and the first sinc zero both change with azimuth.
- [9.5 Stress drop](ch09.html?lang=en#9.5)　Module text or presentation revised.
- [9.6 Radiated seismic energy](ch09.html?lang=en#9.6)　Module text or presentation revised.
- [9.7 Earthquake magnitude](ch09.html?lang=en#9.7)　Module text or presentation revised.
- [9.8 Finite slip modeling](ch09.html?lang=en#9.8)　Module text or presentation revised.
- [9.9 The heat flow paradox](ch09.html?lang=en#9.9)　Default fault heating is 33.27 mW/m² and the mean excess across a 2 km surface zone is 36.92 mW/m². Compare the surface excess with the 40 mW/m² surface background. At 35 mm/yr, 12 km depth and 2 km width the first integer stress above this threshold is 33 MPa.
- [9.10 Exercises](ch09.html?lang=en#9.10)　Module text or presentation revised.

## Chapter 10 · Earthquake prediction

- [10.1 The earthquake cycle](ch10.html?lang=en#10.1)　Module text or presentation revised.
- [10.2 Earthquake triggering](ch10.html?lang=en#10.2)　Project a symmetric stress tensor onto the receiver normal and slip directions. At the northern station, strikes of 0°, 45° and 90° give −0.0077, −0.0193 and +0.0077 MPa at the default source settings. The peak is 0.0208 MPa. This illustrative field and the Omori decay curve are independent.
- [10.3 Searching for precursors](ch10.html?lang=en#10.3)　The count axis now has ticks and the mean marker preserves fractional counts. The default Poisson mean is 3, the critical count is 7, the background tail probability is 0.0335 and the posterior probability is about 0.410.
- [10.4 Are earthquakes unpredictable?](ch10.html?lang=en#10.4)　Shared interface update only.
- [10.5 Exercises](ch10.html?lang=en#10.5)　Module text or presentation revised.

## Chapter 11 · Instruments, noise, and anisotropy

- [11.1 Instruments](ch11.html?lang=en#11.1)　Module text or presentation revised.
- [11.2 Earth noise](ch11.html?lang=en#11.2)　Module text or presentation revised.
- [11.3 Anisotropy](ch11.html?lang=en#11.3)　Shared interface update only.
- [11.4 Exercises](ch11.html?lang=en#11.4)　Module text or presentation revised.

## Appendix A · The PREM model

- [A.1 Radial profiles of PREM](chA.html?lang=en#A.1)　Module text or presentation revised.

## Appendix B · Math review

- [B.1 Vector calculus](chB.html?lang=en#B.1)　Module text or presentation revised.
- [B.2 Complex numbers](chB.html?lang=en#B.2)　Module text or presentation revised.

## Appendix C · The eikonal equation

- [C.1 Travel-time fields and the eikonal equation](chC.html?lang=en#C.1)　The English explanation now agrees with the plotted wavefronts. Over the same time interval the wave travels less far on the slow side, where equal-time contours are closer together.

## Appendix D · Fortran subroutines

- [D.1 LAYERXT, RTCOEF and GETAUX](chD.html?lang=en#D.1)　The reported X, T and τ are one-way quantities. A symmetric ray that turns and returns to the surface has twice each value.

## Appendix E · Time series and Fourier transforms

- [E.1 Convolution](chE.html?lang=en#E.1)　Shared interface update only.
- [E.2 Fourier transform](chE.html?lang=en#E.2)　Shared interface update only.
- [E.3 Hilbert transform](chE.html?lang=en#E.3)　The 601 samples are zero-padded to 2,048 and transformed with a discrete periodic Hilbert kernel. Across 13 frequencies, the maximum difference from an independent FFT calculation was below 1.1 × 10⁻¹⁵. The numerical result is compared with the narrowband approximation.
