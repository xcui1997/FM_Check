# Introduction to Seismology · Teaching plan

[Course](../course.html?lang=en) · [Interactive review](review.html?lang=en) · [简体中文](PLAN.zh-CN.md)

The course follows Peter M. Shearer’s second edition. Start with a preset, change one variable at a time and compare the diagram, plot and numerical readouts. Use CSV to save samples. Review each model’s assumptions before answering the concept check. Chapter 9 links to five extended labs. A.1, C.1 and D.1 are course labels for the PREM model, eikonal equation and Fortran appendices.


## [Chapter 1 · Introduction](ch01.html?lang=en)

### [1.1 A brief history of seismology](ch01.html?lang=en#1.1) · p. 2

What can a timeline and a map tell us about earthquakes?

| Experiment | What to try |
|---|---|
| Variables | Year limit (yr), Min magnitude, Depth cap (km), P speed (km/s) |
| Presets | Instrumental era, Large events ≤300 km |
| Figures | Timeline and synthetic epicenter map · Δt versus schematic source distance |
| Step 1 | Set year limit 1900, magnitude floor 5.5, depth cap 700 km; confirm only 1755 and 1889 light up in increasing order, not 1906. |
| Step 2 | Keep year limit 2000 and lower the depth cap from 700 to 70 km; record how kept-event count and shallow fraction change, confirming filtering depends only on thresholds. |
| Step 3 | With slider P speed α, compute 600/α seconds for a P wave to cross 600 km and compare with the panel value; agreement should be within rounding. |
| Concept check | A station records S−P = 40 s with α=6.4 km/s and β=3.5 km/s; estimate R (km, integer). |

### [1.2 Exercises](ch01.html?lang=en#1.2) · p. 15

How can two-way travel times reveal depth and layer thickness?

| Experiment | What to try |
|---|---|
| Variables | Two-way time (s), Reference velocity (km/s), Positive bias (ms) |
| Presets | True layers, no noise, Shallow check, Noisy low-velocity |
| Figures | Vertical reflection sounding and layered crossing · Depth vs. two-way time and inverted interface |
| Step 1 | Set zero bias and reference velocity v=3.0 km/s and drag t to 2.4 s; depth should read ≈3.6 km (h=vt/2). Move t to 6.5 s for ≈9.75 km, compare with true total 10 km to see that layered speed is not the average. |
| Step 2 | Set t = 6.5 s and v = 3.0 km/s. With zero picking bias, the estimate is 9.750 km for a true depth of 10 km, a model error of −0.250 km. Add a 30 ms picking bias. The estimate increases by 0.045 km, partially canceling the model error in this example. |
| Step 3 | Change reference velocity v: set 2.0 km/s and read the depth at t=6.5 s, confirming h scales with v; then set v=4.0 km/s. All results remain within control ranges. |
| Concept check | Three layers are 2, 3, 5 km thick with speeds 2, 3, 4 km/s. What is the true two-way time? Using the average speed 3 km/s, what depth would you get? |

## [Chapter 2 · Stress and strain](ch02.html?lang=en)

### [2.1 The stress tensor](ch02.html?lang=en#2.1) · p. 17

How do traction and principal axes follow from a stress tensor?

| Experiment | What to try |
|---|---|
| Variables | Normal τxx (MPa), Normal τyy (MPa), Shear τxy (MPa), Azimuth (°) |
| Presets | Adapted example, Pure shear, Biaxial equal compression |
| Figures | Traction on an inclined plane and principal axes · Azimuth sweep: normal, shear, and deviatoric stress |
| Step 1 | Set τxx = −30, τyy = −40, τxy = −20 MPa and read the two principal stresses ≈ −14.38 and −55.62 MPa; then step azimuth by 30° and confirm the traction magnitude never exceeds 55.62 MPa. |
| Step 2 | Compare azimuths 180° apart and check the traction vector reverses with equal magnitude; then rotate azimuth to find the principal direction where shear vanishes, and verify the normal stress equals one of the principal stresses. |
| Step 3 | Keep τxy = 20 MPa fixed and add 20 MPa to both τxx and τyy; observe that the mean stress p increases by about 13.33 MPa and the deviatoric diagonal components change from (σxx′, σyy′, σzz′) to (σxx′+6.67, σyy′+6.67, σzz′−13.33) MPa, while the principal stress difference remains unchanged—equal in-plane loading changes the 3D deviatoric stress but not the in-plane principal stress difference. |
| Step 4 | Set τxx = τyy = 0 and let τxy alone take 0, 20, 40 MPa; record principal stress differences of 0, 40, 80 MPa, confirming the in-plane principal difference equals 2\|τxy\| and the maximum shear equals \|τxy\|. |
| Concept check | For the 2D tensor τxx=−30, τyy=−40, τxy=−20 MPa, the in-plane principal stresses and maximum in-plane shear are closest to which set? |

Related topics　2.1.1 Example: Computing the traction vector · 2.1.2 Principal axes of stress · 2.1.3 Example: Computing the principal axes · 2.1.4 Deviatoric stress · 2.1.5 Values for stress

### [2.2 The strain tensor](ch02.html?lang=en#2.2) · p. 25

How do we calculate strain from a displacement field?

| Experiment | What to try |
|---|---|
| Variables | Amplitude (m), Wavenumber (rad/m), Frequency (Hz), Wave type |
| Presets | Teaching P wave, Shear S wave |
| Figures | Deformed grid and wavefront · Strain versus time at x=0 |
| Step 1 | Use the default settings (A=1e−4 m, k=0.0628 rad/m, f=1 Hz, P wave); read kA≈6.3e−6 equal to peak axial strain, and watch the grid stretch/compress along x. |
| Step 2 | Switch to the shear S preset (wave=1); confirm dilatation is 0, εxy=Ak/2≠0 (kA is peak engineering shear γ), and tensor shear strain peak is kA/2; rotation Ωz is nonzero: rotation is not strain. |
| Step 3 | At fixed A=1e−4 m raise k to 0.628 rad/m; kA grows tenfold to 6.3e−5 and the grid shears visibly; then lower A to return to the weaker linear small-strain regime. |
| Concept check | For ux=10⁻⁴ sin(2πx/100) m, what is the peak axial strain? |

Related topics　2.2.1 Values for strain · 2.2.2 Example: Computing strain for a seismic wave

### [2.3 The linear stress–strain relationship](ch02.html?lang=en#2.3) · p. 30

How does stress respond linearly to strain?

| Experiment | What to try |
|---|---|
| Variables | Lamé λ (GPa), Lamé μ (GPa), Normal strain exx (1e-3), Shear strain exy (1e-3) |
| Presets | Granite, Sandstone |
| Figures | Stress tensor component sketch · τxx and τyy versus exx lines |
| Step 1 | Set λ=30, μ=30 GPa, drag exx from 0.1e-3 to 1e-3 and verify τxx=(λ+2μ)exx equals 0.09 GPa=90 MPa at exx=1e-3, while K=λ+2μ/3=50 GPa stays constant. |
| Step 2 | Hold exy=1e-3 and λ=30 GPa, drag μ from 20 to 40 GPa: τxy=2μexy goes from 0.04 to 0.08 GPa and the τxx slope rises by 40 GPa, showing μ governs both shear and longitudinal stiffness. |
| Concept check | For granite preset with λ=30, μ=35 GPa, what is the bulk modulus K? |

Related topics　2.3.1 Units for elastic moduli

### [2.4 Exercises](ch02.html?lang=en#2.4) · p. 33

How can we estimate elastic moduli from strain and compute Coulomb stress?

| Experiment | What to try |
|---|---|
| Variables | Young modulus (GPa), Poisson’s ratio, Stress ratio σ3/σ1, Strain noise (%) |
| Presets | Stiff rock, Soft rock |
| Figures | Fault geometry and principal stress projection · Coulomb stress CFS versus friction μf |
| Step 1 | Set noise to 0, E=30 GPa, ν=0.25, R=0.4; read inverted E=30.00 GPa, ν=0.250 with errors 0.0%, and inverted principal stresses match the given values exactly. |
| Step 2 | Keep default parameters (μf=0.5, p=2 MPa); observe the straight CFS line in the right plot: its intercept is τ and slope is p−σn, a negative value; check the slope against p minus σn in the metrics. |
| Step 3 | Raise noise to 5% and lower R to 0.1, record inversion errors; then compare R=0.9 to see why resolution degrades near hydrostatic stress as principal strain differences shrink. |
| Concept check | With σn=20 MPa, τ=6 MPa, p=5 MPa, what is CFS for μf=0.6? |

## [Chapter 3 · The seismic wave equation](ch03.html?lang=en)

### [3.1 Introduction: The wave equation](ch03.html?lang=en#3.1) · p. 39

How do we test a 1-D traveling wave?

| Experiment | What to try |
|---|---|
| Variables | Grid spacing (m), Time step (s), Wave speed (m/s), Pulse width (m) |
| Presets | Stable C=0.5, Critical C=1, Unstable C=1.6 |
| Figures | Pulse splitting and propagation on a string · L² error vs step n |
| Step 1 | Set dx=10 m, dt=0.005 s, c=2000 m/s and w=60 m. At C=1 each step advances by one cell. Compare the numerical and exact pulses. The log plot floors errors below 10⁻¹⁴ at 10⁻¹⁴. |
| Step 2 | Set dt=0.0025 s so C=0.5. Compare the evolution of the error, then try dt=0.008 s to see how the error grows past the stability limit. |
| Concept check | In the explicit 1-D wave scheme, why must C=c·dt/dx be at most 1 for stability? |

### [3.2 The momentum equation](ch03.html?lang=en#3.2) · p. 40

How can finite differences test the 1-D momentum equation?

| Experiment | What to try |
|---|---|
| Variables | Density (kg/m³), Elastic modulus (GPa), Grid spacing (m), Time step (ms) |
| Presets | Fine grid, short step, Coarse grid, long step |
| Figures | Displacement at nodes of a 1-D rod · Convergence · CFL=0.8, end time 480 m/c |
| Step 1 | With ρ=2700 kg/m³, E=70 GPa, Δx=50 m, dt=8 ms, record CFL, wave speed and RMS residual; then switch to the fine-grid preset (ρ=2000 kg/m³, E=40 GPa, Δx=20 m, dt=2 ms), confirm the residual drops clearly, and check that c=√(E/ρ) changes with the material while grid refinement alone does not change c. |
| Step 2 | Fix Δx=50 m and raise dt from 8 ms to 40 ms; find the dt where CFL exceeds 1 (limit Δx/c) and check the instability warning for the first steps. |
| Concept check | At a point in a uniform rod the stress σ is spatially uniform, ρ=2700 kg/m³, σ=1 MPa; what is the acceleration? |

### [3.3 The seismic wave equation](ch03.html?lang=en#3.3) · p. 42

How can we separate P and S waves in a displacement field?

| Experiment | What to try |
|---|---|
| Variables | P potential (m²), S potential (m²), Wavelength (km), Angle θ (°) |
| Presets | Pure P, Pure S |
| Figures | P/S potentials and displacement vectors · Normalized displacement, divergence and curl over one wavelength |
| Step 1 | Set A=2, B=0, wavelength 3 km, θ=0°: divergence reaches full amplitude over one wavelength while curl stays zero, confirming P displacement is curl-free. |
| Step 2 | Set A=0, B=1 and drag θ from 0° to 90°: S displacement arrows stay perpendicular to propagation; curl of P and divergence of S stay zero. Profiles along propagation keep shape—orthogonality depends only on propagation direction. |
| Step 3 | Read metrics: P phase speed 3.00 km/s, S phase speed 1.70 km/s, ratio 1.76, independent of A, B, wavelength and θ. With A=B=0 both curves collapse to zero. |
| Concept check | If scalar potential becomes φ=A·cos(k·x−ω_P t), in a homogeneous medium what are curl of P displacement and divergence of S displacement? |

Related topics　3.3.1 Potentials

### [3.4 Plane waves](ch03.html?lang=en#3.4) · p. 46

How do wavenumber and angular frequency describe a plane wave?

| Experiment | What to try |
|---|---|
| Variables | Frequency (Hz), Wave speed (m/s), Initial phase δ (°), Propagation angle (°), Amplitude (m) |
| Presets | Standard surface, Oblique incidence |
| Figures | Plane-wave phase fronts and particle displacement · Crest position vs physical time |
| Step 1 | Set f=2 Hz, c=4000 m/s, θ=0°, A=1 m: read λ=c/f=2000 m, k=ω/c≈0.00314 rad/m, T=0.5 s; sweep to t=0.25 of the cycle (0.125 s) and check crest position is c·t=500 m along +x. |
| Step 2 | Control: set θ to 45° or 90° and confirm the fronts turn perpendicular to n̂ and crests travel along n̂, not the x-axis; vary δ to shift the fronts by −δ/k while keeping spacing λ. |
| Concept check | For a harmonic plane wave with f=1.5 Hz and c=3000 m/s, find wavelength and wavenumber; if δ increases by π/2, by how much do crests shift along n̂? |

Related topics　3.4.1 Example: Harmonic plane wave equation

### [3.5 Polarizations of P and S waves](ch03.html?lang=en#3.5) · p. 48

How do particles move in P and S waves?

| Experiment | What to try |
|---|---|
| Variables | Incidence angle θ (°), Polarization angle ψ (°), Frequency f (Hz) |
| Presets | θ=45° canonical SV, θ=30° ψ=30° mixed, θ=0° ψ=60° mostly SH |
| Figures | Ray direction with P, SV and SH polarization vectors · P and SV time-component curves |
| Step 1 | With θ=45° and ψ=0°, sweep f from 0.5 Hz to 5 Hz and compare the P and SV time components: P components share the same sign, SV components have opposite signs; the orbits remain orthogonal, with about 2f cycles visible. |
| Step 2 | Fix θ=30° and f=2 Hz, then sweep ψ from 0° to 90° and note the SV axis-to-ray angle and SH fraction: at ψ=0° the angle is about 90° with SH=0%; at ψ=90° the SV component vanishes and SH=100%. |
| Step 3 | Keep ψ=0° and sweep θ from 0° to 90°, reading the P u_x and SV u_y components: at θ=0° P is purely vertical and SV purely horizontal; at θ=90° they exchange roles. |
| Concept check | At θ=30° and ψ=30°, what percentage of total S amplitude is SH? |

### [3.6 Spherical waves](ch03.html?lang=en#3.6) · p. 50

Why does a spherical wave decay as 1/r?

| Experiment | What to try |
|---|---|
| Variables | Radius (km), Source amplitude (m²), Wave speed (m/s), Frequency (Hz) |
| Presets | Near-field pair, Far-field ×10 |
| Figures | Spherical wavefront and radial probe · Log–log far-field amplitude versus radius |
| Step 1 | Set A₀=1 m², α=6000 m/s and f=1 Hz. Follow radial displacement over retarded time τ from −2 to 2 s and check that it vanishes at τ=0. |
| Step 2 | Compare the 6 km and 60 km presets. The distant peak is 0.100 of the closer one. Doubling f from 1 to 2 Hz doubles the peak and narrows the normalized pulse. |
| Concept check | If the radius increases from 20 km to 200 km, what fraction of the far-field peak amplitude remains? |

### [3.7 Methods for computing synthetic seismograms](ch03.html?lang=en#3.7) · p. 51

How does grid spacing affect a synthetic seismogram?

| Experiment | What to try |
|---|---|
| Variables | Medium speed (km/s), Maximum frequency (Hz), Grid points per wavelength |
| Presets | Under-resolved, Well-resolved |
| Figures | Grid resolution and peak times · Ray and spectral seismograms |
| Step 1 | Set c=4 km/s, fmax=10 Hz, nλ=16, giving Δx=0.025 km. Read the peaks: ray and wavenumber should agree within 0.2%, then read the peak delay for the dispersion model. |
| Step 2 | Raise nλ from 4 through 32 and observe that the finite-difference phase/dispersion error generally decreases; note the nλ at which it first drops below 2%. |
| Concept check | For c=4 km/s, fmax=20 Hz and 6 points per wavelength, what is the grid spacing? |

### [3.8 The future of seismology?](ch03.html?lang=en#3.8) · p. 53

How does grid resolution limit the frequencies we can simulate?

| Experiment | What to try |
|---|---|
| Variables | Observed frequency (Hz), Grid step (m), Processor cores, Min velocity (m/s) |
| Presets | Coarse, dispersive, Meets rule, High freq load |
| Figures | 3-D wave grid and wavelength coverage · Memory and work at 10 points per wavelength |
| Step 1 | Set cmin=3000 m/s and dx=12 m. Raise f from 5 to 20 Hz. The left panel keeps dx fixed, so memory stays constant. The right plot assumes 10 points per wavelength. The allowed step falls from 60 to 15 m and memory rises by a factor of 64. |
| Step 2 | Keep f=10 Hz and cmin=3000 m/s. Reduce dx from 12 to 10 m. Check that the left panel changes from 25 to 30 points per wavelength, both above the 10-point rule. Memory rises from about 0.018 GB to 0.032 GB. |
| Step 3 | Raise P from 8 to 256 with other settings fixed: memory stays unchanged while relative runtime drops roughly inversely with cores. |
| Concept check | At 3000 m/s and 12 Hz, what is the maximum grid spacing for ten points per wavelength? If we halve the spacing and time step in 3-D, how do memory and computational work scale? |

### [3.9 Equations for 2-D isotropic finite differences](ch03.html?lang=en#3.9) · p. 56

What keeps a 2-D elastic finite-difference simulation stable?

| Experiment | What to try |
|---|---|
| Variables | P-wave speed (m/s), S-wave speed (m/s), Grid spacing (m), Time step (s) |
| Presets | Stable fine grid, Fast unstable |
| Figures | 2-D grid wavefield with free surface · Receiver analytical seismogram with P/S arrivals |
| Step 1 | Set α=6000, β=3500, dx=20, dt=0.001. Confirm C=0.300 is stable but λ_min=175 m gives 8.8 nodes <10, so the S wave is undersampled. |
| Step 2 | Keep the previous speeds and reduce dx to 10 m: nodes per λ_min double to 17.5 and the dispersion flag clears; then raise dt to 0.003 s to trigger the instability flag with C=1.800. |
| Step 3 | Fix α=8000, β=3000, dx=25 and increase dt until beyond 0.0022 s, verifying the threshold near C≈0.707 against dt_max=dx/(√2·α). |
| Concept check | For α=8000 m/s, β=3000 m/s, dx=25 m and f_max=20 Hz, what is the largest stable dt for equispaced second-order centered differences? |

### [3.10 Exercises](ch03.html?lang=en#3.10) · p. 61

How can we recover layer velocity and reflectivity from seismic data?

| Experiment | What to try |
|---|---|
| Variables | Grid spacing (m), Time step (ms), Wavelet frequency (Hz), Offset (m) |
| Presets | Standard model, Fine-grid example, Undersampled |
| Figures | Source–interface–receiver ray geometry and wavelet propagation · Analytic and modelled traveltime versus offset |
| Step 1 | With h=600 m, α₁=3000 m/s, α₂=4500 m/s, f₀=30 Hz, dx=4 m and dt=0.2 ms, read the traveltime and inverted α₁ at x=200 m; then step dx from 4 m to 3 m to 2 m, noting ppw and α₁ relative error to confirm the error falls as ppw increases and eventually drops below 1%. |
| Step 2 | With h=600 m and α₁=3000 m/s, keep dx=2 m, f₀=30 Hz and dt=0.2 ms; set the offset x to 0, 200 and 400 m, plot the three (x², t²) points as a line, and verify the slope ≈1/α₁² to recover α₁. |
| Step 3 | At dx=2 m and dt=0.2 ms, raise f₀ from 30 Hz to 60 Hz (ppw drops from 50 to 25, still ≥10) and to 80 Hz (ppw=18.75) with small errors; then increase dx to 6 m at f₀=70 Hz (ppw≈7.1<10) and watch both α₁ and R errors grow (dispersion broadening); restore dx/f₀ and confirm the errors fall — keeping dx constant while changing f₀ leaves CFL unchanged; increasing dx from 2 to 6 at fixed dt and α₁ lowers CFL from 0.45 to 0.15. |
| Concept check | For the same model, doubling the wavelet frequency from 30 Hz to 60 Hz at fixed dx=2 m most directly causes: |

## [Chapter 4 · Ray theory: Travel times](ch04.html?lang=en)

### [4.1 Snell’s law](ch04.html?lang=en#4.1) · p. 65

How does Snell’s law govern travel time across two layers?

| Experiment | What to try |
|---|---|
| Variables | Upper speed (km/s), Lower speed (km/s), Layer thickness (km), Horizontal distance (km) |
| Presets | Fast lower layer, Slow lower layer |
| Figures | Two-layer refraction geometry · Travel time versus bend offset |
| Step 1 | Set v₁=6 km/s, v₂=8 km/s, h=10 km, D=12 km. Read the bend offset x and both angles, verify sin i₁/6=sin i₂/8, and compare the result with the travel-time minimum in the plot. |
| Step 2 | Set v₁=8 km/s, v₂=4 km/s, h=10 km, D=10 km. Observe how the refraction angle becomes smaller than the incidence angle when the lower layer is slower, explain why the ray bends toward the normal, and check sin i₁/8=sin i₂/4. |
| Step 3 | Keep v₁=6 km/s and v₂=8 km/s fixed, drag D from 4 km to 18 km. Record how the bend offset x, incidence angle, and horizontal slowness p change, and judge whether p increases monotonically with D. |
| Concept check | With v₁=6 km/s and v₂=8 km/s, if the incidence angle is exactly the critical angle arcsin(6/8)≈48.6°, what is the refraction angle? |

### [4.2 Ray paths for laterally homogeneous models](ch04.html?lang=en#4.2) · p. 67

Where do rays turn in a depth-dependent velocity model?

| Experiment | What to try |
|---|---|
| Variables | Ray parameter (s/km), Layer thickness (km), Gradient b (s⁻¹), Layers N |
| Presets | Layers 2-3-4, Shallow p, Steep p |
| Figures | Three-layer refracted path and gradient circular arc · Offset X versus ray parameter p |
| Step 1 | First select b=0, set dz=1 km, speeds 2/3/4 km/s and p=0.10 s/km; check that X reads about 1.91 km and matches the point p=0.10 on the right X(p) curve. |
| Step 2 | Hold speeds at 2/3/4 km/s and p=0.12 s/km, sweep dz from 0.5 to 2 km and confirm both X and T scale by 4. |
| Step 3 | Set dz = 1 km, b = 0.5 s⁻¹ and p = 0.1 s/km, so the arc radius is 20 km. Compare the offset errors at N = 4 and 64. Why do the numbers change even if the curves look identical? |
| Concept check | Three 1 km layers with v=(2,3,4) km/s and p=0.1 s/km; two-way offset X is closest to? |

Related topics　4.2.1 Example: Computing X(p) and T(p) · 4.2.2 Ray tracing through velocity gradients

### [4.3 Travel time curves and delay times](ch04.html?lang=en#4.3) · p. 72

How can we compare reduced travel time with intercept time τ(p)?

| Experiment | What to try |
|---|---|
| Variables | Reduction velocity (km/s), Ray parameter (s/km), Lower-layer thickness (km) |
| Presets | Far offset near critical, Medium p near zero |
| Figures | Layered ray and τ(p) tangent sketch · Reduced travel time and τ(p) curves |
| Step 1 | Set the reduction velocity to 10.0 km/s and read the reduced slope of the near-critical far-offset reflection branch (p≈0.15); p − 1/v_red ≈ +0.05 should be positive. Then set 5.0 km/s, the slope becomes negative and the curve clearly descends, noting both readings. |
| Step 2 | Slowly raise p from 0.08 to 0.15 s/km, read the absolute tangent slope of τ(p), compare it with the horizontal distance X, and confirm the relative error stays within 2%; note the distance grows rapidly as p approaches 0.16 s/km. |
| Concept check | A phase arrives at X=200 km with T=36 s. With reduction velocity 8 km/s, what is T_red? |

Related topics　4.3.1 Reduced velocity · 4.3.2 The τ(p) function

### [4.4 Low-velocity zones](ch04.html?lang=en#4.4) · p. 76

Can reflections arrive in the shadow of turning rays?

| Experiment | What to try |
|---|---|
| Variables | Cap thickness (km), LVZ velocity drop (km/s), Zone top depth (km) |
| Presets | Thin cap, weak drop, Thick cap, strong drop |
| Figures | P-wave velocity profile and ray paths across the LVZ · Turning rays and LVZ base reflections |
| Step 1 | Set h = 15 km, Δv = 1.5 km/s and the LVZ top to 24 km. Measure the gap ΔX between turning branches. Find a postcritical reflection near 104 km within that gap. |
| Step 2 | Raise Δv from 0.5 to 2.0 km/s and observe the shorter offset in the LVZ as ΔX decreases or stays zero; then increase h from 5 to 40 km and verify that p_max = 1/v_cap(h) decreases as cap thickness grows. |
| Concept check | A cap velocity increases linearly with depth, with surface velocity v0 = 5 km/s, reaching v_cap(h) = 7 km/s at its base; below it the LVZ velocity is v_LVZ = 5.5 km/s. What condition must p satisfy for a surface ray to turn inside the cap? |

### [4.5 Summary of 1-D ray tracing equations](ch04.html?lang=en#4.5) · p. 77

How can we check that the ray integrals satisfy T = τ + pX?

| Experiment | What to try |
|---|---|
| Variables | Surface speed (km/s), Ray parameter (s/km), Layer thickness (km) |
| Presets | Base-truncated, True turning ray |
| Figures | Turning depth and linked integral variables · X, T, τ versus ray parameter p |
| Step 1 | Fix v0=6.0 km/s and H=30 km. At p=0.05 s/km, the formula zc=(1/p−6)/0.004 gives a turning depth of 3500 km, far beyond the layer, so the integral truncates at 30 km; raising p to 0.15 s/km still yields zc=166.67 km, still beyond the layer, so it remains base-truncated; only at p=0.165 s/km does zc≈15.15 km become smaller than the layer and the ray truly turns. The residual T−τ−pX should stay at the 1e-9 s level. |
| Step 2 | Keep v₀=6 km/s and H=30 km. Compare p=0.164 and 0.166 s/km. Both rays turn within the layer at depths of about 24.39 and 6.02 km, respectively. Read X, T and τ, then check T=τ+pX. |
| Concept check | Given p=0.12 s/km, X=140 km, τ=12.5 s, what should travel time T be? |

### [4.6 Spherical-Earth ray tracing](ch04.html?lang=en#4.6) · p. 80

How does the ray parameter control travel time in a spherical Earth?

| Experiment | What to try |
|---|---|
| Variables | Speed (km/s), Distance (deg) |
| Presets | Uniform 90°, Diametral ray 180°, Slow 45° |
| Figures | Uniform-sphere chord ray and radius geometry · Travel time T versus epicentral distance Δ |
| Step 1 | Set v=8 km/s and Δ=90°; read p=R cos45°/8≈563 s/rad and T=2R sin45°/8≈1126.2 s, matching the readout. |
| Step 2 | Hold v=8 km/s and lower Δ from 180° to 0°; watch p rise from 0 to R/v≈796.4 s/rad while T falls nonlinearly from 1592.8 s to 0 following sin(Δ/2). |
| Step 3 | Hold Δ=60° and try v=2, 5, 8 km/s; confirm p=R cos30°/v and T=2R sin30°/v. T scales as 1/v while the curve slope dT/dΔ=(R/v)cos30° also shrinks as 1/v. |
| Concept check | In a uniform sphere R=6371 km, v=8 km/s, what are p and T for Δ=180°? |

### [4.7 The Earth-flattening transformation](ch04.html?lang=en#4.7) · p. 82

How does flattening preserve travel time?

| Experiment | What to try |
|---|---|
| Variables | Surface radius (km), Source depth (km), Surface velocity (km/s), Velocity gradient (/s) |
| Presets | Shallow gradient, Uniform sphere, Small Earth |
| Figures | Spherical vs flattened geometry · Direct-wave travel time T(X) |
| Step 1 | Hold R=6371 km and z=80 km; sweep v0 from 4 to 9 km/s. Check that the spherical and flattened T(X) curves nearly overlap and note the maximum percent deviation. |
| Step 2 | Lower R to 2000 km while keeping other inputs fixed. The exact transform is independent of R, so the two T(X) curves should still nearly match, with deviation due only to quadrature. |
| Step 3 | Compare z=10 km and z=600 km: inspect the gap z_f−z. They are close when z/R is small; z_f exceeds z at large z/R, while travel times still agree. |
| Concept check | What directly keeps travel time invariant under the flattening transform? |

### [4.8 Three-dimensional ray tracing](ch04.html?lang=en#4.8) · p. 83

How does a layer with a different speed change a ray’s path and travel time?

| Experiment | What to try |
|---|---|
| Variables | Layer velocity anomaly (%), Layer thickness (km), Launch angle (°), Background speed (km/s) |
| Presets | Fast layer, Slow layer |
| Figures | Layered velocity, ray path and isochron dots · Travel-time shift vs. velocity anomaly |
| Step 1 | Hold thickness w = 60 km and launch angle θ = 20°, sweep dv from −10% to +10% (step 1%), recording the signs of deflection and travel-time shift, and check both vanish at dv = 0. |
| Step 2 | Hold dv = −8% and θ = 20°, raise width w from 20 km to 120 km; check the deflection stays constant while the travel-time shift grows linearly with thickness, and compare with the plotted travel-time curve. |
| Step 3 | Vary launch angle theta from −30° to +30°, confirm the dv = 0 path is straight, and observe the deflection flips sign with theta (symmetry), vanishing at normal incidence. |
| Concept check | With launch angle θ = 20° and background speed 6 km/s, if the anomalous layer is 10% slower, what is the sign of the deflection? |

### [4.9 Ray nomenclature](ch04.html?lang=en#4.9) · p. 86

How do phase names map onto ray paths?

| Experiment | What to try |
|---|---|
| Variables | Upper-crust thickness (km), Moho depth (km), Epicentral distance (km) |
| Presets | Typical, Shallow thin crust, Thick crust |
| Figures | Earth cross-section ray paths · Traveltime vs epicentral distance and phase branches |
| Step 1 | Set h=10 km, H=40 km, X=600 km, record the four times and confirm the arrival order is set by intercepts and layer velocity ratios, not a fixed Pg-first, PmP-last order. |
| Step 2 | Raise H from 30 to 50 km, watch the Pb–Pn time gap change, and compare PmP and Pg at short and long offsets at the same distance. |
| Step 3 | Each head wave has its own critical distance Xc=2Σhᵢp/√(vᵢ⁻²−p²): Pb uses the upper layer, Pn uses both upper and lower layers. When X drops below each critical distance, the corresponding branch disappears. |
| Concept check | According to phase naming rules, what physical path does PKKP represent? |

Related topics　4.9.1 Crustal phases · 4.9.2 Whole Earth phases · 4.9.3 PKJKP: The Holy Grail of body wave seismology

### [4.10 Global body-wave observations](ch04.html?lang=en#4.10) · p. 89

How are teleseismic body waves identified and separated in network records?

| Experiment | What to try |
|---|---|
| Variables | Magnitude, Epicentral distance (°), Centre frequency (Hz) |
| Presets | Near M6, Mid M7, Distant weak |
| Figures | Uniform-sphere chord path and three-component synthetic record · P, S travel times and delay vs epicentral distance |
| Step 1 | Set epicentral distance to 60°, magnitude M = 6, centre frequency 0.05 Hz, read the P–S delay from the plot; it should be about 437 s (L = 6371 km, Δt = L·(1/6−1/10.2)). |
| Step 2 | Hold Δ = 60° and sweep M from 5 to 8 in steps; watch the three-component amplitude and P SNR grow about 10× per magnitude unit, with P becoming easier to identify once SNR passes 3. |
| Step 3 | Move Δ from 30° to 90°, watch chord length L = 2R·sin(Δ/2) grow from 3299 km to 9010 km, delay from about 226 s to 618 s, and amplitude decrease as 1/L. |
| Step 4 | After rotation to R/T/Z, P-window energy should sit mainly on Z and R, S-window energy mainly on T and R, and the transverse T should be small in the P window. |
| Concept check | Using the chord-path model, at Δ=45° what are the chord length L and P–S delay Δt_PS approximately? |

### [4.11 Exercises](ch04.html?lang=en#4.11) · p. 98

How can we estimate layer thicknesses from three travel-time branches?

| Experiment | What to try |
|---|---|
| Variables | Layer 1 thickness (km), Layer 2 thickness (km), Source depth (km), Max distance (km) |
| Presets | Shallow thick, Deep thin |
| Figures | Pg, Pb and Pn ray paths in three layers · Travel-time T(X) with critical distances |
| Step 1 | At default settings read the Pg far slope; its reciprocal is near 5.0 km/s. Then the Pb slope reciprocal is near 6.5 km/s. Use the Pb intercept τb to invert h₁, which should be close to 10 km. |
| Step 2 | Raise source depth from 0 to 8 km and record the decrease of the Pb intercept and critical distance; then use the Pn intercept with h₁ to invert h₂ and compare with the true 15 km. |
| Concept check | As source depth rises from 0 to 8 km (still within layer 1), how do Pb intercept τb and critical distance Xc change? |

## [Chapter 5 · Inversion of travel time data](ch05.html?lang=en)

### [5.1 One-dimensional velocity inversion](ch05.html?lang=en#5.1) · p. 103

What does the head-wave travel-time curve tell us about the deeper layer?

| Experiment | What to try |
|---|---|
| Variables | Surface speed (km/s), Deeper speed (km/s), Layer thickness (km), Probe offset (km), Near field (0 full, 1 zoom) |
| Presets | Thin slow layer, Thick fast layer |
| Figures | Ray paths at crossover · Direct and head-wave travel-time curves |
| Step 1 | Keep h1=1.2 km and v0=2.0 km/s; sweep v1 from 3.0 to 7.0 km/s and read how the head-wave slope and crossover distance change. |
| Step 2 | Set near-field zoom to 1 and v1=5.0 km/s. Increase h1 from 0.5 to 2.0 km and confirm the slope stays the same while intercept and crossover distance grow. |
| Step 3 | Return to full range (0) and move the offset slider to 120 km; the probe reading must match T_head=X/v1+2h1√(1/v0²−1/v1²). |
| Concept check | A head-wave slope is 0.20 s/km with intercept 0.30 s. Given v0=2.0 km/s, what are the deeper speed and layer thickness? |

### [5.2 Straight-line fitting](ch05.html?lang=en#5.2) · p. 106

How can first arrivals constrain layer velocities and thickness?

| Experiment | What to try |
|---|---|
| Variables | Layer-1 velocity (km/s), Layer-2 velocity (km/s), Layer-1 thickness (km), Travel-time noise (ms) |
| Presets | Clean data, High noise |
| Figures | Two-layer head-wave ray path and critical angle · First-arrival T(X) with piecewise linear fits |
| Step 1 | Set v₁=2.0 km/s, h=0.8 km, v₂=5.0 km/s, noise 20 ms; check whether fitted velocity errors stay within 5% and read the crossover offset near 2.44 km. |
| Step 2 | Raise noise to 60 ms then cut h to 0.4 km; compare the two fitted slopes and thickness errors and explain why intercept inversion is more sensitive for thin layers. |
| Concept check | In a two-layer model the fitted second-segment intercept is b₂=0.30 s with v₁=2.0 km/s and v₂=5.0 km/s; how thick is the overburden? |

Related topics　5.2.1 Example: Solving for a layer-cake model · 5.2.2 Other ways to fit the T(X) curve

### [5.3 τ(p) Inversion](ch05.html?lang=en#5.3) · p. 110

How can we recover layer thicknesses from τ(p) at known velocities?

| Experiment | What to try |
|---|---|
| Variables | Ray parameter p (s/km), Diff. step ε (s/km), τ samples |
| Presets | Top of layer 3, Near-critical |
| Figures | Layer slowness and ray parameter · τ(p) intercept curve and numerical derivative |
| Step 1 | With v₁=3.0, v₂=4.5, v₃=6.0 km/s and thickness 6, 9, 15 km, drag p from 0.05 to 0.30 s/km. At p=0.05 all three layers count and τ≈12.62 s; the analytic layered value is 12.622 s, with only display rounding. |
| Step 2 | At p=0.20 s/km (below u₂=0.222 but above u₃=0.167) the ray reaches the third-layer top at 15 km and the third τ term is excluded; at p=0.28 s/km, p lies between u₂=0.222 and u₁=0.333, reflection occurs at the 6 km interface and penetration depth is only 6 km. |
| Step 3 | Set τ samples to 64 and ε=0.002, increase p from 0.20 to 0.22, then compare the crossing warning at ε=0.004. The numerical x=−Δτ/Δp grows rapidly; thickness inversion from near-critical samples is unstable, so avoid using only those. |
| Concept check | For the 3-layer model v₁=3.0, v₂=4.5, v₃=6.0 km/s (thickness 6, 9, 15 km), which set of three p samples forms a triangular system solvable layer-by-layer for h₁,h₂,h₃? |

Related topics　5.3.1 Example: The layer-cake model revisited · 5.3.2 Obtaining τ(p) constraints

### [5.4 Linear programming and regularization methods](ch05.html?lang=en#5.4) · p. 115

How does uncertainty in travel times limit our estimates of velocity?

| Experiment | What to try |
|---|---|
| Variables | Travel-time error (s), Regularization, Smoothing weight |
| Presets | Tight bounds, Loose bounds |
| Figures | Two-layer slowness feasible region and envelope · Velocity bounds and regularized solution |
| Step 1 | Set ε=0.02 s, λ=0.3, smoothing 0.5; read upper/lower velocity bounds and feasible widths, and verify the true values lie inside. |
| Step 2 | Change λ from 0.01 to 1: residual rises and model norm falls; change smoothing 0→1 to compare damping with first-difference smoothing. |
| Step 3 | Raise ε from 0.02 to 0.06 s, record the width change in both layers, and explain how the prior box and unequal paths limit changes in width. The bounds here are dominated by the prior. |
| Concept check | If travel-time error ε increases from 0.02 to 0.04 s with regularization fixed, how does the feasible region area change? |

### [5.5 Summary: One-dimensional velocity inversion](ch05.html?lang=en#5.5) · p. 117

Why is travel-time inversion non-unique?

| Experiment | What to try |
|---|---|
| Variables | Slowness contrast δs (s/km), Travel-time noise (ms), Damping λ (km²) |
| Presets | Interface receiver, High noise, Strong damping |
| Figures | Two-layer model and interface-receiver rays · Equivalent-solution family and posterior range in s₁–s₂ plane |
| Step 1 | Set δs = 0.10 s/km, noise = 1 ms and damping = 0.05 km². Check the singular value ratio near 0.382. The interface receiver reduces the posterior uncertainty of s₁ compared with bottom-only data. |
| Step 2 | Raise noise from 1 ms to 8 ms and observe both layers' velocity posterior ranges grow as σ/h; then increase damping λ to 0.45 and watch the ranges shrink while the solution shifts toward the prior. |
| Step 3 | Keep damping at 0.05 and vary δs from 0 to 0.25 s/km; observe the true model moving along a fixed line of constant s₁ + s₂, verifying that total-time data constrain only the slowness sum. |
| Concept check | In a two-layer equal-thickness model with only a bottom receiver, what does invariant T = h(s₁+s₂) imply? |

### [5.6 Three-dimensional velocity inversion](ch05.html?lang=en#5.6) · p. 117

How do travel-time residuals reveal variations in slowness?

| Experiment | What to try |
|---|---|
| Variables | Blocks down, Damping, Noise (ms) |
| Presets | Low damping and noise, Strong damping and noise |
| Figures | Ray coverage across blocks · Checkerboard true vs recovered slowness perturbation |
| Step 1 | Set blocks down nz=3, damping 0.5, noise 0.5 ms and read the coverage map plus the checkerboard true and recovered amplitudes; check that well-crossed blocks keep the right sign and near-true amplitude. |
| Step 2 | Raise damping to 4.0: recovered amplitudes should flatten and error grows; then lower damping to 0.1 and raise noise to 80 ms to inspect noise-induced bias. |
| Concept check | What correction does damped least squares give a block that no ray crosses? |

Related topics　5.6.1 Setting up the tomography problem · 5.6.2 Solving the tomography problem · 5.6.3 Tomography complications · 5.6.4 Finite frequency tomography

### [5.7 Earthquake location](ch05.html?lang=en#5.7) · p. 127

How does station coverage affect earthquake location uncertainty?

| Experiment | What to try |
|---|---|
| Variables | Azimuth coverage (°), Pick error (ms), P velocity (km/s), Iterations |
| Presets | Wide azimuth, Narrow arc |
| Figures | Map: stations, iteration path and confidence ellipse · Residual sum of squares vs iteration |
| Step 1 | Hold σ=20 ms and v=6 km/s, drag azimuth coverage from 90° to 360° and record the major/minor axis ratio of the error ellipse. |
| Step 2 | Compare the axis ratio and location error between 360° and 90° coverage; use the same 12 stations to isolate the effect of coverage. |
| Step 3 | Increase iterations from 3 to 8 and watch the residual sum of squares converge and the trajectory approach the true source. |
| Concept check | Stations lie only in a 90° fan east of the source. Roughly which direction is the ellipse major axis, and why? |

Related topics　5.7.1 Iterative location methods · 5.7.2 Relative event location methods

### [5.8 Exercises](ch05.html?lang=en#5.8) · p. 135

Can first arrivals reveal the thickness and speed of a crustal layer?

| Experiment | What to try |
|---|---|
| Variables | Fast-layer thickness (km), Fast-layer speed (km/s), Noise σ (ms) |
| Presets | Clean standard, 10 ms noise |
| Figures | Array travel-time curve and model section · First-arrival times and observations |
| Step 1 | Run defaults (h₂=20 km, v₂=5.5 km/s, σ=0): three branches appear—direct, layer-2 refraction, basement refraction—with the basement segment having the flattest slope; RMS should stay below 1 ms and h₂ error below 0.5 km. |
| Step 2 | Raise noise to σ=10 ms: RMS rises to roughly 9.4 ms, though picks nearly overlap the curves on the full time scale; inverted h₂ error grows, showing noise directly destabilizes intercept-difference estimation. |
| Step 3 | Keep σ=10 ms and raise v₂ to 6.0 km/s (close to v₃): the layer-2 slope approaches the basement slope, compare h₂ and its error. Sensitivity to intercept error grows, although a single noise realization may mask this trend. |
| Concept check | If the basement slope gives v₃=6.2 km/s, the layer-2 slope gives v₂=5.5 km/s, and the basement intercept b₃=12.142 s, find the fast-layer thickness h₂. (Given v₁=2.5 km/s, h₁=12 km) |

## [Chapter 6 · Ray theory: Amplitude and phase](ch06.html?lang=en)

### [6.1 Energy in seismic waves](ch06.html?lang=en#6.1) · p. 139

How is energy divided between kinetic and elastic energy in a plane P wave?

| Experiment | What to try |
|---|---|
| Variables | Frequency (Hz), Density (kg/m³), Wave speed (km/s), Phase (°) |
| Presets | Bedrock survey, Soft soil low-f |
| Figures | Sinusoidal wave profile and energy density · Mean energy flux density vs frequency |
| Step 1 | With A=1×10⁻⁶ m, ρ=2600 kg/m³, v=6 km/s, f=5 Hz: record mean total energy density and mean flux density, confirm their ratio equals wave speed v. |
| Step 2 | Pause at the initial frame with phase 0°, density 2600 kg/m³, speed 6 km/s, change frequency from 1 Hz to 10 Hz: mean flux grows ~100×, same as kinetic peak. |
| Step 3 | Fix f=5 Hz and sweep phase 0° to 180°: kinetic and potential curves stay identical, total density varies as cos², and the periodic average remains ½ρ(ωA)². |
| Concept check | For A=1×10⁻⁶ m, f=5 Hz, ρ=2600 kg/m³, v=6000 m/s plane P-wave, what is the mean flux density? |

### [6.2 Geometrical spreading in 1-D velocity models](ch06.html?lang=en#6.2) · p. 142

How does geometrical spreading change amplitude in a 1-D velocity model?

| Experiment | What to try |
|---|---|
| Variables | Slant range (km), Reference range (km), Dimension |
| Presets | 3-D uniform, 2-D uniform, Near-field 3-D |
| Figures | Ray-tube cross-section growing with slant range · Log-log decay of relative amplitude with slant range |
| Step 1 | Pick the 3-D uniform model, keep r₀=10 km, scan r from 10 to 120 km, and check whether the log-log slope stays near −1.00 with amplitude decaying as 1/r. |
| Step 2 | Switch to the 2-D uniform model and scan the same r; the slope changes from −1 to −0.5, so the amplitude decays more slowly, showing the difference between cylindrical and spherical energy spreading. |
| Step 3 | Record A/A₀ at r=20, 40, 80 km and verify that doubling the range scales amplitude to 1/2 (3-D) and 1/√2 (2-D). |
| Concept check | In a 3-D uniform medium the slant range increases from 20 km to 80 km; ignoring loss and free surface, what is A(20)/A(80)? |

### [6.3 Reflection and transmission coefficients](ch06.html?lang=en#6.3) · p. 144

How much SH-wave energy is reflected or transmitted at an interface?

| Experiment | What to try |
|---|---|
| Variables | Top speed (km/s), Bottom speed (km/s), Density ratio, Incidence angle (°) |
| Presets | Fast lower layer, Slow lower layer, Normal incidence |
| Figures | SH reflection and transmission ray field · SH coefficients versus incidence angle |
| Step 1 | Set β₁=3.5 km/s, β₂=5.0 km/s, density ratio 1.1, and drag the angle from 0° to 60°. Read the critical angle near 44.4°, confirm E_R+E_T=1 before it, then \|R\|=1 and E_R=1, E_T=0 after it, with zero transmitted energy but an interface evanescent wave. |
| Step 2 | Switch to the soft-underneath case β₁=5.0, β₂=3.5 km/s and scan the full range: no critical angle exists; at normal incidence R=(ρ₁β₁−ρ₂β₂)/(ρ₁β₁+ρ₂β₂) is positive, and as angle grows R crosses zero, turns negative and tends to −1 at 89° (Z₁→0 while Z₂>0), so \|R\| is non-monotonic. At normal incidence verify that \|E_R+E_T−1\| is below 1e-6. |
| Step 3 | Fix incidence at 30°, β₁=2.8 km/s and density ratio 1.0, vary β₂ from 1.5 to 8 km/s, and find where R crosses zero, i.e. when ρ₁β₁cosθ₁=ρ₂β₂cosθ₂; cross-check normal incidence against R=(ρ₁β₁−ρ₂β₂)/(ρ₁β₁+ρ₂β₂). |
| Concept check | Layers β₁=2.7 km/s, β₂=4.0 km/s, ρ₂/ρ₁=1.2. An SH wave hits the interface at normal incidence. What is the sign and rough value of the reflected displacement coefficient? |

Related topics　6.3.1 SH-wave reflection and transmission coefficients · 6.3.2 Example: Computing SH coefficients · 6.3.3 Vertical incidence coefficients · 6.3.4 Energy-normalized coefficients · 6.3.5 Dependence on ray angle

### [6.4 Turning points and Hilbert transforms](ch06.html?lang=en#6.4) · p. 156

How does a turning point shift pulse phase?

| Experiment | What to try |
|---|---|
| Variables | Surface speed (km/s), Speed gradient (/s), Incidence angle (°), Pulse frequency (Hz) |
| Presets | Deep turn, Shallow turn |
| Figures | Turning ray path and phase rotation · Real, Hilbert and envelope |
| Step 1 | Fix v₀ = 3 km/s and a = 0.4 /s, sweep i₀ from 15° to 80° and record z_t, checking z_t=(v₀/a)(1/sin i₀ − 1). At 45° it is about 3.11 km; at 80° about 0.12 km. |
| Step 2 | Fix i₀ = 45°, vary v₀ from 2 km/s to 5 km/s and a from 0.1 /s to 0.8 /s. Observe that turning depth is proportional to v₀/a, separately from the angle dependence. |
| Concept check | Extend the multi-tone example by applying the Hilbert transform to a Gaussian-envelope cosine pulse. If the center frequency doubles and the bandwidth scales proportionally, what happens to the instantaneous phase difference and envelope peak time in the narrowband approximation? For a broadband signal, is the shift a fixed per-frequency phase or a fixed delay of the whole pulse? |

### [6.5 Matrix methods for modeling plane waves](ch06.html?lang=en#6.5) · p. 159

How do layer thickness and frequency set resonance?

| Experiment | What to try |
|---|---|
| Variables | Thickness h (m), Shear velocity β (m/s), Horizontal slowness p (ms/m), Frequency f (Hz) |
| Presets | Thin high-frequency resonance, Thick low-frequency resonance |
| Figures | SH reflection and standing wave in a single layer · Surface displacement amplification vs frequency |
| Step 1 | Set h=60 m, β=300 m/s, p=0, sweep to the first peak and compare with f₀=300/(4×60)=1.25 Hz; it should fall in 1.2–1.3 Hz. |
| Step 2 | Keep h=60 m, β=300 m/s, raise p from 0 to 1.5 ms/m: all peaks shift higher; once p≥1/β (about 3.33 ms/m here, beyond the slider range) there is no vertical propagation. |
| Concept check | At what frequency does an 80 m layer with β = 320 m/s first resonate under vertically incident SH waves? |

### [6.6 Attenuation](ch06.html?lang=en#6.6) · p. 163

Why do pulses attenuate and broaden along a ray?

| Experiment | What to try |
|---|---|
| Variables | Path length (km), Reference speed (km/s), Quality factor, Centre frequency (Hz) |
| Presets | Book example, Long path Q=50, Low loss Q=150, Strong loss short range Q=20 |
| Figures | Pulse broadening and spectral ratio schematic · Amplitude ratio exp(−π f t*) |
| Step 1 | Set L=400 km, v=6 km/s, Q=50, read t*=1.33 s, and check that the ratio at f₀ equals exp(−π f₀ t*). |
| Step 2 | Lower Q from 500 to 20, watch the spectral curve steepen and the ratio at f₀ fall; verify the energy ratio as the square of the amplitude ratio. |
| Step 3 | Vary the centre frequency f₀ (0.5–20 Hz) and path length L (50–800 km); larger t* gives a smaller ratio at f₀ and a visibly broader envelope. |
| Concept check | What is the amplitude ratio for Q = 100, L = 600 km, v = 6 km/s and f = 2 Hz? |

Related topics　6.6.1 Example: Computing intrinsic attenuation · 6.6.2 t∗ and velocity dispersion · 6.6.3 The absorption band model · 6.6.4 The standard linear solid · 6.6.5 Earth’s attenuation · 6.6.6 Observing Q · 6.6.7 Non-linear attenuation · 6.6.8 Seismic attenuation and global politics

### [6.7 Exercises](ch06.html?lang=en#6.7) · p. 177

How do impedance contrast and Q affect SH reflection and attenuation?

| Experiment | What to try |
|---|---|
| Variables | Top speed (km/s), Bottom speed (km/s), Top density (g/cm³), Q factor |
| Presets | Weak contrast, Strong attenuation, Near-zero R₀ |
| Figures | SH reflection at interface and attenuated pulse · Angular reflection coefficient |
| Step 1 | Set top speed to 2.6, bottom to 5.2, top density to 2.0, Q=30; read normal R₀=−0.459 (\|R₀\|≈0.459) and critical angle 30.0°. Raise top speed to 4.5 while holding density at 2.0: R₀=−0.219, so \|R₀\| drops to 0.219 but not zero. Only by also raising top density to 3.0 and top speed to 4.68 do you reach R₀=0. |
| Step 2 | Keep the interface fixed, read the vertical-incidence 10 Hz amplitude ratio and invert Q = −π·10·0.40/ln(A/A₀) (dimensionless). For Q=100 the ratio should be ≈0.882; if a measured amplitude ratio is 0.70, then Q ≈ 35.2. This uses only the vertical path T₀=0.40 s; oblique paths are longer and not used in this spectrum. |
| Step 3 | Fix top density at 2.4 and bottom density at 2.7. Starting from v₁=3.0, v₂=4.5, vary both speeds step by step: locate the velocity combination that minimizes \|R₀\| as R₀ crosses between positive and negative, and compare with the impedance-match condition ρ₁v₁=ρ₂v₂. This shows that reflection amplitude is controlled by impedance matching, not by speed contrast alone. |
| Concept check | With vertical path T₀=0.40 s and a measured 10 Hz amplitude ratio of 0.50, what Q does the amplitude decay imply? |

## [Chapter 7 · Reflection seismology](ch07.html?lang=en)

### [7.1 Zero-offset sections](ch07.html?lang=en#7.1) · p. 182

When does a flat interface return its echo?

| Experiment | What to try |
|---|---|
| Variables | Thickness (km), Velocity (km/s), Reflection coeff. |
| Presets | Thin fast layer, Thick slow layer |
| Figures | Zero-offset section: round trip and single-trace spike · Single-trace spike (time vs relative amplitude) |
| Step 1 | Set h=0.5 km and v=3 km/s; confirm on the plot that the spike sits at t0=0.333 s within 1%. |
| Step 2 | Double h to 1.0 km: does t0 double to 0.667 s? Then raise v from 3 to 6 km/s: does it halve back to 0.333 s? |
| Step 3 | Hold h=0.5 km and v=3 km/s, sweep R from 0 to +0.2 to −0.2: t0 stays put while the spike goes from flat to positive peak to negative peak, confirming polarity flips with impedance contrast. |
| Concept check | If t0=0.5 s and v=4 km/s, what is h in km? |

### [7.2 Common midpoint stacking](ch07.html?lang=en#7.2) · p. 184

How do we choose NMO velocity to maximize stack amplitude?

| Experiment | What to try |
|---|---|
| Variables | Offset (km), Velocity (km/s), Thickness (km), Trial velocity (km/s) |
| Presets | Benchmark, Slow layer, Trial miss |
| Figures | Common midpoint gather and NMO-corrected event · Stack amplitude versus trial velocity |
| Step 1 | Set v = 2.5 km/s, h = 0.5 km; watch Δt grow as x goes from 0 to 2 km, reaching about 0.494 s at x = 2 km. |
| Step 2 | Set the trial velocity to 1.5 km/s and 4 km/s, compare event curvature and stack amplitude, and confirm the peak sits near v ≈ 2.5 km/s within 2%. |
| Concept check | For one layer with v=2.5 km/s, h=0.5 km, at offset x=2 km, the NMO shift Δt is about? |

### [7.3 Sources and deconvolution](ch07.html?lang=en#7.3) · p. 188

How does a finite source wavelet limit reflector resolution?

| Experiment | What to try |
|---|---|
| Variables | Wavelet frequency (Hz), Damping, Reflector spacing (ms), SNR (dB) |
| Presets | Closely spaced, High resolution, Low-res noisy |
| Figures | Convolution and deconvolution waveforms · Raw vs deconvolved sections and resolution |
| Step 1 | Set f = 30 Hz, d = 25 ms, α = 0.1 and SNR = 30 dB. Compare the dip between peaks on the raw and deconvolved traces. |
| Step 2 | Reduce d to 10 ms. Compare the raw amplitudes at 100, 105 and 110 ms. Why can the raw trace still show one peak when d exceeds the FWHM of one wavelet? |
| Step 3 | Restore d = 25 ms and f = 30 Hz. Lower SNR from 30 to 5 dB, then increase α slightly. Compare the band-limited error and separation index to assess the trade-off between noise suppression and resolution. |
| Concept check | If the reflection spacing slightly exceeds the FWHM of a single Ricker wavelet, how can you tell whether a trace shows two peaks? |

### [7.4 Migration](ch07.html?lang=en#7.4) · p. 191

How does migration focus a diffraction hyperbola back to its source?

| Experiment | What to try |
|---|---|
| Variables | Diffractor depth (km), True velocity (km/s), Migration velocity (km/s), Aperture (km) |
| Presets | Correct focus, High-velocity defocus, Deep wide aperture |
| Figures | Migration velocity stack focusing · Zero-offset diffraction and migration paths |
| Step 1 | Set z=0.8 km, v=2 km/s and vm=2 km/s; check apex t0=0.8 s. At aperture 3 km the wing arrival is about 3.10 s, showing clear stretch. |
| Step 2 | Fix z=1.0 km, v=2 km/s, raise vm from 1.5 to 4 km/s: the stack peak is maximized at the correct vm=2; wrong velocities reduce the peak and broaden the focus, verifying the role of velocity in migration. |
| Step 3 | Compare aperture a=0.5 and 3 km with vm=v: phases align at every trace, so focus quality stays 1.000 and aperture does not change the peak; aperture mainly changes lateral resolution and side lobes—small aperture leaves diffraction tails and widens the image. |
| Concept check | A point diffractor at z=0.8 km has v=2 km/s, vm=2 km/s and aperture a=3 km. What is the approximate two-way time at the maximum offset? |

Related topics　7.4.1 Huygens’ principle · 7.4.2 Diffraction hyperbolas · 7.4.3 Migration methods

### [7.5 Velocity analysis](ch07.html?lang=en#7.5) · p. 197

How does a static shift move the velocity-spectrum peak?

| Experiment | What to try |
|---|---|
| Variables | Scan velocity (km/s), Static delay (ms), Trace count, Noise level |
| Presets | No statics, 40 ms statics |
| Figures | Event alignment and semblance scan · Semblance versus scan velocity |
| Step 1 | With no delay or noise, verify both scans reach 1 at 2.50 km/s. |
| Step 2 | Add 40 ms to every trace. Compare both peak velocities, then increase noise to examine peak heights. |
| Concept check | With no noise and a common 40 ms delay, how does the peak change if the raw scan uses observed intercept t₀+δ? |

Related topics　7.5.1 Statics corrections

### [7.6 Receiver functions](ch07.html?lang=en#7.6) · p. 199

How does the Ps arrival time constrain crustal thickness and Vp/Vs?

| Experiment | What to try |
|---|---|
| Variables | Crustal thickness (km), Vp/Vs ratio, Ray slowness (s/km), Conversion amplitude, Pick error σ (ms) |
| Presets | Typical continent, Thick crust, high ratio, Thin crust, low ratio |
| Figures | Moho conversion and upgoing ray · Radial receiver function and multiples |
| Step 1 | Keep κ=1.75, p=0.06 s/km and raise H from 35 to 55 km; record the Ps peak moving from about 4.35 s to 6.83 s, confirming t_Ps scales with H. |
| Step 2 | Fix H=35 km and compare p=0.04 vs 0.08 s/km; verify the Ps delay increases from about 4.25 s to 4.51 s as slowness rises, showing a single t_Ps cannot separate H from κ. |
| Step 3 | Read the inverted H and κ from the panel, compare with the slider settings, and check consistency with no noise. Raise pick error to 100 ms and examine the linearized standard deviations of H and κ. |
| Concept check | If the true crust is thicker and Vp/Vs is smaller, what might a single-slowness Ps delay mimic? |

### [7.7 Kirchhoff theory](ch07.html?lang=en#7.7) · p. 202

How does Kirchhoff stacking focus diffraction into an image?

| Experiment | What to try |
|---|---|
| Variables | Aperture (km), Velocity (km/s), Time step (ms), Weight |
| Presets | Narrow aperture, Wide cosine, Fast fine dt, Slow coarse dt |
| Figures | Diffractor gather and migrated focus · Fixed-shot diffraction times |
| Step 1 | Fix v=2.5 km/s, z=1.2 km (apex 0.96 s); raise aperture 0.5→3 km, watch the migrated spot sharpen and the focus ratio rise while checking the hyperbola wings. |
| Step 2 | Switch to cosine weights (ap=3 km), then tighten dt from 4 ms to 1 ms, comparing sidelobes and sampling phase error. |
| Step 3 | Sweep v from 1.5 to 4 km/s: confirm apex time drops 1.6 s→0.6 s as 1/v while the spot stays laterally fixed. |
| Concept check | A diffractor at 1.5 km depth, V=3.0 km/s, fixed shot at origin. If aperture grows from 1 to 3 km, what most likely changes in migration? |

Related topics　7.7.1 Kirchhoff applications · 7.7.2 How to write a Kirchhoff program · 7.7.3 Kirchhoff migration

### [7.8 Exercises](ch07.html?lang=en#7.8) · p. 211

How can we estimate layer velocity and depth from a reflection hyperbola?

| Experiment | What to try |
|---|---|
| Variables | Depth (km), Layer velocity (km/s), Offset (km), Static shift (ms) |
| Presets | No static, Moderate static, Standard model |
| Figures | CMP gather with two-point fit · Offset traveltime and inverted velocity comparison |
| Step 1 | Set h=0.6 km, v=2.5 km/s, max offset xmax=2.0 km, static δt=0 ms: read the observed traveltimes at x=0 and x=xmax, use the slope 1/v² of t² versus x² to recover v, then compute z=v·t0/2. With δt=0 the fit returns the true values. |
| Step 2 | Keep the same model and slide the static to δt=40 ms: fit the same two points without removing δt and watch the inverted v and z deviate from truth; then subtract δt before fitting and the result recovers. Compare the two fits. |
| Step 3 | Change v=2.0 km/s, h=0.8 km, and δt=30 ms, repeating the comparison. Confirm that after static removal the inverted v no longer depends on δt. |
| Concept check | A flat reflector gives two-way times 0.40 s at x=0 and 0.50 s at x=2 km; find velocity and depth (two decimals). |

## [Chapter 8 · Surface waves and normal modes](ch08.html?lang=en)

### [8.1 Love waves](ch08.html?lang=en#8.1) · p. 215

How does a single low-speed layer control Love-wave dispersion?

| Experiment | What to try |
|---|---|
| Variables | Thickness (km), Layer S speed (km/s), Half-space S speed (km/s), Frequency (Hz) |
| Presets | Thin sediment, Thick low-speed |
| Figures | SH standing wave in layer and decay in half-space · Phase speed vs frequency branches (max first 5) |
| Step 1 | Set h=40 km, β1=3.0 km/s, β2=4.5 km/s and sweep f from 0.01 to 0.5 Hz: the fundamental always exists and c falls monotonically from near 4.5 to near 3 km/s; record c and the number of branches at f=0.05 Hz (only the fundamental should appear; the first higher mode cuts off near 0.0503 Hz, just above 0.05). |
| Step 2 | Double h to 80 km: all higher-mode cutoffs should halve (first higher mode down to about 0.025 Hz). Then fix f=0.1 Hz and raise the layer speed β1 to 3.8 km/s to compare how close c sits to β1 and how the number of visible branches changes. |
| Concept check | For a 40 km layer with β1=3 km/s and β2=4.5 km/s, roughly what is the first higher-mode cutoff frequency? |

Related topics　8.1.1 Solution for a single layer

### [8.2 Rayleigh waves](ch08.html?lang=en#8.2) · p. 219

How does the free surface constrain Rayleigh-wave speed and polarization?

| Experiment | What to try |
|---|---|
| Variables | Poisson ratio, Frequency (Hz), Depth (λ) |
| Presets | Stiff shallow, Near-incompressible deep |
| Figures | Rayleigh particle ellipses in the x–z plane · Amplitude decay and aspect ratio vs depth |
| Step 1 | Set ν=0.25, f=0.2 Hz, z=0 (surface): read c/β≈0.9194, surface aspect ≈0.68, and watch the retrograde ellipse; then set z=0.3λ to see it turn prograde. |
| Step 2 | Raise z from 0 to 3λ, record the amplitude drop and locate the depth where the aspect ratio H/V is zero, i.e. where the horizontal component vanishes, confirming prograde beyond. |
| Concept check | For a Poisson solid ν=0.25, the Rayleigh speed is about what fraction of shear speed? |

### [8.3 Dispersion](ch08.html?lang=en#8.3) · p. 224

Why do multifrequency pulses broaden with distance?

| Experiment | What to try |
|---|---|
| Variables | Central freq (Hz), Bandwidth (Hz), Distance (km), Phase-velocity slope (km/s/Hz) |
| Presets | Strong dispersion, Nondispersive, Narrow band |
| Figures | Pulse wave train and envelope broadening · Group- and phase-speed dispersion curves |
| Step 1 | Compare the strong and nondispersive presets at f₀ = B = 0.10 Hz and D = 5000 km. The initial FWHM is about 22.5 s. Raising s from 0 to 2 km/s/Hz increases the width to about 51.7 s, or 2.30 times its initial value. |
| Step 2 | Keep the frequency and slope of the strong preset. Increase D from 100 to 5000 km. Compare the received envelope with the source-width reference and check t = D/U₀. |
| Step 3 | Set f₀ = 0.1 Hz, B = 0.02 Hz and s = 1.2 km/s/Hz. Raise D from 500 to 2500 km. The FWHM increases only from about 112.4 to 112.5 s. Why is broadening hard to see in this narrow band? |
| Concept check | A narrowband pulse at 0.1 Hz with phase speed 4 km/s and dc/df=1.5 km/s/Hz travels 2000 km. What is the closest envelope peak arrival time? |

### [8.4 Global surface waves](ch08.html?lang=en#8.4) · p. 226

How do the two great-circle paths affect surface-wave arrivals and amplitudes?

| Experiment | What to try |
|---|---|
| Variables | Angular distance (°), Group velocity (km/s), View rotation (°) |
| Presets | Near source Δ=30°, Near antipode Δ=160° |
| Figures | Great-circle short and long arcs with focusing on the sphere · Travel times on both arcs vs angular distance |
| Step 1 | Drag angular distance from 40° to 160°: short-arc time grows nearly linearly, long-arc time decreases nearly linearly, and the geometric factor first falls then rises — about 1 at 90° and about 1.71 at 160°. |
| Step 2 | Set Δ=150° and U=4.0 km/s: short-arc time reads about 69.5 min and long-arc time 97.3 min; lower U to 3.5 km/s, short-arc time becomes about 79.4 min and long-arc 111.2 min, so the lag grows from about 27.8 min to 31.8 min. |
| Concept check | At Δ=150° and U=4.0 km/s, the short arc arrives in about 69.5 min and the long arc in 97.3 min. If U drops to 3.5 km/s, what are the two travel times approximately? |

### [8.5 Observing surface waves](ch08.html?lang=en#8.5) · p. 228

How do we measure dispersive phase speed from two-station phase differences?

| Experiment | What to try |
|---|---|
| Variables | Station spacing (km), Azimuth (°), Frequency (Hz), Integer cycles |
| Presets | Low freq unambiguous (n=0), High freq needs unwrap (n=1), Oblique short projection (60°) |
| Figures | Station waveforms and propagation delay · Phase difference versus frequency: wrapped and unwrapped |
| Step 1 | Set d = 95 km, azimuth 0°, f = 0.01 Hz, n = 0: read wrapped phase Δφw = +0.5π, unwrapped delay τ = 25.0 s, and check c = d_eff/τ = 3.8 km/s. |
| Step 2 | Raise f to 0.03 Hz, keep n = 1: Δφw = −0.5π, τ = (Δφw + 2πn)/(2πf) = 25.0 s, phase speed still 3.8 km/s; wrongly taking n = 0 gives τ = −8.33 s < 0, physically inadmissible. |
| Step 3 | Turn azimuth to 60°, keep f = 0.03 Hz: d_eff = 95·cos60° = 47.5 km, τ_true = 12.5 s, true phase Δφ = 0.75π rad, folded phase Δφw = 0.75π rad, n = 0, unwrapped delay τ = 12.5 s, phase speed c = 3.8 km/s. |
| Concept check | Two stations 95 km apart, azimuth 0°, true c = 3.8 km/s, show folded phase −π/2 at f = 0.03 Hz. What are the correct integer cycle n and unwrapped delay τ? |

### [8.6 Normal modes](ch08.html?lang=en#8.6) · p. 231

How does model frequency change with degree ℓ at fixed phase speed?

| Experiment | What to try |
|---|---|
| Variables | Degree ℓ, Playback cycles |
| Presets | Model ℓ = 10, Compare ℓ = 25 |
| Figures | Nodal lines on the sphere · Constant-speed model and shear-speed reference |
| Step 1 | Sweep ℓ from 5 to 30. Divide the gap between the blue model curve and the shear-speed reference by the reference value. Why does this always give 8%? |
| Step 2 | For \|m\| = ℓ, watch the stationary nodes and oscillating antinodes. Lower ℓ from 20 to 5 and check that the number of meridional nodal circles falls to one quarter of its previous value. |
| Concept check | In a spherically symmetric model, how many degenerate azimuthal orders m does a degree ℓ=8 mode have, and why does frequency rise with ℓ? |

### [8.7 Exercises](ch08.html?lang=en#8.7) · p. 238

How can we estimate layer properties from Love-wave dispersion?

| Experiment | What to try |
|---|---|
| Variables | Thickness h (km), Upper β₁ (km/s), Lower β₂ (km/s) |
| Presets | Reference 40/3.5/4.5, Thin 20/3.2/4.7, Thick 48/3.8/4.3 |
| Figures | Single-layer Love branch and layer sketch · Period–phase speed fit |
| Step 1 | Set h = 40 km, β₁ = 3.5 km/s, β₂ = 4.5 km/s; read whether residual RMS is below 0.06 km/s and compare model and observed speeds at T=50 s. |
| Step 2 | Keep β₁, β₂ fixed and sweep h from 20 to 50 km; watch the bend period shift right as h increases, widening the near-β₁ plateau. |
| Step 3 | Fix h = 40 km and raise β₂ from 4.2 to 4.8 km/s; compare long-period residuals to confirm the long-period end is controlled mainly by β₂ while short periods stay nearly unchanged. |
| Concept check | For a fixed c solving the same Love equation, if thickness h rises from 30 to 60 km, what happens to the corresponding period T? |

## [Chapter 9 · Earthquakes and source theory](ch09.html?lang=en)

### [9.1 Green’s functions and the moment tensor](ch09.html?lang=en#9.1) · p. 241

How do moment rate and Green’s functions determine far-field displacement?

| Experiment | What to try |
|---|---|
| Variables | Peak moment rate (×10¹⁶ N·m/s), Distance (km), Azimuth (°), Shear speed (km/s) |
| Presets | Baseline event, Reversed polarity, Nodal direction, Slow medium |
| Figures | Double-couple radiation pattern and far-field wavefront · Far-field displacement wavelet and radiation pattern |
| Step 1 | Set peak moment rate 10¹⁸ N·m/s (slider 100), r=100 km, β=3.5 km/s, azimuth 22.5°; read peak displacement in μm and confirm arrival t₀≈28.6 s. |
| Step 2 | Change azimuth from 22.5° to 112.5° (a 90° shift): \|R\| stays about 0.707 but polarity flips; doubling r to 200 km halves the peak; lowering β to 3.0 km/s increases arrival proportionally. |
| Concept check | The S-wave travel time is 28.6 s. A sin² moment-rate pulse of total width 2τs=4 s produces a peak displacement of 5.62 mm two seconds after arrival. Given R=1, ρ=3300 kg/m³, β=3.5 km/s and r=100 km, what is the peak moment rate? |

### [9.2 Earthquake faults](ch09.html?lang=en#9.2) · p. 245

How do fault angles change a double-couple moment tensor?

| Experiment | What to try |
|---|---|
| Variables | Strike (°), Dip (°), Rake (°), Slip (m) |
| Presets | Pure strike-slip, Pure thrust |
| Figures | Beach ball and P/T axes · Diagonal tensor entries versus rake |
| Step 1 | Hold δ=90°, λ=0° and drag strike φ from 0° to 90°: the beach ball and P/T axes rotate as a whole, while DC stays 100% and CLVD and ISO stay 0%. |
| Step 2 | Fix φ=30°, δ=45° and sweep rake λ from -180° to 180°: λ=0° strike-slip, λ=+90° thrust (near-vertical T), λ=-90° normal (near-vertical P), λ=±180° reversed slip along strike; DC remains 100% throughout. |
| Step 3 | Raise slip D from 1 m to 10 m: M₀ scales linearly by μAD (×10) while DC/CLVD/ISO percentages and ε stay unchanged, confirming scale invariance of the decomposition. |
| Concept check | Eigenvalues (3.0, 0.0, -3.0)×10¹⁶ N·m: ε and source type? |

Related topics　9.2.1 Non-double-couple sources

### [9.3 Radiation patterns and beach balls](ch09.html?lang=en#9.3) · p. 251

How do nodal planes divide the focal sphere into regions of opposite P polarity?

| Experiment | What to try |
|---|---|
| Variables | Strike (°), Dip (°), Rake (°) |
| Presets | Strike-slip, Reverse fault |
| Figures | Lower-hemisphere equal-area beach ball · P far-field amplitude vs ray angle |
| Step 1 | Keep strike 30° and dip 60°, set rake 0°, read the angle between s and n: it should equal 90° within 0.5°. |
| Step 2 | Switch rake to 90° and watch the two nodal planes stay orthogonal on the sphere and project as two arcs (strike-slip vs dip-slip only rotates them); verify the normalized amplitude on the nodal planes stays under 1e-3. |
| Step 3 | Sweep dip 5–85° slowly and record where the nodal curves cross the reference axes, describing how dip controls arc opening in equal-area projection. |
| Concept check | For a pure strike-slip fault (rake 0°) with strike 30° and dip 60°, what should be the angle between the two nodal-plane normals? |

Related topics　9.3.1 Example: Plotting a focal mechanism

### [9.4 Far-field pulse shapes](ch09.html?lang=en#9.4) · p. 260

How does far-field pulse width change with rupture direction?

| Experiment | What to try |
|---|---|
| Variables | Rupture speed (km/s), Azimuth (°), Fault length (km) |
| Presets | Forward 0.7c, Backward 0.7c |
| Figures | Rupture geometry and station · Displacement spectrum (log frequency, linear amplitude) |
| Step 1 | With c=3.5 km/s, L=20 km, vr=2.45 km/s (=0.7c), sweep φ from 0° to 180°, read T, and check T(180°)/T(0°) against (1+vr/c)/(1−vr/c)≈5.67 within 3%. |
| Step 2 | Increase vr from 1.75 to 3.15 km/s. Compare the reference corner f₀ with the half-amplitude frequency f½ of the product. |
| Step 3 | Compare the forward and backward presets at the same vr and L. Reference f₀ is unchanged while 1/T and f½ both shift with azimuth. At 90°, T=L/vr. |
| Concept check | Unilateral rupture L=20 km, vr=2.8 km/s, c=3.5 km/s. What is the apparent duration ratio T(180°)/T(0°)? |

Related topics　9.4.1 Directivity · 9.4.2 Source spectra · 9.4.3 Empirical Green’s functions

### [9.5 Stress drop](ch09.html?lang=en#9.5) · p. 268

How can earthquakes of different sizes have the same stress drop?

| Experiment | What to try |
|---|---|
| Variables | Rigidity (GPa), Rupture radius (km), Mean slip (m), Shear speed (km/s) |
| Presets | Small event, Large event |
| Figures | Circular rupture and wavefronts · Δσ–M₀ log–log plot |
| Step 1 | Set μ=30 GPa, a=10 km, D=1 m: Δσ≈4.12 MPa, M₀≈9.42×10¹⁸ N·m, f_c≈0.13 Hz; then a=100 km, D=10 m keeps Δσ while M₀ grows ~10³-fold. |
| Step 2 | Fix a=10 km, μ=3×10¹⁰ Pa and confirm Δσ scales linearly with μ and D; then change D alone to see M₀ and Δσ grow together. |
| Concept check | For a circular fault with a = 10 km and M₀ = 3.77×10¹⁶ N·m, what is Δσ? |

Related topics　9.5.1 Self-similar earthquake scaling

### [9.6 Radiated seismic energy](ch09.html?lang=en#9.6) · p. 273

How much energy is radiated as seismic waves?

| Experiment | What to try |
|---|---|
| Variables | Stress drop (MPa), Radiation efficiency, log10 M0 |
| Presets | Typical intraplate, Orowan limit, Large M0, low ηR |
| Figures | Fault rupture energy partitioning and radiation · Radiated energy ER versus moment M0 |
| Step 1 | With Δσ=3 MPa, ηR=0.05, M0=10¹⁷ N·m: read E_R/M0≈2.5×10⁻⁶ (dimensionless) and verify E_R+E_G equals available energy. |
| Step 2 | Drag M0 from 10¹⁵ to 10²⁰ N·m: verify log-log E_R–M0 slope stays 1, E_R grows by 10⁵, but E_R/M0 is unchanged. |
| Step 3 | Compare ηR=0.01 vs 0.5 and Δσ=0.1 vs 20 MPa: record E_R change as product of ηR and Δσ ratios, with E_R+E_G always closed. |
| Concept check | With Δσ=5 MPa, μ=3×10¹⁰ Pa and ηR=0.04, what is E_R/M0 (dimensionless)? |

Related topics　9.6.1 Earthquake energy partitioning

### [9.7 Earthquake magnitude](ch09.html?lang=en#9.7) · p. 280

What do moment magnitude, the b-value and local intensity tell us?

| Experiment | What to try |
|---|---|
| Variables | True b value, Completeness Mc, Sample size, Moment magnitude |
| Presets | Standard inversion, High b, small sample, Low b, large sample |
| Figures | Cumulative magnitude frequency and intensity decay · Synthetic log10 N and fitted b line |
| Step 1 | This experiment uses a noiseless theoretical cumulative curve: fitted b equals the input value, σ≈0; raising Mc only shifts the curve, and reducing N adds no random scatter. |
| Step 2 | At b=1, raising Mc shifts the curve right and lowering N shifts it down. Neither changes the theoretical slope. |
| Step 3 | At Mw=6.0, r=30 km read I≈10.8; then Mw=7.0, r=100 km gives I=14.0−3.5log10(10)=10.5; compare the difference. |
| Concept check | At fixed magnitude, moving from 10 km to 100 km, by I = 3.5 + 1.5Mw − 3.5log10(r/10), intensity changes by about? |

Related topics　9.7.1 The b value · 9.7.2 The intensity scale

### [9.8 Finite slip modeling](ch09.html?lang=en#9.8) · p. 291

How do contributions from a finite fault combine in the far field?

| Experiment | What to try |
|---|---|
| Variables | Fault length (km), Grid N, Rupture ratio vr/β, Rise time (s) |
| Presets | Coarse uniform, Slow long fault |
| Figures | Sub-source delay and waveform · Synthetic far-field displacement |
| Step 1 | Set Lf=20 km, vr/β=0.80, N=16, tr=1 s; note total moment and waveform duration and compare with Lf/(2vr)+tr = 20/(2×0.8×3.5)+1 ≈ 4.57 s. |
| Step 2 | Increase N from 8 to 32 and 64 to see whether peak time and shape stabilize; then vary vr/β from 0.60 to 0.90 and confirm the pulse narrows. |
| Step 3 | Restore Lf=20 km, vr/β=0.80 and N=16. Raise tr from 0.2 s to 5 s and compare discrete support with the 5% duration. At tr=5 s the support is 3.125+5=8.125 s and the measured duration is about 7.02 s. Identify the parts of the waveform below threshold at each end. |
| Concept check | A 20 km fault ruptures bilaterally from its center at 0.8β with β=3.5 km/s and 1 s rise time, observed perpendicular to strike in the far field. For a continuous fault with no amplitude threshold, what is the theoretical total duration? |

### [9.9 The heat flow paradox](ch09.html?lang=en#9.9) · p. 293

How does fault heating affect surface heat flow?

| Experiment | What to try |
|---|---|
| Variables | Mean friction shear (MPa), Slip rate (mm/yr), Downdip width (km), Surface zone width (km) |
| Presets | San Andreas, Weak fault, Fast plate |
| Figures | Fault-zone heating and slow-slip mechanism · Surface excess q_s, fault heating q_f and surface background |
| Step 1 | Set τ = 30 MPa and slip rate 35 mm/yr to verify q ≈ 33.3 mW/m²; lower τ to 10 MPa and see q ≈ 11 mW/m², showing that low shear stress is one natural explanation. |
| Step 2 | Fix τ = 30 MPa and raise slip rate from 1 to 100 mm/yr; q should rise linearly from about 0.95 to 95 mW/m², proving the rate control on the heat budget. |
| Step 3 | Set the slip rate to 35 mm/yr, H=12 km and W=2 km. Increase τ from 5 to 50 MPa. Read the first τ at which the green surface excess q_s exceeds 40 mW/m². Widen the zone and repeat. The background only provides a scale for comparison. |
| Concept check | For τ = 30 MPa and a long-term slip rate of 35 mm/yr, the frictional heat-power density per unit fault area is about? |

### [9.10 Exercises](ch09.html?lang=en#9.10) · p. 296

How does a double-couple moment tensor shape seismic waveforms?

| Experiment | What to try |
|---|---|
| Variables | Scalar moment (10^17 N·m), Equivalent radius (km), Rupture speed ratio (vr/β), Station azimuth (°) |
| Presets | Reference case, Opposite rupture, Forward compression |
| Figures | Double couple nodal planes and station directivity geometry · Far-field S directivity pulse waveform |
| Step 1 | Set M0=4.0×10¹⁷ N·m, a=2.0 km, μ=30 GPa; verify stress drop 21.88 MPa, disk mean slip 16Δσa/(7πμ)≈106.1 cm, moment magnitude 5.67. |
| Step 2 | Set vr/β=0.6, θ=60°, η_R=0.5; get D=1.43, E_R=7.29×10¹³ J. Change to vr/β=0.8, θ=0° (ahead of rupture), D=5.0, E_R unchanged; compare pulse widths and radiation coefficient R. |
| Concept check | For a pure double couple with vr/β=0.8, what is the pulse width ratio between θ=0° and θ=180°? |

## [Chapter 10 · Earthquake prediction](ch10.html?lang=en)

### [10.1 The earthquake cycle](ch10.html?lang=en#10.1) · p. 301

How does the loading rate affect recurrence time and coseismic slip?

| Experiment | What to try |
|---|---|
| Variables | Loading speed (mm/yr), Static/dynamic ratio, Block stiffness (MPa/m) |
| Presets | Fast loading, High friction ratio, Soft spring |
| Figures | Spring-block stick-slip mechanism · Spring extension and slip steps |
| Step 1 | Hold μs/μd=1.3, k=20 MPa/m and move v from 2 to 8 mm/yr: check that T shortens inversely while the step D stays at 0.75 m. |
| Step 2 | Fix v=5 mm/yr and raise μs/μd from 1.1 to 1.5: see whether Δσ, D, T all grow together and verify T=D/v from the readouts. |
| Step 3 | Fix μs/μd=1.3, v=5 mm/yr and raise k from 10 to 40 MPa/m: confirm D and T both shrink as 1/k while the peak stress μs·σn stays fixed. |
| Concept check | With v=5 mm/yr, μs=1.3, μd=1.0, σn=50 MPa, k=20 MPa/m, roughly how many years is the recurrence period? |

### [10.2 Earthquake triggering](ch10.html?lang=en#10.2) · p. 309

How does mainshock loading affect triggering?

| Experiment | What to try |
|---|---|
| Variables | Mainshock Mw, Receiver strike (°), Viscoelastic relaxation (d), Omori c (d) |
| Presets | Strong event, Small event, large c |
| Figures | Polar map of Coulomb stress at 8 km (blue=positive ΔCFS, orange=negative ΔCFS) · Log-log normalized aftershock decay (this c and two references, each normalized) |
| Step 1 | At Mw=6.5, strike 45° and τr=30 days, all normalized rates begin at 1. Increasing c from 0.05 to 0.5 days raises the one-day ratio from about 0.05 to 0.33. The late log-log slopes approach −1. |
| Step 2 | At Mw=6.5 and τr=30 days, set strike to 0°, 45° and 90°. At the northern station, ΔCFS is approximately −0.0077, −0.0193 and +0.0077 MPa. The peak rotates with the strike while its magnitude stays fixed. |
| Concept check | On a receiver fault, Δτ=+0.2 MPa and Δσn=−0.5 MPa (compression), ΔP=0, μ'=0.4. What is ΔCFS and does it promote triggering? |

### [10.3 Searching for precursors](ch10.html?lang=en#10.3) · p. 314

Does a cluster of earthquakes indicate a precursor?

| Experiment | What to try |
|---|---|
| Variables | Prior, Window (d), Background rate (/d), Significance |
| Presets | Low prior, wide window, High prior, high rate |
| Figures | Precursor window and Poisson counts · p-value versus event count |
| Step 1 | Set π=0.1, W=30 d, λ=0.1 /d, α=0.05; read μ and m_c and check the p-value curve crosses the α line at m_c. |
| Step 2 | Fix the other controls and raise π from 0.05 to 0.4; watch the posterior grow even though TPR and FPR stay the same. |
| Concept check | Rate λ=0.2 /d, window W=15 d, 7 events observed. At α=0.05 what is the Poisson threshold and does 7 reach it? |

### [10.4 Are earthquakes unpredictable?](ch10.html?lang=en#10.4) · p. 316

Are earthquakes a stationary Poisson process?

| Experiment | What to try |
|---|---|
| Variables | Mean recurrence (yr), Elapsed time (yr), Window length (yr) |
| Presets | Long lapse region, Active region |
| Figures | Timeline: last event, forecast window, recurrence · Conditional probability vs elapsed time |
| Step 1 | Set τ=20 yr, w=5 yr, scan a from 0 to 40 yr: the Poisson probability stays constant, the renewal probability increases monotonically with a; note the probability at a=40 yr. |
| Step 2 | Fix a=15 yr and vary w from 1 to 15 yr: both curves rise but the renewal model rises faster, showing only that the difference between the two models varies with w. |
| Step 3 | Compare τ=10 yr and τ=40 yr: with a=15, w=5, the probability differences are ≈+0.354 and ≈−0.035, showing only how the gap between the two models scales with τ, with no claim about identifiability. |
| Step 4 | Set a=30 yr, w=3 yr, τ=25 yr: by hand Poisson≈0.113 and Weibull≈0.211, a difference of ≈0.098, showing elapsed-time dependence can produce a noticeable probability increase. |
| Concept check | Given τ=25 yr, a=30 yr, w=3 yr, Poisson≈0.113 and Weibull(k=2)≈0.211. What does this imply? |

### [10.5 Exercises](ch10.html?lang=en#10.5) · p. 318

How does the modified Omori law describe aftershock decay?

| Experiment | What to try |
|---|---|
| Variables | Productivity K (events·day^(p−1)), Time constant c (days), Decay exponent p |
| Presets | Typical sequence, Critical p=1, Fast decay p=1.4 |
| Figures | Omori rate decay (log scale) · Aftershock cumulative count N(t) over 30 days |
| Step 1 | Set K=100 events·day^(p−1), c=0.1 day, p=1.1 and read the 30-day total ≈547.5; then lower p to 1.0 and watch the 30-day total switch to the logarithmic form K ln[(30+c)/c]≈570.7. |
| Step 2 | Keep c=0.1 day, p=1.1 and lower K from 100 to 50; confirm the cumulative count halves while the finite-window half-time is unchanged, verifying T½ is independent of K. |
| Step 3 | Fix K=100, c=0.1 day and raise p from 1.1 to 1.4; observe the 30-day total first decreases then increases (547.5 at p=1.1, 539.4 at p=1.2, 563.9 at p=1.4), with more concentration early, and the finite-window half-time moves earlier from about 1.06 days to about 0.34 days. |
| Concept check | Given K=100 events·day^(p−1), c=0.1 day, p=1.1, relative to the infinite-time total, the half-time is closest to how many days? |

## [Chapter 11 · Instruments, noise, and anisotropy](ch11.html?lang=en)

### [11.1 Instruments](ch11.html?lang=en#11.1) · p. 321

How does a seismograph’s frequency response shape a waveform?

| Experiment | What to try |
|---|---|
| Variables | Natural frequency (rad/s), Damping ratio, Sample rate (Hz), Response mode (0 disp 1 vel) |
| Presets | Broadband flat, Low damping, Displacement mode |
| Figures | Spring-mass seismograph and response · Amplitude \|Z(ω)\| and phase φ/π |
| Step 1 | Set ω₀≈6.3 rad/s and ζ=0.71, read the curve at ω=ω₀; it should be about 1/(2×0.71)≈0.70. Then set ζ=0.2 and watch the peak grow taller and sharper, about 2.5 at ω=ω₀. |
| Step 2 | Switch the input to velocity and change the sample rate: with the record length fixed at 256 points, changing fs also changes the synthetic signal's duration and spectral truncation, so the error need not vary monotonically; the noise-free forward and inverse transforms use the same response on sampled data. Aliasing during acquisition is outside this model. DC and the Nyquist bin are omitted. |
| Concept check | For a seismograph with ω₀=10 rad/s and ζ=0.5, what is \|Z\| at ω=ω₀? |

Related topics　11.1.1 Modern seismographs

### [11.2 Earth noise](ch11.html?lang=en#11.2) · p. 330

Which sources dominate Earth’s seismic noise spectrum?

| Experiment | What to try |
|---|---|
| Variables | Microseism period (s), Microseism relative peak (dB), Cultural noise offset (dB), Display gain (dB), White floor (dB) |
| Presets | Quiet cave, Urban station, Single-frequency, Double-frequency |
| Figures | Noise sources and spectral peak mechanism · Acceleration PSD vs. envelope models |
| Step 1 | Set microseism period 6 s, relative peak 20 dB, gain 0 dB, white floor -160 dB; read the synthetic peak frequency from the plot, convert to period, and check <5% error vs. 6 s. |
| Step 2 | Compare presets: move gain 0→20 dB; the whole synthetic curve shifts up ~20 dB while the peak position stays fixed, and the peak-to-floor difference stays unchanged. |
| Step 3 | Raise the white floor from -180 to -140 dB; the microseism peak is gradually drowned by the elevated ground noise; when the peak-to-floor difference falls below ~10 dB the peak is no longer clear. |
| Step 4 | Use the 'Single-frequency' and 'Double-frequency' presets: 14 s vs. 6 s; confirm the single-frequency peak lies in 10–20 s and the double-frequency peak in 5–8 s. |
| Concept check | A station has a double-frequency microseism peak near 6 s. What is its frequency, and which measured periods are within 5% of 6 s? |

### [11.3 Anisotropy](ch11.html?lang=en#11.3) · p. 332

How does anisotropy split shear waves?

| Experiment | What to try |
|---|---|
| Variables | Anisotropy δ (%), Fast direction φ (°), Layer thickness L (km) |
| Presets | Weak upper mantle, Strong anisotropic layer |
| Figures | Shear-wave splitting and particle motion · Radial and transverse synthetics |
| Step 1 | Set δ=4%, φ=30°, L=100 km; take north as radial and east as transverse, measure φ clockwise from north, and read delay Δt≈0.89 s and transverse energy fraction, then compare with grid-inverted φ and Δt, which should fall within the grid step. |
| Step 2 | Set δ to 0 while keeping φ=30°: transverse energy should approach zero, inverted φ becomes undetermined and Δt tends to 0, confirming splitting is unidentifiable in an isotropic medium. |
| Step 3 | Set φ to 0° (polarization parallel to fast axis) then 90° (along slow axis) and note transverse energy stays near zero: when polarization follows a principal axis, one component cannot reveal splitting. |
| Concept check | With δ=4%, L=100 km and β=4.5 km/s, shear-wave splitting delay Δt is about? |

Related topics　11.3.1 Snell’s law at an interface · 11.3.2 Weak anisotropy · 11.3.3 Shear-wave splitting · 11.3.4 Hexagonal anisotropy · 11.3.5 Mechanisms for anisotropy · 11.3.6 Earth’s anisotropy

### [11.4 Exercises](ch11.html?lang=en#11.4) · p. 346

How does a seismometer’s natural period affect its recording?

| Experiment | What to try |
|---|---|
| Variables | Natural period (s), Damping, Input frequency (Hz) |
| Presets | Textbook T₀=20s, Low damping near natural, High-frequency inertial |
| Figures | Ground input and relative mass motion · Response ratio vs frequency ratio r |
| Step 1 | Set T₀=20 s, h=0.7, f=0.05 Hz. Read the displacement and acceleration ratios; verify approximately 0.7143 and 7.237 s². |
| Step 2 | Keep T₀=20 s and f=0.05 Hz, reduce h from 0.7 to 0.2. The displacement ratio at r=1, near the natural frequency, rises from about 0.714 to 2.5. |
| Step 3 | Keep h=0.7, scan f from 0.01 to 0.5 Hz to find the band where the displacement ratio approaches 1 (r≥2) and the acceleration ratio drops rapidly with r. |
| Concept check | For T₀=20 s, h=0.7, f=0.05 Hz, what are the displacement and acceleration ratios? |

## [Appendix A · The PREM model](chA.html?lang=en)

### [A.1 Radial profiles of PREM](chA.html?lang=en#A.1) · p. 349

How do seismic speeds and density change with radius in PREM?

| Experiment | What to try |
|---|---|
| Variables | Spacing (km), Display radius (km) |
| Presets | Coarse, Fine |
| Figures | PREM concentric shell layering · v_P, v_S, ρ radial profiles |
| Step 1 | Set Δr to 20 km and read along radius: at 3480 km v_S drops from 7.26 km/s in the lower mantle to 0 in the outer core; at 1221.5 km v_P rises from 10.36 km/s in the outer core to 11.03 km/s in the inner core; jump positions align across all three profiles. |
| Step 2 | Reduce Δr stepwise from 20 km to 2 km and compare jump locations at 3480 km and 1221.5 km: the bias bound should fall from about 10 km to about 1 km; meanwhile at 5701 km v_P rises inward from the outer 10.27 to 10.75 and comes into view. |
| Concept check | At the ICB (1221.5 km) in PREM, does v_S jump, and to what value? |

## [Appendix B · Math review](chB.html?lang=en)

### [B.1 Vector calculus](chB.html?lang=en#B.1) · p. 353

How can we verify the gradient, divergence and curl numerically?

| Experiment | What to try |
|---|---|
| Variables | Coefficient a (m⁻¹), Coefficient b (m⁻¹), Shear s (m⁻¹), Half-width h (m) |
| Presets | Strong gradient baseline, Strong shear curl-free |
| Figures | Gaussian box, gradient and field schematic · Divergence theorem residual vs h (rounding level expected for linear field) |
| Step 1 | Set a=1, b=2; observe the three components of ∇φ at the probe and compare with the analytic values (2ax, 2ay, 2bz), noting the relative error. |
| Step 2 | Switch between s=0 and s=3: the vector directions change, but ∇·F remains constant and the curl z-component stays zero; the circulation residual should remain numerically zero since the shear term s(y dx+x dy) is an exact differential. |
| Step 3 | Vary half-width h from 0.4 m to 1.6 m and read the relative residual of the divergence theorem; for the linear field the residual should stay at rounding level, verifying numerical exactness. |
| Concept check | For a=1, b=2, what is the gradient magnitude of φ=x²+y²+2z² at (1,1,1)? |

### [B.2 Complex numbers](chB.html?lang=en#B.2) · p. 358

How do phasors describe the sum of two waves at the same frequency?

| Experiment | What to try |
|---|---|
| Variables | First amplitude (m), Angular frequency (rad/s), Initial phase (rad), Phase difference (rad) |
| Presets | Antiphase cancel, Quadrature sum, Standard phasor |
| Figures | Phasor in complex plane with real projection · Real displacement of two waves and their sum |
| Step 1 | Set A=3, ω=4 rad/s, φ=0 and drag Δφ from 0 to π. At Δφ=π read the superposition amplitude; it should be about 1.00 m (that is \|3−2\|), matching √(9+4+2·3·2·cos π)=√(13−12)=1 to better than 0.5%. |
| Step 2 | Keep A=3, φ=0, Δφ=π: the complex-amplitude sum is 3−2=+1, pointing along the positive real axis, not the negative one. With Δφ=π/2 instead, the sum is 3+2i, with modulus about 3.61 m and initial phase atan2(2,3)≈+33.7°; at φ=0, Δφ=0 the initial phase is 0°. The superposition arrow length in the animation is constant in time. |
| Step 3 | Double ω from 4 rad/s to 8 rad/s with other values unchanged: the real-part period in the right plot halves from about 1.57 s to about 0.79 s, while the superposition amplitude still depends only on A and Δφ, not ω. Then raise A and see the amplitude follow √(A²+4+4A·cosΔφ). |
| Concept check | Two equal-frequency waves of amplitudes 5 m and 2 m differ by 90° in phase. About what is their superposition amplitude? |

## [Appendix C · The eikonal equation](chC.html?lang=en)

### [C.1 Travel-time fields and the eikonal equation](chC.html?lang=en#C.1) · p. 361

How does the travel-time field arise from the eikonal equation?

| Experiment | What to try |
|---|---|
| Variables | Slowness anomaly (%), Gradient direction (°), Grid spacing (km), Source x-position (km) |
| Presets | Uniform medium, Strong anomaly, Horizontal gradient |
| Figures | Contours, rays and slowness direction · Travel times along the selected direction |
| Step 1 | Set anomaly 0% and dx 0.25 km; check that the 10 km travel time is near 3.333 s and the residual is below 0.005 s/km. |
| Step 2 | Raise the anomaly to 25% with direction 90°; the higher-slowness side (+y) reaches shorter distance at equal time, so contours compress on that side. Raise dx to 1 km to compare the larger residual. |
| Step 3 | Rotate the direction to 0° and 180°; confirm that compression and bending switch sides when the slowness gradient reverses. |
| Concept check | In a uniform medium with v=3 km/s, what is the magnitude of the travel-time gradient at a point 10 km from the source? |

## [Appendix D · Fortran subroutines](chD.html?lang=en)

### [D.1 LAYERXT, RTCOEF and GETAUX](chD.html?lang=en#D.1) · p. 367

How can we check ray tracing in a layer with a linear velocity gradient?

| Experiment | What to try |
|---|---|
| Variables | Horizontal slowness (s/km), Layer thickness (km), Top velocity (km/s), Bottom velocity (km/s) |
| Presets | Penetrating, Turning inside, Top turning |
| Figures | Ray path in linear-velocity layer · Intercept time τ(p) |
| Step 1 | At h=20 km, v₁=3 km/s, v₂=5 km/s, raise p from 0.15 to 0.25 s/km; record X, T, τ and the status change 1→2. |
| Step 2 | Set p=0 and verify T=h·ln(v₂/v₁)/(v₂−v₁)=20·ln(5/3)/(5−3)≈5.108 s; set v₁=v₂ to see zero-gradient value X=p h/√(v⁻²−p²). |
| Concept check | In a linear-velocity layer h=20 km, v₁=3 km/s, v₂=5 km/s, what is the vertical travel time at p=0? |

## [Appendix E · Time series and Fourier transforms](chE.html?lang=en)

### [E.1 Convolution](chE.html?lang=en#E.1) · p. 371

How does a moving-average kernel reshape a pulse in time and frequency?

| Experiment | What to try |
|---|---|
| Variables | Kernel width N (samples), Delay τ (s), Kernel shape (0 rect,1 tri,2 pulse), Sample interval Δt (s) |
| Presets | Boxcar N=5, Triangle broadening N=7, Identity pulse N=1 |
| Figures | Side-by-side convolution of input u, kernel v and output y · Time series and convolved output (amplitude) |
| Step 1 | Set rectangle kernel, N=5, τ=0, Δt=0.02 s; verify output equals the 5-point moving average, length is 41+5−1=45 points, and DC gain is 1. |
| Step 2 | Hold N=5 and compare τ=0 with τ=0.10 s: peak shifts 5 samples without amplitude change; reset τ and switch to triangle to compare peak values and first null frequencies (triangle peak ≈ .962, rectangle ≈ .860; first nulls at 25 Hz and 10 Hz respectively) (N=5, Δt=0.02 s). |
| Step 3 | At N=1 the output must equal u (one-point identity, no broadening); with zero delay, switching to the impulse kernel (shape=2) also returns u with unity DC gain. |
| Concept check | With a 64-point input having nonzero tail, Δt=0.02 s, and an 8-point normalized rectangle kernel applied via 64-point circular convolution, what artifact appears and what is the first null frequency? |

### [E.2 Fourier transform](chE.html?lang=en#E.2) · p. 373

How does discrete sampling shape a Fourier spectrum?

| Experiment | What to try |
|---|---|
| Variables | Frequency / Pulse width (s) (Hz or s), Amplitude, Window length (s), Window / Signal |
| Presets | Rect window, 5 Hz, T=2 s, Hann window, 5 Hz, T=4 s, Rect pulse τ=0.2 s, T=2 s, Hann pulse τ=0.4 s, T=2 s |
| Figures | Time-domain waveform and DFT amplitude spectrum · Single-sided amplitude spectrum vs frequency |
| Step 1 | Choose rectangular window, frequency 5 Hz, amplitude 1, window 2 s (Δt=1/128 s): the peak sits near 5 Hz with amplitude about 1.00. Set amplitude 0.5 to see the peak halve; nudge frequency to 5.2 Hz to see leakage. |
| Step 2 | Keep 5 Hz and shorten the window from 4 s to 0.5 s: the main-lobe width spreads from about 0.5 Hz to about 4 Hz while Nyquist and Δt stay fixed. Switch to Hann: sidelobes drop and the main lobe roughly doubles again. |
| Step 3 | Switch to rectangular-pulse mode, width 0.2 s, window 2 s: the first null should lie near 1/τ=5 Hz. Lengthen the window to 4 s so true resolution 1/T drops from 0.5 Hz to 0.25 Hz but the pulse support and padded frequency grid stay fixed, as do the normalized spectrum shape and the null location. |
| Step 4 | In pulse mode with Hann (flags=3), multiply the pulse support by 0.5+0.5cos(2π(t−T/2)/τ); the first null then lies near 2/τ, the main lobe roughly doubles compared with the rectangular pulse, and sidelobes drop strongly. Compare peak height and null location with flags=2. |
| Concept check | A record has Δt=1/100 s and N=100. What are true resolution 1/T and the Nyquist frequency? To resolve two lines near 0.5 Hz, the most direct step is? |

### [E.3 Hilbert transform](chE.html?lang=en#E.3) · p. 373

How does the Hilbert transform rotate phase and build an envelope?

| Experiment | What to try |
|---|---|
| Variables | Phase θ (°), Dominant freq (Hz) |
| Presets | Sign flip, Numerical Hilbert transform |
| Figures | Hilbert transform: pulse waveform, analytic envelope and instantaneous phase · Input u(t) and output waveform after the phase knob |
| Step 1 | Set f = 4 Hz. At θ = 0° the output equals the input. At θ = 90° compare the numerical Hilbert transform to the narrowband approximation and read their maximum absolute difference. |
| Step 2 | Keep f=4 Hz, set θ to 180°: the output should equal −u pointwise, the energy ratio stays near 1, while the instantaneous phase shifts overall by 180°. |
| Step 3 | At θ = 90°, raise f from 2 to 8 Hz. The product fτ stays at 2 as the pulse narrows. Compare the effects of truncating the wide and narrow pulses to the same record length. |
| Concept check | Under the positive-exponent Fourier convention, what does the Hilbert transform send cos(ωt) to? |
