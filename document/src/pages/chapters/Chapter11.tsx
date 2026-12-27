import {BlockMath, InlineMath} from "../../components/math/Tex";
import ErrorDynamicsExplorer from "../../components/pages/chapter11/ErrorDynamicsExplorer";
import EraserHybrid from "../../components/pages/chapter11/EraserHybrid";
import ForceControlSim from "../../components/pages/chapter11/ForceControlSim";
import ImpedanceSandbox from "../../components/pages/chapter11/ImpedanceSandbox";
import PdGravityEnergy from "../../components/pages/chapter11/PdGravityEnergy";
import TorqueControlPendulum from "../../components/pages/chapter11/TorqueControlPendulum";
import VelocityControlSim from "../../components/pages/chapter11/VelocityControlSim";
import {T} from "../../libs/i18n";

const Chapter11 = () => {
    return (
        <>
            <T en={<h2>Control System Overview</h2>} ko={<h2>Control System 개관</h2>}/>
            <T
                en={<p>
                    Planning (Chapters 9 and 10) produces a desired behavior; <strong>control</strong> makes the real
                    robot follow it despite disturbances, model errors, and sensor noise. Depending on the task, the
                    desired behavior takes one of four forms:
                </p>}
                ko={<p>
                    9장과 10장에서는 로봇이 해야 할 행동을 계획했다. 이번 장의 주제인 <strong>제어</strong>는 disturbance,
                    모델 오차, 센서 noise가 있는 현실에서 실제 로봇이 그 계획대로 움직이게 만드는 일이다. 작업에 따라
                    목표 행동은 다음 네 가지 중 하나다:
                </p>}
            />
            <T
                en={<ul className="list-disc pl-6 space-y-1">
                    <li><strong>Motion control</strong>: follow a trajectory, like a pick-and-place arm in free
                        space.</li>
                    <li><strong>Force control</strong>: apply a specified wrench, like pressing a grinding wheel
                        against a surface.</li>
                    <li><strong>Hybrid motion–force control</strong>: control motion in some directions and force in
                        others at the same time, like erasing a whiteboard.</li>
                    <li><strong>Impedance control</strong>: behave like a programmable spring-mass-damper, like a
                        haptic interface rendering a virtual wall.</li>
                </ul>}
                ko={<ul className="list-disc pl-6 space-y-1">
                    <li><strong>Motion control</strong>: 정해진 trajectory를 따라간다. free space에서 물건을 집어 옮기는 팔이
                        여기에 해당한다.</li>
                    <li><strong>Force control</strong>: 지정된 wrench를 낸다. 연마 휠을 표면에 일정한 힘으로 누르는
                        작업이 그 예다.</li>
                    <li><strong>Hybrid motion–force control</strong>: 어떤 방향으로는 움직임을, 다른 방향으로는 힘을
                        동시에 제어한다. 화이트보드 지우기가 대표적이다.</li>
                    <li><strong>Impedance control</strong>: 지정한 mass-spring-damper처럼 거동한다. virtual
                        wall을 render하는 햅틱 장치가 이 방식이다.</li>
                </ul>}
            />
            <T
                en={<p>
                    One fact applies throughout the chapter: <strong>you cannot independently command both motion
                    and force in the same direction</strong>. If the robot imposes a motion, the environment decides
                    the force; if it imposes a force, the environment decides the motion. Pushing on a rigid wall
                    fixes your position (the wall's position) and you choose the force; moving your arm in free space
                    fixes the force (zero) and you choose the motion.
                </p>}
                ko={<p>
                    이 챕터 전체에서 계속 쓰이는 사실이 하나 있다. <strong>같은 방향에 대해 움직임과 힘을 동시에 독립적으로
                    명령할 수는 없다</strong>. 로봇이 움직임을 강제하면 힘은 환경이 정하고, 힘을 강제하면
                    움직임은 환경이 정한다. 단단한 벽을 밀 때 손의 위치는 벽이 정해 버리므로 우리가 고를 수 있는 것은
                    힘뿐이고, 허공에서 팔을 휘두를 때 접촉힘은 0으로 정해져 있으므로 고를 수 있는 것은 움직임뿐이다.
                </p>}
            />
            <T
                en={<p>
                    A typical control loop runs at 1&nbsp;kHz or faster: sensors (joint encoders for position,
                    tachometers or finite differences for velocity, wrist force-torque sensors for contact wrenches)
                    feed a controller, which commands amplifiers and motors, which drive the arm dynamics, and the
                    loop closes. In this chapter we idealize the actuators and sensors: each joint delivers the
                    commanded torque (the last section returns to how that is approximated in hardware) and measurements
                    are exact.
                </p>}
                ko={<p>
                    전형적인 제어 루프는 1&nbsp;kHz 이상으로 돈다. 센서가 상태를 재고(위치는 관절 encoder, 속도는
                    tachometer나 finite difference, 접촉 wrench는 손목의 force–torque sensor), 제어기가 amplifier와 모터에 명령을 보내고,
                    모터가 팔의 dynamics를 움직이고, 그 결과를 다시 센서가 재면서 루프가 닫힌다. 이 챕터에서는
                    actuator와 센서를 이상적인 것으로 둔다. 각 관절은 명령받은 토크를 정확히 내고(실제 하드웨어가 이를
                    어떻게 근사하는지는 마지막 절에서 다룬다), 측정에는 오차가 없다고 가정한다.
                </p>}
            />

            <T en={<h2>Error Dynamics</h2>} ko={<h2>Error Dynamics</h2>}/>
            <T
                en={<p>
                    Define the joint error <InlineMath math='\theta_e(t) = \theta_d(t) - \theta(t)'/>. A controller
                    is judged by its <strong>error response</strong>: set a unit initial error{" "}
                    <InlineMath math='\theta_e(0) = 1'/> (with zero initial error rates) and watch{" "}
                    <InlineMath math='\theta_e(t)'/> evolve. It is summarized by three numbers:
                </p>}
                ko={<p>
                    관절 오차를 <InlineMath math='\theta_e(t) = \theta_d(t) - \theta(t)'/>로 정의한다. 제어기의
                    성능은 <strong>error response</strong>로 평가한다. 단위 초기 오차{" "}
                    <InlineMath math='\theta_e(0) = 1'/>을 주고(초기 오차 변화율은 0){" "}
                    <InlineMath math='\theta_e(t)'/>가 시간에 따라 어떻게 줄어드는지 보는 것이다. 응답을 요약하는
                    숫자는 셋이다:
                </p>}
            />
            <T
                en={<ul className="list-disc pl-6 space-y-1">
                    <li><strong>Steady-state error</strong> <InlineMath math='e_{\mathrm{ss}}'/>: the error left as{" "}
                        <InlineMath math='t \to \infty'/>.</li>
                    <li><strong>Overshoot</strong>: how far the response crosses past zero,{" "}
                        <InlineMath math='|\theta_{e,\min}| / |\theta_e(0)| \times 100\%'/>.</li>
                    <li><strong>2% settling time</strong>: the first time after which{" "}
                        <InlineMath math='|\theta_e(t)|'/> stays within 2% of{" "}
                        <InlineMath math='|\theta_e(0)|'/>.</li>
                </ul>}
                ko={<ul className="list-disc pl-6 space-y-1">
                    <li><strong>Steady-state error</strong> <InlineMath math='e_{\mathrm{ss}}'/>: 시간이 충분히 지난
                        뒤에도 남아 있는 오차.</li>
                    <li><strong>Overshoot</strong>: 목표를 지나쳐 반대편으로 얼마나 나갔는지.{" "}
                        <InlineMath math='|\theta_{e,\min}| / |\theta_e(0)| \times 100\%'/>로 잰다.</li>
                    <li><strong>2% settling time</strong>: 이후로는 <InlineMath math='|\theta_e(t)|'/>가 처음 오차의
                        2% 안에 계속 머무는 첫 시각.</li>
                </ul>}
            />
            <T
                en={<p>
                    Well-designed controllers often make the error obey a <strong>linear ordinary differential
                    equation</strong>, the <strong>error dynamics</strong>:
                </p>}
                ko={<p>
                    잘 설계한 제어기는 오차가 <strong>linear ordinary differential equation</strong>을 따르도록 만드는 경우가 많다. 이
                    방정식을 <strong>error dynamics</strong>라고 부른다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`a_p \\theta_e^{(p)} + a_{p-1} \\theta_e^{(p-1)} + \\cdots + a_1 \\dot\\theta_e + a_0 \\theta_e = 0`}/>
            </div>
            <T
                en={<p>
                    Guessing solutions of the form <InlineMath math='\theta_e(t) = e^{st}'/> and dividing by{" "}
                    <InlineMath math='e^{st} \neq 0'/> turns the ODE into the <strong>characteristic
                    equation</strong>{" "}
                    <InlineMath math='a_p s^p + \cdots + a_1 s + a_0 = 0'/> with roots{" "}
                    <InlineMath math='s_1, \ldots, s_p'/>. The general solution is a combination of{" "}
                    <InlineMath math='e^{s_i t}'/> terms, so every term decays to zero, for every initial error, if
                    and only if <strong>all roots have negative real part</strong>:{" "}
                    <InlineMath math='\mathrm{Re}(s_i) < 0'/>. Error dynamics with this property are called <strong>stable</strong>. A single root with positive real
                    part makes the error grow without bound.
                </p>}
                ko={<p>
                    <InlineMath math='\theta_e(t) = e^{st}'/> 꼴의 해를 대입하고 양변을{" "}
                    <InlineMath math='e^{st} \neq 0'/>으로 나누면, 미분방정식은 <strong>characteristic equation</strong>{" "}
                    <InlineMath math='a_p s^p + \cdots + a_1 s + a_0 = 0'/>이 되고 그 근이{" "}
                    <InlineMath math='s_1, \ldots, s_p'/>다. 일반해는 <InlineMath math='e^{s_i t}'/> 항들의
                    조합이므로, 어떤 초기 오차든 0으로 수렴하려면 <strong>모든 근의 실수부가 음수</strong>인 것(
                    <InlineMath math='\mathrm{Re}(s_i) < 0'/>)이 필요충분조건이다. 이런 error dynamics를{" "}
                    <strong>안정하다</strong>고 한다. 실수부가 양수인 근이 하나라도 있으면 오차는 무한히 커진다.
                </p>}
            />
            <T en={<h3>First-order error dynamics</h3>} ko={<h3>1차 Error Dynamics</h3>}/>
            <T
                en={<p>
                    The simplest case is a spring <InlineMath math='k'/> pulling against a damper{" "}
                    <InlineMath math='b'/>: <InlineMath math='b\dot\theta_e + k\theta_e = 0'/>. Step by step:
                </p>}
                ko={<p>
                    가장 단순한 경우는 스프링 <InlineMath math='k'/>가 댐퍼 <InlineMath math='b'/>에 맞서 끌어당기는
                    상황으로, 식은 <InlineMath math='b\dot\theta_e + k\theta_e = 0'/>이다. 차례대로 풀어 보면:
                </p>}
            />
            <T
                en={<ol className="list-decimal pl-6 space-y-2">
                    <li>Rewrite as <InlineMath math='\dot\theta_e = -(k/b)\,\theta_e'/>: the error decays at a rate
                        proportional to itself.</li>
                    <li>The solution is <InlineMath math='\theta_e(t) = e^{-(k/b)t}\,\theta_e(0) = e^{-t/\mathfrak{t}}\,\theta_e(0)'/>{" "}
                        where <InlineMath math='\mathfrak{t} = b/k'/> is the <strong>time constant</strong>.</li>
                    <li>The 2% settling time solves <InlineMath math='e^{-t/\mathfrak{t}} = 0.02'/>:{" "}
                        <InlineMath math='t = \mathfrak{t}\,\ln 50 \approx 3.91\,\mathfrak{t} \approx 4\mathfrak{t}'/>.
                        So "settling takes about four time constants," with no overshoot and no steady-state
                        error.</li>
                </ol>}
                ko={<ol className="list-decimal pl-6 space-y-2">
                    <li><InlineMath math='\dot\theta_e = -(k/b)\,\theta_e'/>로 고쳐 쓴다. 오차가 자기 크기에 비례하는
                        속도로 줄어든다는 뜻이다.</li>
                    <li>해는 <InlineMath math='\theta_e(t) = e^{-(k/b)t}\,\theta_e(0) = e^{-t/\mathfrak{t}}\,\theta_e(0)'/>이고,
                        <InlineMath math='\mathfrak{t} = b/k'/>를 <strong>time constant</strong>라고 부른다.</li>
                    <li>2% settling time은 <InlineMath math='e^{-t/\mathfrak{t}} = 0.02'/>가 되는 시각이므로{" "}
                        <InlineMath math='t = \mathfrak{t}\,\ln 50 \approx 3.91\,\mathfrak{t} \approx 4\mathfrak{t}'/>다.
                        settling까지 time constant의 네 배쯤 걸린다고 보면 된다. Overshoot와 steady-state error는 없다.</li>
                </ol>}
            />
            <T en={<h3>Second-order error dynamics</h3>} ko={<h3>2차 Error Dynamics</h3>}/>
            <T
                en={<p>
                    Add a mass: <InlineMath math='m\ddot\theta_e + b\dot\theta_e + k\theta_e = 0'/>. Dividing by{" "}
                    <InlineMath math='m'/> and matching to the <strong>standard second-order form</strong>
                </p>}
                ko={<p>
                    여기에 질량이 더해지면 <InlineMath math='m\ddot\theta_e + b\dot\theta_e + k\theta_e = 0'/>이
                    된다. <InlineMath math='m'/>으로 나눠 <strong>standard second-order form</strong>
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\ddot\\theta_e + 2\\zeta\\omega_n \\dot\\theta_e + \\omega_n^2 \\theta_e = 0,
                \\qquad \\omega_n = \\sqrt{\\tfrac{k}{m}}, \\qquad \\zeta = \\tfrac{b}{2\\sqrt{km}}`}/>
            </div>
            <T
                en={<p>
                    defines the <strong>natural frequency</strong> <InlineMath math='\omega_n'/> (the frequency
                    of oscillation without damping) and the <strong>damping ratio</strong> <InlineMath math='\zeta'/> (how strongly
                    damping reduces the oscillation). The characteristic equation and its roots:
                </p>}
                ko={<p>
                    에 맞추면 두 파라미터가 나온다. <strong>natural frequency</strong> <InlineMath math='\omega_n'/>은
                    damping이 없을 때의 진동수를, <strong>damping ratio</strong> <InlineMath math='\zeta'/>는 damping이
                    그 진동을 줄이는 정도를 나타낸다. characteristic equation과 근은 다음과 같다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`s^2 + 2\\zeta\\omega_n s + \\omega_n^2 = 0 \\;\\Rightarrow\\;
                s_{1,2} = -\\zeta\\omega_n \\pm \\omega_n\\sqrt{\\zeta^2 - 1}`}/>
            </div>
            <T
                en={<p>
                    The sign of <InlineMath math='\zeta^2 - 1'/> gives three cases. In each, the two constants come
                    from the initial conditions <InlineMath math='\theta_e(0) = 1'/>,{" "}
                    <InlineMath math='\dot\theta_e(0) = 0'/>:
                </p>}
                ko={<p>
                    <InlineMath math='\zeta^2 - 1'/>의 부호에 따라 세 경우로 나뉜다. 각 경우의 상수 두 개는 초기
                    조건 <InlineMath math='\theta_e(0) = 1'/>, <InlineMath math='\dot\theta_e(0) = 0'/>에서
                    정해진다:
                </p>}
            />
            <T
                en={<ol className="list-decimal pl-6 space-y-2">
                    <li><strong>Overdamped</strong> (<InlineMath math='\zeta > 1'/>): two distinct real roots, so{" "}
                        <InlineMath math='\theta_e(t) = c_1 e^{s_1 t} + c_2 e^{s_2 t}'/>. The conditions give the
                        pair of equations <InlineMath math='c_1 + c_2 = 1'/> and{" "}
                        <InlineMath math='s_1 c_1 + s_2 c_2 = 0'/>; solving,{" "}
                        <InlineMath math='c_1 = \tfrac{1}{2} + \tfrac{\zeta}{2\sqrt{\zeta^2-1}}'/>,{" "}
                        <InlineMath math='c_2 = 1 - c_1'/>. Slow, no oscillation.</li>
                    <li><strong>Critically damped</strong> (<InlineMath math='\zeta = 1'/>): a repeated root{" "}
                        <InlineMath math='s = -\omega_n'/>, so{" "}
                        <InlineMath math='\theta_e(t) = (c_1 + c_2 t)e^{-\omega_n t}'/> with{" "}
                        <InlineMath math='c_1 = 1'/>, <InlineMath math='c_2 = \omega_n'/>. The fastest response with
                        no overshoot.</li>
                    <li><strong>Underdamped</strong> (<InlineMath math='\zeta < 1'/>): a complex pair{" "}
                        <InlineMath math='s = -\zeta\omega_n \pm j\omega_d'/> with <strong>damped natural
                        frequency</strong> <InlineMath math='\omega_d = \omega_n\sqrt{1 - \zeta^2}'/>, so{" "}
                        <InlineMath math='\theta_e(t) = \big(\cos\omega_d t + \tfrac{\zeta}{\sqrt{1-\zeta^2}}\sin\omega_d t\big)e^{-\zeta\omega_n t}'/>:
                        a decaying oscillation.</li>
                </ol>}
                ko={<ol className="list-decimal pl-6 space-y-2">
                    <li><strong>Overdamped</strong> (<InlineMath math='\zeta > 1'/>): 서로 다른 실근이 두 개이므로 해는{" "}
                        <InlineMath math='\theta_e(t) = c_1 e^{s_1 t} + c_2 e^{s_2 t}'/>다. 초기 조건을 넣으면{" "}
                        <InlineMath math='c_1 + c_2 = 1'/>, <InlineMath math='s_1 c_1 + s_2 c_2 = 0'/>이라는
                        연립방정식이 나온다. 이를 풀면{" "}
                        <InlineMath math='c_1 = \tfrac{1}{2} + \tfrac{\zeta}{2\sqrt{\zeta^2-1}}'/>,{" "}
                        <InlineMath math='c_2 = 1 - c_1'/>이다. 느리지만 진동하지 않는다.</li>
                    <li><strong>Critically damped</strong> (<InlineMath math='\zeta = 1'/>): 중근{" "}
                        <InlineMath math='s = -\omega_n'/>이므로 해는{" "}
                        <InlineMath math='\theta_e(t) = (c_1 + c_2 t)e^{-\omega_n t}'/>이고{" "}
                        <InlineMath math='c_1 = 1'/>, <InlineMath math='c_2 = \omega_n'/>이다. Overshoot 없이 가장 빠른
                        응답이다.</li>
                    <li><strong>Underdamped</strong> (<InlineMath math='\zeta < 1'/>): 복소근 쌍{" "}
                        <InlineMath math='s = -\zeta\omega_n \pm j\omega_d'/>이 나온다. 여기서{" "}
                        <InlineMath math='\omega_d = \omega_n\sqrt{1 - \zeta^2}'/>를 <strong>damped
                        natural frequency</strong>라 하고, 해는{" "}
                        <InlineMath math='\theta_e(t) = \big(\cos\omega_d t + \tfrac{\zeta}{\sqrt{1-\zeta^2}}\sin\omega_d t\big)e^{-\zeta\omega_n t}'/>이다.
                        진동하면서 줄어든다.</li>
                </ol>}
            />
            <T
                en={<p>
                    The <strong>overshoot formula</strong> follows from the underdamped solution, step by step:
                </p>}
                ko={<p>
                    <strong>Overshoot 공식</strong>은 underdamped 해에서 단계별로 유도된다:
                </p>}
            />
            <T
                en={<ol className="list-decimal pl-6 space-y-2">
                    <li>Differentiate <InlineMath math='\theta_e(t)'/> and set{" "}
                        <InlineMath math='\dot\theta_e = 0'/> to find extrema. All the cosine terms cancel and what
                        remains is proportional to <InlineMath math='\sin \omega_d t'/>, so extrema occur at{" "}
                        <InlineMath math='\omega_d t = 0, \pi, 2\pi, \ldots'/></li>
                    <li>The first crossing to the other side is the peak at{" "}
                        <InlineMath math='t_p = \pi / \omega_d'/>.</li>
                    <li>Substitute back: <InlineMath math='\cos \pi = -1'/>,{" "}
                        <InlineMath math='\sin \pi = 0'/>, so{" "}
                        <InlineMath math='\theta_e(t_p) = -e^{-\zeta\omega_n \pi/\omega_d}'/>. Using{" "}
                        <InlineMath math='\omega_d = \omega_n\sqrt{1-\zeta^2}'/>, the{" "}
                        <InlineMath math='\omega_n'/> cancels:</li>
                </ol>}
                ko={<ol className="list-decimal pl-6 space-y-2">
                    <li><InlineMath math='\theta_e(t)'/>를 미분해서 <InlineMath math='\dot\theta_e = 0'/>이 되는
                        곳을 찾는다. 코사인 항이 모두 상쇄되고 <InlineMath math='\sin \omega_d t'/>에 비례하는 항만
                        남으므로, 극값은 <InlineMath math='\omega_d t = 0, \pi, 2\pi, \ldots'/>에서 생긴다.</li>
                    <li>처음으로 0을 지나쳐 반대편 봉우리에 닿는 순간이{" "}
                        <InlineMath math='t_p = \pi / \omega_d'/>다.</li>
                    <li>이 시각을 해에 대입하면 <InlineMath math='\cos \pi = -1'/>,{" "}
                        <InlineMath math='\sin \pi = 0'/>이므로{" "}
                        <InlineMath math='\theta_e(t_p) = -e^{-\zeta\omega_n \pi/\omega_d}'/>이다.{" "}
                        <InlineMath math='\omega_d = \omega_n\sqrt{1-\zeta^2}'/>를 넣으면{" "}
                        <InlineMath math='\omega_n'/>이 약분되어 사라진다:</li>
                </ol>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\text{overshoot} \\;=\\; e^{-\\pi\\zeta / \\sqrt{1 - \\zeta^2}} \\times 100\\%`}/>
            </div>
            <T
                en={<p>
                    Overshoot depends on <InlineMath math='\zeta'/> alone: 73% at{" "}
                    <InlineMath math='\zeta = 0.1'/>, 16% at <InlineMath math='\zeta = 0.5'/>, 4.3% at{" "}
                    <InlineMath math='\zeta = 0.707'/>, zero from <InlineMath math='\zeta = 1'/>. Settling time is
                    governed by the decay envelope <InlineMath math='e^{-\zeta\omega_n t}'/>, so by the same{" "}
                    <InlineMath math='4\mathfrak{t}'/> argument it is about{" "}
                    <InlineMath math='4/(\zeta\omega_n)'/>: four time constants of the slowest-decaying part. In the
                    s-plane, roots further to the left mean faster settling, and a larger angle from the negative real
                    axis means more overshoot.
                </p>}
                ko={<p>
                    Overshoot는 <InlineMath math='\zeta'/>에만 의존한다. <InlineMath math='\zeta = 0.1'/>이면
                    73%, <InlineMath math='0.5'/>면 16%, <InlineMath math='0.707'/>이면 4.3%,{" "}
                    <InlineMath math='1'/>부터는 0이다. settling time은 decay envelope{" "}
                    <InlineMath math='e^{-\zeta\omega_n t}'/>이 결정하므로, 앞의{" "}
                    <InlineMath math='4\mathfrak{t}'/> 논리를 그대로 쓰면 약{" "}
                    <InlineMath math='4/(\zeta\omega_n)'/>, 즉 가장 느리게 사라지는 성분 기준으로 time constant 네 배다.
                    이런 성질은 s-plane의 근 위치만 봐도 알 수 있다. 근이 왼쪽으로 멀리 있을수록 settling time이 짧고, 음의
                    실축에서 벗어난 각도가 클수록 overshoot가 크다.
                </p>}
            />
            <ErrorDynamicsExplorer/>

            <T en={<h2>Motion Control with Velocity Inputs</h2>} ko={<h2>속도 입력 Motion Control</h2>}/>
            <T
                en={<p>
                    Some robots accept <strong>velocity commands</strong> directly: stepper motors driven by pulse
                    rate, or amplifiers in velocity mode with their own fast internal loop. Then the control input is{" "}
                    <InlineMath math='\dot\theta'/> itself and the dynamics disappear from the analysis. The simplest
                    feedback is <strong>P control</strong>:
                </p>}
                ko={<p>
                    <strong>속도 명령</strong>을 그대로 받아 주는 로봇도 있다. 펄스 속도로 도는 스테퍼 모터가
                    그렇고, 자체 고속 루프를 내장한 velocity 모드 amplifier도 그렇다. 이 경우 제어 입력이 곧{" "}
                    <InlineMath math='\dot\theta'/>이므로 dynamics는 분석에서 빠진다. 가장 단순한 feedback은{" "}
                    <strong>P 제어</strong>다:
                </p>}
            />
            <BlockMath math={`\\dot\\theta(t) = K_p \\theta_e(t), \\qquad K_p > 0`}/>
            <T
                en={<ol className="list-decimal pl-6 space-y-2">
                    <li><strong>Setpoint</strong> (<InlineMath math='\theta_d'/> constant,{" "}
                        <InlineMath math='\dot\theta_d = 0'/>): then{" "}
                        <InlineMath math='\dot\theta_e = \dot\theta_d - \dot\theta = -K_p\theta_e'/>. This is
                        the first-order error dynamics above: exponential decay with time constant{" "}
                        <InlineMath math='1/K_p'/>. No overshoot, no steady-state error, faster with bigger{" "}
                        <InlineMath math='K_p'/>.</li>
                    <li><strong>Ramp reference</strong> (<InlineMath math='\theta_d(t) = ct'/>): now{" "}
                        <InlineMath math='\dot\theta_e = c - K_p\theta_e'/>. Setting{" "}
                        <InlineMath math='\dot\theta_e = 0'/> gives the equilibrium{" "}
                        <InlineMath math='\theta_e = c/K_p'/>, and solving the full linear ODE:</li>
                </ol>}
                ko={<ol className="list-decimal pl-6 space-y-2">
                    <li><strong>Setpoint</strong> (<InlineMath math='\theta_d'/> 상수,{" "}
                        <InlineMath math='\dot\theta_d = 0'/>): 이때{" "}
                        <InlineMath math='\dot\theta_e = \dot\theta_d - \dot\theta = -K_p\theta_e'/>가 되어, 위에서
                        본 1차 error dynamics와 같다. time constant <InlineMath math='1/K_p'/>로 지수적으로 줄어들고,
                        overshoot와 steady-state error가 없으며, <InlineMath math='K_p'/>가 클수록 빠르다.</li>
                    <li><strong>Ramp 기준</strong> (<InlineMath math='\theta_d(t) = ct'/>): 이번에는{" "}
                        <InlineMath math='\dot\theta_e = c - K_p\theta_e'/>다.{" "}
                        <InlineMath math='\dot\theta_e = 0'/>으로 놓으면 equilibrium point가{" "}
                        <InlineMath math='\theta_e = c/K_p'/>임을 알 수 있고, 선형 ODE를 끝까지 풀면:</li>
                </ol>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\theta_e(t) = \\frac{c}{K_p} + \\Big(\\theta_e(0) - \\frac{c}{K_p}\\Big)e^{-K_p t}
                \\;\\xrightarrow{\\,t\\to\\infty\\,}\\; \\frac{c}{K_p}`}/>
            </div>
            <T
                en={<p>
                    P control follows a moving target with a constant lag <InlineMath math='c/K_p'/>. To remove it,
                    add an integral term, <strong>PI control</strong>:
                </p>}
                ko={<p>
                    P 제어는 일정한 속도로 움직이는 목표를 <InlineMath math='c/K_p'/>만큼 뒤처진 채 따라간다. 이 steady-state
                    error를 없애려면 적분 항을 추가한 <strong>PI 제어</strong>를 쓴다:
                </p>}
            />
            <BlockMath math={`\\dot\\theta(t) = K_p\\theta_e(t) + K_i \\int_0^t \\theta_e(\\mathrm{t})\\,d\\mathrm{t}`}/>
            <T
                en={<ol className="list-decimal pl-6 space-y-2">
                    <li>Insert into <InlineMath math='\dot\theta_e = \dot\theta_d - \dot\theta'/>:{" "}
                        <InlineMath math='\dot\theta_e + K_p\theta_e + K_i\int\theta_e = \dot\theta_d = c'/>.</li>
                    <li>Differentiate once to remove the integral (and the constant{" "}
                        <InlineMath math='c'/>):{" "}
                        <InlineMath math='\ddot\theta_e + K_p\dot\theta_e + K_i\theta_e = 0'/>. This is second-order
                        and homogeneous, so any constant reference velocity now gives an error that goes to zero.</li>
                    <li>Match the standard form:{" "}
                        <InlineMath math='\omega_n = \sqrt{K_i}'/>,{" "}
                        <InlineMath math='\zeta = K_p / (2\sqrt{K_i})'/>. Both roots have negative real part if and only
                        if <InlineMath math='K_p > 0'/> and <InlineMath math='K_i > 0'/>.</li>
                </ol>}
                ko={<ol className="list-decimal pl-6 space-y-2">
                    <li><InlineMath math='\dot\theta_e = \dot\theta_d - \dot\theta'/>에 넣으면{" "}
                        <InlineMath math='\dot\theta_e + K_p\theta_e + K_i\int\theta_e = \dot\theta_d = c'/>가 된다.</li>
                    <li>양변을 한 번 미분하면 적분과 상수 <InlineMath math='c'/>가 없어지고 2차 homogeneous equation{" "}
                        <InlineMath math='\ddot\theta_e + K_p\dot\theta_e + K_i\theta_e = 0'/>이 남는다. 기준 속도가
                        상수이면 그 값과 관계없이 오차는 0으로 간다.</li>
                    <li>standard form과 맞춰 보면 <InlineMath math='\omega_n = \sqrt{K_i}'/>,{" "}
                        <InlineMath math='\zeta = K_p / (2\sqrt{K_i})'/>이다. 두 근의 실수부가 모두 음수가 되는
                        필요충분조건은 <InlineMath math='K_p > 0'/>, <InlineMath math='K_i > 0'/>이다.</li>
                </ol>}
            />
            <T
                en={<p>
                    Fixing <InlineMath math='K_p'/> and increasing <InlineMath math='K_i'/> from zero traces a{" "}
                    <strong>root locus</strong>. At <InlineMath math='K_i = 0'/> the roots sit at{" "}
                    <InlineMath math='0'/> and <InlineMath math='-K_p'/>; as <InlineMath math='K_i'/> grows they
                    slide toward each other, meet at <InlineMath math='-K_p/2'/> when{" "}
                    <InlineMath math='K_i = K_p^2/4'/> (critical damping), then split vertically into a complex pair
                    whose real part stays <InlineMath math='-K_p/2'/>. Increasing <InlineMath math='K_i'/> beyond
                    the critical value adds overshoot without faster settling. Finally, if the reference velocity is known,
                    it can be fed forward so that the feedback does not have to produce it:
                </p>}
                ko={<p>
                    <InlineMath math='K_p'/>를 고정하고 <InlineMath math='K_i'/>를 0에서부터 키우면 근이 움직이는
                    길, 즉 <strong>root locus</strong>가 그려진다. <InlineMath math='K_i = 0'/>일 때 근은{" "}
                    <InlineMath math='0'/>과 <InlineMath math='-K_p'/>에 있다가, <InlineMath math='K_i'/>가 커지면
                    서로 가까워져 <InlineMath math='K_i = K_p^2/4'/>에서 <InlineMath math='-K_p/2'/>에 만난다
                    (critical damping). 그보다 커지면 실수부 <InlineMath math='-K_p/2'/>를 유지한 채 위아래로 갈라져
                    복소쌍이 된다. 즉 임계값을 넘긴 <InlineMath math='K_i'/>는 settling time을 더 줄이지 못하고
                    overshoot만 키운다. 마지막으로, 기준 속도를 미리 알고 있다면 오차가 쌓이기를
                    기다릴 필요 없이 feedforward로 직접 넣어 주는 편이 낫다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\dot\\theta(t) = \\dot\\theta_d(t) + K_p\\theta_e(t) + K_i\\int_0^t \\theta_e(\\mathrm{t})\\,d\\mathrm{t}`}/>
            </div>
            <VelocityControlSim/>
            <T
                en={<p>
                    The same laws apply to an <InlineMath math='n'/>-joint robot in vector form with{" "}
                    <InlineMath math='K_p = k_p I'/>, <InlineMath math='K_i = k_i I'/>. In <strong>task
                    space</strong>, with the desired end-effector twist <InlineMath math='\mathcal{V}_d'/> given in
                    the frame of the <em>desired</em> configuration <InlineMath math='X_d'/>, the same controller
                    reads
                </p>}
                ko={<p>
                    <InlineMath math='n'/>관절 로봇에서는 <InlineMath math='K_p = k_p I'/>,{" "}
                    <InlineMath math='K_i = k_i I'/>로 두고 전부 벡터로 확장하면 된다. <strong>Task space</strong>
                    에서도 같은 구조가 성립한다. 원하는 end-effector twist <InlineMath math='\mathcal{V}_d'/>가{" "}
                    <em>목표</em> configuration <InlineMath math='X_d'/>의 frame 기준으로 주어졌다고 하면:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\mathcal{V}_b(t) = [\\mathrm{Ad}_{X^{-1}X_d}]\\,\\mathcal{V}_d(t)
                + K_p X_e(t) + K_i \\int_0^t X_e(\\mathrm{t})\\,d\\mathrm{t},
                \\qquad [X_e] = \\log(X^{-1}X_d)`}/>
            </div>
            <T
                en={<p>
                    This uses two tools from Chapter 3. The matrix log turns the configuration error{" "}
                    <InlineMath math='X^{-1}X_d'/> into a twist <InlineMath math='X_e'/> that points from the current
                    to the desired pose, and the adjoint re-expresses <InlineMath math='\mathcal{V}_d'/> in the
                    actual body frame. Joint commands then come from{" "}
                    <InlineMath math='\dot\theta = J_b^\dagger(\theta)\mathcal{V}_b'/>.
                </p>}
                ko={<p>
                    여기에는 3장의 도구 두 가지가 쓰인다. 행렬 log는 configuration 오차{" "}
                    <InlineMath math='X^{-1}X_d'/>를 현재 자세에서 목표 자세로 향하는 twist{" "}
                    <InlineMath math='X_e'/>로 바꿔 주고, adjoint는 <InlineMath math='\mathcal{V}_d'/>를 실제 body
                    frame 기준으로 바꿔 쓴다. 관절 명령은{" "}
                    <InlineMath math='\dot\theta = J_b^\dagger(\theta)\mathcal{V}_b'/>로 얻는다.
                </p>}
            />

            <T en={<h2>Motion Control with Torque Inputs</h2>} ko={<h2>토크 입력 Motion Control</h2>}/>
            <T
                en={<p>
                    Most robots are not ideal velocity sources, so the controller must command <strong>torques</strong>{" "}
                    and take the dynamics into account. The example in this section is a single link rotating in a
                    vertical plane:
                </p>}
                ko={<p>
                    하지만 대부분의 로봇은 이상적인 velocity source가 아니다. 제어기는 <strong>토크</strong>를 명령해야 하고,
                    dynamics도 고려해야 한다. 이 절에서는 수직 평면에서 회전하는 링크 하나를 예로 든다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\tau = M\\ddot\\theta + mgr\\cos\\theta + b\\dot\\theta`}/>
            </div>
            <T
                en={<p>
                    with inertia <InlineMath math='M = 0.5\ \mathrm{kg\,m^2}'/> about the joint, mass{" "}
                    <InlineMath math='m = 1\ \mathrm{kg}'/> at distance <InlineMath math='r = 0.1\ \mathrm{m}'/>,
                    viscous friction <InlineMath math='b = 0.1\ \mathrm{N\,m\,s/rad}'/>. Here{" "}
                    <InlineMath math='\theta = 0'/> is the horizontal, where gravity's torque{" "}
                    <InlineMath math='mgr\cos\theta \approx 0.98\ \mathrm{N\,m}'/> is largest.
                </p>}
                ko={<p>
                    관절 기준 관성은 <InlineMath math='M = 0.5\ \mathrm{kg\,m^2}'/>, 질량{" "}
                    <InlineMath math='m = 1\ \mathrm{kg}'/>이 거리 <InlineMath math='r = 0.1\ \mathrm{m}'/>에 있고,
                    viscous friction은 <InlineMath math='b = 0.1\ \mathrm{N\,m\,s/rad}'/>다.{" "}
                    <InlineMath math='\theta = 0'/>이 수평 자세이고, 이때 중력 토크가{" "}
                    <InlineMath math='mgr\cos\theta \approx 0.98\ \mathrm{N\,m}'/>로 가장 크다.
                </p>}
            />
            <T en={<h3>PD control and steady-state error</h3>} ko={<h3>PD 제어와 steady-state error</h3>}/>
            <BlockMath math={`\\tau = K_p\\theta_e + K_d\\dot\\theta_e`}/>
            <T
                en={<ol className="list-decimal pl-6 space-y-2">
                    <li>Take a setpoint (<InlineMath math='\dot\theta_d = \ddot\theta_d = 0'/>, so{" "}
                        <InlineMath math='\dot\theta_e = -\dot\theta'/>,{" "}
                        <InlineMath math='\ddot\theta_e = -\ddot\theta'/>) and first ignore gravity ({" "}
                        <InlineMath math='g = 0'/>, the link moves in a horizontal plane). Substituting the control
                        law into the dynamics:
                        <div className="overflow-x-auto">
                            <BlockMath math={`M\\ddot\\theta_e + (b + K_d)\\dot\\theta_e + K_p\\theta_e = 0`}/>
                        </div>
                        This is linear and second order. Matching the standard form:{" "}
                        <InlineMath math='\omega_n = \sqrt{K_p/M}'/>,{" "}
                        <InlineMath math='\zeta = (b + K_d)/(2\sqrt{K_p M})'/>. Stable iff{" "}
                        <InlineMath math='K_p > 0'/> and <InlineMath math='b + K_d > 0'/>;{" "}
                        <InlineMath math='K_p'/> sets the speed, <InlineMath math='K_d'/> tunes the damping
                        independently.</li>
                    <li>Now add gravity back and find where the arm comes to rest. Set{" "}
                        <InlineMath math='\ddot\theta = \dot\theta = 0'/> in the closed loop{" "}
                        <InlineMath math='K_p\theta_e + K_d\dot\theta_e = M\ddot\theta + mgr\cos\theta + b\dot\theta'/>:
                        <div className="overflow-x-auto">
                            <BlockMath math={`K_p\\,\\theta_e = mgr\\cos\\theta`}/>
                        </div>
                        The spring force of the P term must hold the arm against gravity, so the error cannot be
                        zero. At <InlineMath math='\theta_d = 0'/> the residual is{" "}
                        <InlineMath math='\theta_e \approx mgr/K_p'/>: a larger <InlineMath math='K_p'/> reduces
                        it but never removes it, and a stiff arm is dangerous around people.</li>
                </ol>}
                ko={<ol className="list-decimal pl-6 space-y-2">
                    <li>Setpoint를 놓고 (<InlineMath math='\dot\theta_d = \ddot\theta_d = 0'/>이므로{" "}
                        <InlineMath math='\dot\theta_e = -\dot\theta'/>,{" "}
                        <InlineMath math='\ddot\theta_e = -\ddot\theta'/>) 우선 중력이 없는 경우부터 본다 (
                        <InlineMath math='g = 0'/>, 링크가 수평면에서 도는 상황). control law를 dynamics에 대입하면:
                        <div className="overflow-x-auto">
                            <BlockMath math={`M\\ddot\\theta_e + (b + K_d)\\dot\\theta_e + K_p\\theta_e = 0`}/>
                        </div>
                        선형 2차식이다. standard form과 맞춰 보면 <InlineMath math='\omega_n = \sqrt{K_p/M}'/>,{" "}
                        <InlineMath math='\zeta = (b + K_d)/(2\sqrt{K_p M})'/>이다. 안정 조건은{" "}
                        <InlineMath math='K_p > 0'/>과 <InlineMath math='b + K_d > 0'/>이고,{" "}
                        <InlineMath math='K_p'/>로 응답 속도를, <InlineMath math='K_d'/>로 damping을 따로 맞출 수
                        있다.</li>
                    <li>이제 중력을 다시 넣고 팔이 어디에서 멈추는지 구한다. closed-loop 식{" "}
                        <InlineMath math='K_p\theta_e + K_d\dot\theta_e = M\ddot\theta + mgr\cos\theta + b\dot\theta'/>에{" "}
                        <InlineMath math='\ddot\theta = \dot\theta = 0'/>을 넣으면:
                        <div className="overflow-x-auto">
                            <BlockMath math={`K_p\\,\\theta_e = mgr\\cos\\theta`}/>
                        </div>
                        P 항이 스프링처럼 중력을 떠받쳐야 하므로 오차가 0이 될 수 없다.{" "}
                        <InlineMath math='\theta_d = 0'/>이면 steady-state error는 대략{" "}
                        <InlineMath math='\theta_e \approx mgr/K_p'/>다. <InlineMath math='K_p'/>를 키우면 줄어들지만
                        완전히 사라지지는 않고, 그만큼 팔의 stiffness가 커져 사람 곁에서 쓰기에는 위험하다.</li>
                </ol>}
            />
            <T en={<h3>PID control</h3>} ko={<h3>PID 제어</h3>}/>
            <BlockMath math={`\\tau = K_p\\theta_e + K_i\\int_0^t \\theta_e(\\mathrm{t})\\,d\\mathrm{t} + K_d\\dot\\theta_e`}/>
            <T
                en={<ol className="list-decimal pl-6 space-y-2">
                    <li>When the arm is at rest the P and D terms stop changing, but the <strong>integral keeps
                        growing</strong> as long as any error remains. The arm settles
                        at <InlineMath math='\theta_e = 0'/> once the integral supplies the full gravity
                        torque <InlineMath math='mgr\cos\theta_d'/>.</li>
                    <li>Near the setpoint (constant gravity torque), substitute and differentiate once to remove the
                        integral:
                        <div className="overflow-x-auto">
                            <BlockMath math={`M\\theta_e^{(3)} + (b + K_d)\\ddot\\theta_e + K_p\\dot\\theta_e + K_i\\theta_e = 0`}/>
                        </div></li>
                    <li>A cubic <InlineMath math='Ms^3 + (b+K_d)s^2 + K_p s + K_i'/> has all roots in the left half
                        plane iff (Routh's criterion) all coefficients are positive and the product of the middle
                        two exceeds the product of the outer two:
                        <div className="overflow-x-auto">
                            <BlockMath math={`\\frac{(b + K_d)K_p}{M} > K_i > 0`}/>
                        </div>
                        So the other gains limit how large the integral gain can be. If{" "}
                        <InlineMath math='K_i'/> exceeds the bound, the arm oscillates with growing amplitude. You can
                        try this in the simulator below.</li>
                </ol>}
                ko={<ol className="list-decimal pl-6 space-y-2">
                    <li>정지 평형에서는 P 항도 D 항도 더 변하지 않지만, <strong>적분 항은 오차가 남아 있는 한 계속
                        쌓인다</strong>. 적분 항이 중력 토크 <InlineMath math='mgr\cos\theta_d'/>를 모두 감당할 만큼
                        쌓이면 <InlineMath math='\theta_e = 0'/>에서 평형을 이룬다.</li>
                    <li>Setpoint 근방(중력 토크가 상수)에서 control law를 대입하고 한 번 미분해 적분을 없애면:
                        <div className="overflow-x-auto">
                            <BlockMath math={`M\\theta_e^{(3)} + (b + K_d)\\ddot\\theta_e + K_p\\dot\\theta_e + K_i\\theta_e = 0`}/>
                        </div></li>
                    <li>3차식 <InlineMath math='Ms^3 + (b+K_d)s^2 + K_p s + K_i'/>의 근이 전부 left half-plane에 있으려면
                        (Routh's criterion) 모든 계수가 양수이고, 가운데 두 계수의 곱이 양 끝 두 계수의 곱보다 커야 한다:
                        <div className="overflow-x-auto">
                            <BlockMath math={`\\frac{(b + K_d)K_p}{M} > K_i > 0`}/>
                        </div>
                        즉 적분 gain은 다른 gain들이 정하는 한계 안에서만 키울 수 있다. <InlineMath math='K_i'/>가 이 한계를 넘으면 팔은 점점 크게 진동한다. 아래
                        시뮬레이터에서 확인할 수 있다.</li>
                </ol>}
            />
            <T en={<h3>Feedforward and computed torque</h3>} ko={<h3>Feedforward와 computed torque</h3>}/>
            <T
                en={<p>
                    If we have a model <InlineMath math='\tilde M(\theta)'/>,{" "}
                    <InlineMath math='\tilde h(\theta, \dot\theta)'/> of the dynamics{" "}
                    <InlineMath math='\tau = M(\theta)\ddot\theta + h(\theta,\dot\theta)'/>, we can compute the
                    torque a trajectory needs and apply it directly,{" "}
                    <InlineMath math='\tau(t) = \tilde M(\theta_d)\ddot\theta_d + \tilde h(\theta_d, \dot\theta_d)'/>.
                    But feedforward alone cannot detect errors in its own model, so tracking errors can keep accumulating.{" "}
                    <strong>Computed torque control</strong> combines feedforward and feedback. It is derived in three
                    steps:
                </p>}
                ko={<p>
                    dynamics <InlineMath math='\tau = M(\theta)\ddot\theta + h(\theta,\dot\theta)'/>의 모델{" "}
                    <InlineMath math='\tilde M(\theta)'/>, <InlineMath math='\tilde h(\theta, \dot\theta)'/>를 갖고
                    있다면, trajectory에 필요한 토크{" "}
                    <InlineMath math='\tau(t) = \tilde M(\theta_d)\ddot\theta_d + \tilde h(\theta_d, \dot\theta_d)'/>를
                    미리 계산해 그대로 낼 수 있다. 그러나 feedforward만으로는 모델이 틀렸는지 알 수 없어서 tracking error가
                    계속 쌓일 수 있다. <strong>Computed torque control</strong>은 feedforward와 feedback을 결합한 방법으로,
                    세 단계로 유도된다:
                </p>}
            />
            <T
                en={<ol className="list-decimal pl-6 space-y-2">
                    <li><strong>Choose the acceleration you want.</strong> If we could command{" "}
                        <InlineMath math='\ddot\theta'/> directly, picking
                        <div className="overflow-x-auto">
                            <BlockMath math={`\\ddot\\theta = \\ddot\\theta_d + K_p\\theta_e + K_i\\int\\theta_e + K_d\\dot\\theta_e`}/>
                        </div>
                        would make the error obey{" "}
                        <InlineMath math='\ddot\theta_e + K_d\dot\theta_e + K_p\theta_e + K_i\int\theta_e = 0'/>:
                        linear and homogeneous, with gains we choose.</li>
                    <li><strong>Use the model to find the torque for that acceleration.</strong> Substitute the commanded acceleration
                        into the dynamics model:
                        <div className="overflow-x-auto">
                            <BlockMath math={`\\tau = \\tilde M(\\theta)\\Big(\\ddot\\theta_d + K_p\\theta_e + K_i\\int\\theta_e + K_d\\dot\\theta_e\\Big) + \\tilde h(\\theta, \\dot\\theta)`}/>
                        </div>
                        The model terms are evaluated at the <em>actual</em> state, not the desired one, because the
                        nonlinearities to cancel are the ones at the robot's current state.</li>
                    <li><strong>Check the result.</strong> If the model is exact ({" "}
                        <InlineMath math='\tilde M = M'/>, <InlineMath math='\tilde h = h'/>), equating this{" "}
                        <InlineMath math='\tau'/> with the true dynamics cancels{" "}
                        <InlineMath math='\tilde h'/> against <InlineMath math='h'/> and{" "}
                        <InlineMath math='\tilde M'/> against <InlineMath math='M'/>, leaving the linear
                        error dynamics of step 1. Feedforward does most of the tracking and feedback only corrects
                        model error, so its gains need not be high.</li>
                </ol>}
                ko={<ol className="list-decimal pl-6 space-y-2">
                    <li><strong>원하는 가속도부터 고른다.</strong> 만약 <InlineMath math='\ddot\theta'/>를 직접
                        명령할 수 있다면,
                        <div className="overflow-x-auto">
                            <BlockMath math={`\\ddot\\theta = \\ddot\\theta_d + K_p\\theta_e + K_i\\int\\theta_e + K_d\\dot\\theta_e`}/>
                        </div>
                        로 두면 오차는{" "}
                        <InlineMath math='\ddot\theta_e + K_d\dot\theta_e + K_p\theta_e + K_i\int\theta_e = 0'/>을
                        따른다. linear homogeneous equation이고, gain은 원하는 대로 정할 수 있다.</li>
                    <li><strong>그 가속도를 내는 데 필요한 토크를 모델로 계산한다.</strong> 명령 가속도를 dynamics
                        모델에 넣으면:
                        <div className="overflow-x-auto">
                            <BlockMath math={`\\tau = \\tilde M(\\theta)\\Big(\\ddot\\theta_d + K_p\\theta_e + K_i\\int\\theta_e + K_d\\dot\\theta_e\\Big) + \\tilde h(\\theta, \\dot\\theta)`}/>
                        </div>
                        모델 항은 목표 상태가 아니라 <em>실제</em> 상태에서 계산한다. 상쇄해야 할 비선형 항은 로봇의
                        현재 상태에서 생기는 것이기 때문이다.</li>
                    <li><strong>결과를 확인한다.</strong> 모델이 정확하다면 (<InlineMath math='\tilde M = M'/>,{" "}
                        <InlineMath math='\tilde h = h'/>) 이 <InlineMath math='\tau'/>를 실제 dynamics와 같다고 놓았을 때{" "}
                        <InlineMath math='\tilde h'/>는 <InlineMath math='h'/>와,{" "}
                        <InlineMath math='\tilde M'/>은 <InlineMath math='M'/>과 상쇄되고, 1단계에서 정한 선형
                        error dynamics만 남는다. trajectory tracking은 대부분 feedforward가 맡고 feedback은 모델 오차만
                        보정하므로, feedback gain을 크게 키울 필요가 없다.</li>
                </ol>}
            />
            <TorqueControlPendulum/>
            <T en={<h3>Multi-joint robots and a stability proof</h3>} ko={<h3>다관절 로봇과 안정성 증명</h3>}/>
            <T
                en={<p>
                    For <InlineMath math='n'/> joints everything above holds with matrices:{" "}
                    <InlineMath math='\tau = \tilde M(\theta)(\ddot\theta_d + K_p\theta_e + K_i\int\theta_e + K_d\dot\theta_e) + \tilde h(\theta, \dot\theta)'/>.
                    A <strong>decentralized</strong> controller runs an independent PID per joint, fine when the
                    coupling is weak (highly geared joints, where reflected rotor inertia dominates); a{" "}
                    <strong>centralized</strong> controller uses the full <InlineMath math='M'/> and{" "}
                    <InlineMath math='h'/>, needed for fast, low-geared, human-interactive robots. An important
                    special case is <strong>PD plus gravity compensation</strong>,{" "}
                    <InlineMath math='\tau = K_p\theta_e - K_d\dot\theta + \tilde g(\theta)'/>, whose global
                    convergence follows from an energy argument:
                </p>}
                ko={<p>
                    관절이 <InlineMath math='n'/>개가 되어도 위의 내용은 행렬로 그대로 성립한다:{" "}
                    <InlineMath math='\tau = \tilde M(\theta)(\ddot\theta_d + K_p\theta_e + K_i\int\theta_e + K_d\dot\theta_e) + \tilde h(\theta, \dot\theta)'/>.
                    관절마다 독립적인 PID를 돌리는 방식을 <strong>decentralized</strong> control이라 하는데, gear ratio가 높아
                    rotor의 apparent inertia가 지배적이고 관절 사이 coupling이 약한 로봇이라면 이것으로 충분하다. 반면 빠르게
                    움직이거나 gear ratio가 낮거나 사람과 접촉하는 로봇은 온전한 <InlineMath math='M'/>과{" "}
                    <InlineMath math='h'/>를 쓰는 <strong>centralized</strong> control이 필요하다. 특별한 경우로{" "}
                    <strong>PD + gravity compensation</strong>{" "}
                    <InlineMath math='\tau = K_p\theta_e - K_d\dot\theta + \tilde g(\theta)'/>이 있다. 이 제어기가 어떤
                    초기 상태에서도 수렴한다는 것은 에너지로 증명할 수 있다:
                </p>}
            />
            <T
                en={<ol className="list-decimal pl-6 space-y-2">
                    <li>Define the virtual "error energy," kinetic plus the P-spring's potential:
                        <div className="overflow-x-auto">
                            <BlockMath math={`V = \\tfrac{1}{2}\\dot\\theta^{\\mathrm T} M(\\theta)\\dot\\theta + \\tfrac{1}{2}\\theta_e^{\\mathrm T} K_p \\theta_e`}/>
                        </div></li>
                    <li>Differentiate along trajectories (setpoint, so{" "}
                        <InlineMath math='\dot\theta_e = -\dot\theta'/>):
                        <div className="overflow-x-auto">
                            <BlockMath math={`\\dot V = \\dot\\theta^{\\mathrm T} M\\ddot\\theta + \\tfrac{1}{2}\\dot\\theta^{\\mathrm T}\\dot M\\dot\\theta - \\dot\\theta^{\\mathrm T} K_p\\theta_e`}/>
                        </div></li>
                    <li>Substitute the closed-loop dynamics{" "}
                        <InlineMath math='M\ddot\theta = K_p\theta_e - K_d\dot\theta - C\dot\theta'/> (gravity
                        cancelled by <InlineMath math='\tilde g'/>). The <InlineMath math='K_p'/> terms cancel and
                        <div className="overflow-x-auto">
                            <BlockMath math={`\\dot V = \\tfrac{1}{2}\\dot\\theta^{\\mathrm T}\\big(\\dot M - 2C\\big)\\dot\\theta - \\dot\\theta^{\\mathrm T} K_d \\dot\\theta = -\\dot\\theta^{\\mathrm T} K_d \\dot\\theta \\le 0`}/>
                        </div>
                        because <InlineMath math='\dot M - 2C'/> is skew-symmetric when{" "}
                        <InlineMath math='C(\theta, \dot\theta)'/> is built from the Christoffel symbols of Chapter 8.</li>
                    <li>Energy only decreases, and it can stop decreasing only where{" "}
                        <InlineMath math='\dot\theta = 0'/>. By the Krasovskii–LaSalle invariance principle the
                        state converges to the largest invariant set with <InlineMath math='\dot\theta \equiv 0'/>:
                        there <InlineMath math='\ddot\theta = 0'/> forces{" "}
                        <InlineMath math='K_p\theta_e = 0'/>, i.e.{" "}
                        <InlineMath math='\theta_e = 0'/>. Any starting state converges to the goal. The controller needs a gravity
                        model but not <InlineMath math='M'/> or <InlineMath math='C'/>.</li>
                </ol>}
                ko={<ol className="list-decimal pl-6 space-y-2">
                    <li>운동 에너지에 P 스프링에 저장된 에너지를 더해, 가상의 "error energy"를 정의한다:
                        <div className="overflow-x-auto">
                            <BlockMath math={`V = \\tfrac{1}{2}\\dot\\theta^{\\mathrm T} M(\\theta)\\dot\\theta + \\tfrac{1}{2}\\theta_e^{\\mathrm T} K_p \\theta_e`}/>
                        </div></li>
                    <li>시간에 대해 미분한다 (setpoint라서 <InlineMath math='\dot\theta_e = -\dot\theta'/>):
                        <div className="overflow-x-auto">
                            <BlockMath math={`\\dot V = \\dot\\theta^{\\mathrm T} M\\ddot\\theta + \\tfrac{1}{2}\\dot\\theta^{\\mathrm T}\\dot M\\dot\\theta - \\dot\\theta^{\\mathrm T} K_p\\theta_e`}/>
                        </div></li>
                    <li>Closed-loop dynamics{" "}
                        <InlineMath math='M\ddot\theta = K_p\theta_e - K_d\dot\theta - C\dot\theta'/>를 대입한다
                        (중력은 <InlineMath math='\tilde g'/>로 상쇄되었다). <InlineMath math='K_p'/> 항이 서로
                        상쇄되고,
                        <div className="overflow-x-auto">
                            <BlockMath math={`\\dot V = \\tfrac{1}{2}\\dot\\theta^{\\mathrm T}\\big(\\dot M - 2C\\big)\\dot\\theta - \\dot\\theta^{\\mathrm T} K_d \\dot\\theta = -\\dot\\theta^{\\mathrm T} K_d \\dot\\theta \\le 0`}/>
                        </div>
                        첫 항이 0인 이유는, 8장의 Christoffel symbol로{" "}
                        <InlineMath math='C(\theta, \dot\theta)'/>를 만들면 <InlineMath math='\dot M - 2C'/>가
                        skew-symmetric이 되기 때문이다.</li>
                    <li>에너지는 줄어들기만 하고, 줄어들기를 멈출 수 있는 곳은{" "}
                        <InlineMath math='\dot\theta = 0'/>뿐이다. Krasovskii–LaSalle invariance principle에 따라 상태는{" "}
                        <InlineMath math='\dot\theta \equiv 0'/>인 가장 큰 invariant set으로 수렴한다. 그 안에서는{" "}
                        <InlineMath math='\ddot\theta = 0'/>이므로 <InlineMath math='K_p\theta_e = 0'/>, 곧{" "}
                        <InlineMath math='\theta_e = 0'/>이어야 한다. 따라서 어떤 초기 상태에서 출발해도 목표로
                        수렴한다. 제어기에 필요한 모델은 중력뿐이고, <InlineMath math='M'/>과{" "}
                        <InlineMath math='C'/>는 몰라도 된다.</li>
                </ol>}
            />
            <PdGravityEnergy/>
            <T
                en={<p>
                    The task-space version of computed torque commands an end-effector acceleration with the same
                    structure, converts it to a wrench with the task-space dynamics of Chapter 8, and maps it to
                    joint torques by <InlineMath math='\tau = J^{\mathrm T}(\theta)\mathcal{F}'/>:
                </p>}
                ko={<p>
                    Task space에서의 computed torque도 구조는 같다. 같은 꼴로 end-effector 가속도를 정하고, 8장의 task space
                    dynamics로 필요한 wrench를 구한 뒤, <InlineMath math='\tau = J^{\mathrm T}(\theta)\mathcal{F}'/>로
                    관절 토크를 계산한다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\mathcal{F} = \\tilde\\Lambda(\\theta)\\Big(\\frac{d}{dt}\\big([\\mathrm{Ad}_{X^{-1}X_d}]\\mathcal{V}_d\\big) + K_p X_e + K_i\\int X_e + K_d \\mathcal{V}_e\\Big) + \\tilde\\eta(\\theta, \\mathcal{V}_b)`}/>
            </div>

            <T en={<h2>Force Control</h2>} ko={<h2>Force Control</h2>}/>
            <T
                en={<p>
                    In tasks such as polishing, deburring, or holding a constant contact pressure, the wrench itself is
                    controlled. With the end-effector pressing on the environment, the dynamics gain a term:{" "}
                    <InlineMath math='\tau = M(\theta)\ddot\theta + h(\theta,\dot\theta) + J^{\mathrm T}(\theta)\mathcal{F}_{\mathrm{tip}}'/>.
                    Force-control tasks are nearly static (the environment does not move much), so drop the
                    acceleration and velocity terms: the quasistatic balance is{" "}
                    <InlineMath math='\tau = \tilde g(\theta) + J^{\mathrm T}(\theta)\mathcal{F}_{\mathrm{tip}}'/>.
                    The practical controller adds PI feedback on the measured force error{" "}
                    <InlineMath math='\mathcal{F}_e = \mathcal{F}_d - \mathcal{F}_{\mathrm{tip}}'/> and, because
                    force sensors are noisy and pure force control drifts, <strong>velocity damping</strong>:
                </p>}
                ko={<p>
                    연마, 디버링, 일정한 접촉 압력 유지 같은 작업에서는 wrench를 직접 제어한다. End-effector가 환경을
                    누르고 있으면 dynamics에 접촉 항이 더해져{" "}
                    <InlineMath math='\tau = M(\theta)\ddot\theta + h(\theta,\dot\theta) + J^{\mathrm T}(\theta)\mathcal{F}_{\mathrm{tip}}'/>이
                    된다. force control 작업에서 로봇은 거의 움직이지 않으므로 가속도·속도 항을 무시하면 quasistatic balance{" "}
                    <InlineMath math='\tau = \tilde g(\theta) + J^{\mathrm T}(\theta)\mathcal{F}_{\mathrm{tip}}'/>만
                    남는다. 실제 제어기에는 두 가지를 더한다. 측정한 힘 오차{" "}
                    <InlineMath math='\mathcal{F}_e = \mathcal{F}_d - \mathcal{F}_{\mathrm{tip}}'/>에 대한 PI
                    feedback, 그리고 힘 센서의 noise와 drift 때문에 필요한 <strong>속도 damping</strong>이다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\tau = \\tilde g(\\theta) + J^{\\mathrm T}(\\theta)\\Big(\\mathcal{F}_d + K_{fp}\\mathcal{F}_e + K_{fi}\\int \\mathcal{F}_e\\,dt - K_{\\mathrm{damp}}\\mathcal{V}\\Big)`}/>
            </div>
            <T
                en={<p>
                    Gravity compensation carries the weight of the arm, and the feedforward{" "}
                    <InlineMath math='\mathcal{F}_d'/> supplies most of the force. PI corrects the measured error, with
                    the integrator absorbing unmodeled effects such as friction. The damping term limits the velocity so
                    that the arm does not accelerate away if contact is lost. The figure below compares feedforward alone
                    with feedforward plus PI.
                </p>}
                ko={<p>
                    gravity compensation <InlineMath math='\tilde g(\theta)'/>는 팔 자체의 무게를 떠받친다. Feedforward{" "}
                    <InlineMath math='\mathcal{F}_d'/>는 필요한 힘의 대부분을 만든다. PI는 센서로 측정한 오차를
                    보정하며, 마찰처럼 모델에 없는 효과는 적분기가 흡수한다. Damping 항은 속도를 줄여, 접촉이 끊겼을 때
                    팔이 튀어 나가지 않게 한다. 아래에서
                    feedforward만 썼을 때와 PI를 더했을 때의 차이를 직접 확인할 수 있다.
                </p>}
            />
            <ForceControlSim/>

            <T en={<h2>Hybrid Motion–Force Control</h2>} ko={<h2>Hybrid Motion–Force Control</h2>}/>
            <T
                en={<p>
                    Erasing a whiteboard needs both at once: force <em>into</em> the board, motion <em>along</em>{" "}
                    it. Rigid contact imposes <InlineMath math='k'/> <strong>natural constraints</strong> on the
                    twist, written as a Pfaffian constraint <InlineMath math='A(\theta)\mathcal{V} = 0'/>, and dual
                    constraints on the wrench (a frictionless board cannot drag the eraser sideways).
                    The task then supplies <strong>artificial constraints</strong>: the controller chooses the{" "}
                    <InlineMath math='n - k'/> free motion directions and the <InlineMath math='k'/> constrained
                    force components. For the eraser: velocity into the board is zero (natural), sliding velocity is
                    the commanded pattern (artificial), pressing force is 5 N (artificial), sideways friction force
                    is zero (natural).
                </p>}
                ko={<p>
                    화이트보드 지우기는 두 가지를 동시에 요구한다. 보드 <em>안쪽으로는</em> 힘을,{" "}
                    <em>표면을 따라서는</em> 움직임을 제어해야 한다. 강체 접촉은 twist에 <InlineMath math='k'/>개의{" "}
                    <strong>natural constraint</strong>를 Pfaffian 형태{" "}
                    <InlineMath math='A(\theta)\mathcal{V} = 0'/>으로 부과하고, wrench에는 이에 대응하는 제약을
                    부과한다. 마찰이 없는 보드는 지우개를 옆으로 끌 수 없다. 여기에 작업이 정하는{" "}
                    <strong>artificial constraint</strong>가 더해진다. 제어기는 <InlineMath math='n - k'/>개의 자유
                    운동 방향과 <InlineMath math='k'/>개의 힘 성분을 골라 명령한다. 지우개의 경우 보드 안쪽
                    방향의 속도는 0이고(natural), 표면을 따라 미끄러지는 속도는 우리가 정한다(artificial). 누르는 힘은 예를
                    들어 5 N으로 정하고(artificial), 옆 방향 마찰력은 0이다(natural).
                </p>}
            />
            <T
                en={<p>
                    The commanded torque has to be split so that the motion part does not interfere with the force part. The
                    projection from Chapter 8's constrained dynamics does this. It is derived in three steps:
                </p>}
                ko={<p>
                    명령 토크는 motion 성분과 force 성분이 서로 간섭하지 않게 나누어야 한다. 이때 8장의 constrained
                    dynamics에서 나온 projection을 쓴다. 유도는 세 단계다:
                </p>}
            />
            <T
                en={<ol className="list-decimal pl-6 space-y-2">
                    <li>With constraints, the dynamics carry Lagrange multipliers{" "}
                        <InlineMath math='\lambda \in \mathbb{R}^k'/> (the contact forces):{" "}
                        <InlineMath math='\tau = M\ddot\theta + h + A^{\mathrm T}\lambda'/>, together with{" "}
                        <InlineMath math='A\dot\theta = 0'/> (here <InlineMath math='A'/> acts on joint rates).</li>
                    <li>Differentiate the constraint (<InlineMath math='A\ddot\theta = -\dot A\dot\theta'/>),
                        substitute <InlineMath math='\ddot\theta'/> from the dynamics, and solve for{" "}
                        <InlineMath math='\lambda'/>: a closed-form function of{" "}
                        <InlineMath math='(\theta, \dot\theta, \tau)'/> through the invertible matrix{" "}
                        <InlineMath math='A M^{-1} A^{\mathrm T}'/>. The contact force is
                        determined by the state and the commanded torque.</li>
                    <li>Define the <strong>projection</strong>
                        <div className="overflow-x-auto">
                            <BlockMath math={`P = I - A^{\\mathrm T}\\big(A M^{-1} A^{\\mathrm T}\\big)^{-1} A M^{-1}`}/>
                        </div>
                        <InlineMath math='P\tau'/> is the part of a torque that moves the robot along the
                        constraints; <InlineMath math='(I - P)\tau'/> is the part that only presses against them.
                        These correspond to the motion part and the force part of the task.</li>
                </ol>}
                ko={<ol className="list-decimal pl-6 space-y-2">
                    <li>제약이 있으면 dynamics에 Lagrange multiplier{" "}
                        <InlineMath math='\lambda \in \mathbb{R}^k'/>(접촉력)가 더해져{" "}
                        <InlineMath math='\tau = M\ddot\theta + h + A^{\mathrm T}\lambda'/>,{" "}
                        <InlineMath math='A\dot\theta = 0'/>이 된다. 여기서 <InlineMath math='A'/>는 관절 속도에
                        곱해지는 행렬이다.</li>
                    <li>제약식을 미분하고 (<InlineMath math='A\ddot\theta = -\dot A\dot\theta'/>) dynamics에서 얻은{" "}
                        <InlineMath math='\ddot\theta'/>를 대입하면 <InlineMath math='\lambda'/>를 구할 수 있다.{" "}
                        <InlineMath math='A M^{-1} A^{\mathrm T}'/>가 invertible이므로 <InlineMath math='\lambda'/>는{" "}
                        <InlineMath math='(\theta, \dot\theta, \tau)'/>의 함수로 정해진다. 즉 접촉력은 현재 상태와
                        명령 토크로 결정된다.</li>
                    <li>이제 <strong>projection</strong>을 정의한다:
                        <div className="overflow-x-auto">
                            <BlockMath math={`P = I - A^{\\mathrm T}\\big(A M^{-1} A^{\\mathrm T}\\big)^{-1} A M^{-1}`}/>
                        </div>
                        <InlineMath math='P\tau'/>는 토크 가운데 제약을 따라 로봇을 실제로 움직이는 성분이고,{" "}
                        <InlineMath math='(I - P)\tau'/>는 제약면을 누르기만 하는 성분이다. 각각 작업의 motion 부분과
                        force 부분에 대응한다.</li>
                </ol>}
            />
            <T
                en={<p>
                    The hybrid controller is the sum of the motion controller and the force controller, each passed through
                    its own projection. The model of the Coriolis and gravity terms{" "}
                    <InlineMath math='\tilde h(\theta, \dot\theta)'/> is taken out of both and added once:
                </p>}
                ko={<p>
                    Hybrid 제어기는 앞에서 만든 motion controller와 force controller에 각각의 projection을 적용해 더한 것이다.
                    Coriolis 항과 중력 항의 모델 <InlineMath math='\tilde h(\theta, \dot\theta)'/>는 두 제어기에서
                    빼내어 한 번만 더한다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\tau = P(\\theta)\\,\\tau_{\\mathrm{motion}} + \\big(I - P(\\theta)\\big)\\,\\tau_{\\mathrm{force}} + \\tilde h(\\theta, \\dot\\theta)`}/>
            </div>
            <EraserHybrid/>

            <T en={<h2>Impedance Control</h2>} ko={<h2>Impedance Control</h2>}/>
            <T
                en={<p>
                    Instead of commanding a motion <em>or</em> a force, command a <strong>relationship</strong>{" "}
                    between them: behave like a chosen mass-spring-damper. For one degree of freedom the target
                    behavior is
                </p>}
                ko={<p>
                    움직임이나 힘 중 하나를 명령하는 대신, 둘 사이의 <strong>관계</strong>를 명령할 수도 있다.
                    로봇이 지정한 mass-spring-damper처럼 움직이게 하는 것이다. 1-DoF에서 목표 거동은 다음과 같다:
                </p>}
            />
            <BlockMath math={`M\\ddot x + B\\dot x + Kx = f_{\\mathrm{ext}}`}/>
            <T
                en={<p>
                    Taking the Laplace transform gives <InlineMath math='F(s) = Z(s)X(s)'/> with{" "}
                    <InlineMath math='Z(s) = Ms^2 + Bs + K'/>. The <strong>impedance</strong>{" "}
                    <InlineMath math='Z(s)'/> measures how much force a motion produces, and its inverse is the{" "}
                    <strong>admittance</strong> <InlineMath math='Y(s) = Z^{-1}(s)'/>. A good motion controller is a
                    high-impedance robot (motions barely disturbed by forces); a good force controller is a
                    low-impedance one (forces barely disturbed by motions). Impedance control can choose any behavior
                    in between. There are two ways to implement it:
                </p>}
                ko={<p>
                    이 식을 Laplace 변환하면 <InlineMath math='F(s) = Z(s)X(s)'/>,{" "}
                    <InlineMath math='Z(s) = Ms^2 + Bs + K'/>가 된다. <strong>Impedance</strong>{" "}
                    <InlineMath math='Z(s)'/>는 움직임이 얼마나 큰 힘을 만들어 내는지를 나타낸다. 그 역수가 <strong>admittance</strong>{" "}
                    <InlineMath math='Y(s) = Z^{-1}(s)'/>다. Motion control이 잘 되는 로봇은 impedance가 높아서 외부
                    힘을 받아도 움직임이 거의 바뀌지 않는다. Force control이 잘 되는 로봇은 impedance가 낮아서 움직여도 힘이
                    거의 바뀌지 않는다. Impedance control에서는 그 사이의 원하는 특성을 고를 수 있다. 구현 방식은 두
                    가지다:
                </p>}
            />
            <T
                en={<ul className="list-disc pl-6 space-y-1">
                    <li><strong>Impedance-controlled</strong>: sense the motion{" "}
                        (<InlineMath math='x, \dot x, \ddot x'/>), command the force. The control law cancels the
                        robot's own dynamics and substitutes the virtual ones:
                        <div className="overflow-x-auto">
                            <BlockMath math={`\\tau = J^{\\mathrm T}(\\theta)\\Big(\\tilde\\Lambda(\\theta)\\ddot x + \\tilde\\eta(\\theta,\\dot x) - \\big(M\\ddot x + B\\dot x + Kx\\big)\\Big)`}/>
                        </div>
                        Measuring <InlineMath math='\ddot x'/> is noisy, so often <InlineMath math='M'/> is simply
                        left as the robot's own (uncancelled) inertia. Renders <em>soft</em> environments well;
                        rendering a stiff wall demands huge force gains from small motions.</li>
                    <li><strong>Admittance-controlled</strong>: sense the force <InlineMath math='f_{\mathrm{ext}}'/>{" "}
                        with a wrist sensor, command the motion that the virtual dynamics would perform:{" "}
                        <InlineMath math='\ddot x_d = M^{-1}(f_{\mathrm{ext}} - B\dot x - Kx)'/>, then track it with
                        inverse dynamics ({" "}
                        <InlineMath math='\ddot\theta_d = J^\dagger(\ddot x_d - \dot J\dot\theta)'/>). Renders{" "}
                        <em>stiff</em> environments well (especially with high gearing); a low virtual mass is the
                        hard case, since small forces demand large accelerations.</li>
                </ul>}
                ko={<ul className="list-disc pl-6 space-y-1">
                    <li><strong>Impedance-controlled 로봇</strong>: 움직임(<InlineMath math='x, \dot x, \ddot x'/>)을 재고,
                        힘을 명령한다. control law는 로봇 자신의 dynamics를 상쇄하고 virtual dynamics로 바꾼다:
                        <div className="overflow-x-auto">
                            <BlockMath math={`\\tau = J^{\\mathrm T}(\\theta)\\Big(\\tilde\\Lambda(\\theta)\\ddot x + \\tilde\\eta(\\theta,\\dot x) - \\big(M\\ddot x + B\\dot x + Kx\\big)\\Big)`}/>
                        </div>
                        <InlineMath math='\ddot x'/> 측정에는 noise가 많아서, <InlineMath math='M'/>은 지우지 않고
                        로봇 자신의 관성을 그대로 두는 경우가 많다. <em>soft</em> 환경을 render하는 데는 적합하지만,
                        stiff한 벽을 render하려면 아주 작은 움직임에서 아주 큰 힘을 만들어야 해서 어렵다.</li>
                    <li><strong>Admittance-controlled 로봇</strong>: 손목 센서로 힘{" "}
                        <InlineMath math='f_{\mathrm{ext}}'/>을 재고, virtual dynamics가 그 힘을 받았을 때의 움직임을 명령한다:{" "}
                        <InlineMath math='\ddot x_d = M^{-1}(f_{\mathrm{ext}} - B\dot x - Kx)'/>. 이 가속도는
                        inverse dynamics로 tracking한다 (<InlineMath math='\ddot\theta_d = J^\dagger(\ddot x_d - \dot J\dot\theta)'/>).
                        gear ratio가 높은 로봇에서 <em>stiff</em> 환경을 render하는 데 적합하다. 반대로 가벼운 virtual mass가
                        어려운 경우인데, 작은 힘에도 큰 가속도를 내야 하기 때문이다.</li>
                </ul>}
            />
            <ImpedanceSandbox/>

            <T en={<h2>Low-Level Joint Force/Torque Control and Other Topics</h2>} ko={<h2>Low-Level Joint Force/Torque Control과 기타 주제</h2>}/>
            <T
                en={<p>
                    All of the above assumed each joint delivers its commanded torque. Real electric-motor joints
                    approximate that ideal in one of four ways, each with its own trade-offs:
                </p>}
                ko={<p>
                    지금까지는 각 관절이 명령받은 토크를 정확히 낸다고 가정했다. 실제 전기 모터 관절은 이 이상을 네
                    가지 방식 중 하나로 근사하는데, 각각 얻는 것과 잃는 것이 있다:
                </p>}
            />
            <T
                en={<ul className="list-disc pl-6 space-y-1">
                    <li><strong>Current control, direct drive</strong>: torque is proportional to current,{" "}
                        <InlineMath math='\tau = k_t I'/>, regulated by a local current loop running an order of
                        magnitude faster than the torque loop (10 kHz vs 1 kHz). The torque is accurate, but an
                        ungeared motor with enough torque is often too heavy to mount at a joint.</li>
                    <li><strong>Current control through a gearhead</strong> (<InlineMath math='G > 1'/>): a smaller,
                        faster, more efficient motor delivers <InlineMath math='G k_t I'/>, at the cost of backlash
                        (harmonic drives nearly eliminate it) and friction that makes the delivered torque
                        uncertain.</li>
                    <li><strong>Adding strain-gauge feedback</strong>: sensing the torque actually delivered at the
                        gearhead output and closing a local loop on it compensates the friction, at the cost of
                        complexity and the torsional compliance of the harmonic gearing.</li>
                    <li><strong>Series elastic actuator (SEA)</strong>: deliberately insert a torsional spring
                        between gearhead and output, measure its deflection <InlineMath math='\Delta\phi'/> with
                        encoders, and control current so that <InlineMath math='\tau = k\,\Delta\phi'/> hits the
                        request. Torque sensing becomes a <em>position</em> measurement, and the joint becomes
                        compliant (good for human contact, and it protects the gears from shocks), but the soft spring
                        limits high-frequency motion control. NASA's Robonaut 2, the first humanoid in space, is
                        built around SEAs with hard stops at about 0.07 rad of spring deflection.</li>
                </ul>}
                ko={<ul className="list-disc pl-6 space-y-1">
                    <li><strong>Direct drive + current control</strong>: 토크가 전류에 비례하므로 (
                        <InlineMath math='\tau = k_t I'/>), torque loop보다 열 배쯤 빠른 local current loop(10 kHz vs
                        1 kHz)가 전류를 조절한다. 토크는 정확하지만, 기어 없이 충분한 토크를 내는 모터는 대개
                        너무 크고 무거워 관절에 달기 어렵다.</li>
                    <li><strong>Gearhead + current control</strong> (<InlineMath math='G > 1'/>): 더 작고 빠르고 효율 좋은
                        모터로 <InlineMath math='G k_t I'/>를 낼 수 있다. 대신 backlash가 생기고(harmonic drive를
                        쓰면 거의 없앨 수 있다), 기어 마찰 때문에 실제로 전달되는 토크가 불확실해진다.</li>
                    <li><strong>Strain gauge feedback 추가</strong>: gearhead 출력단에서 실제 전달 토크를 재고 그 값으로
                        local loop을 닫으면 마찰을 보상할 수 있다. 대신 구조가 복잡해지고 harmonic
                        drive의 torsional flexibility를 다뤄야 한다.</li>
                    <li><strong>Series elastic actuator (SEA)</strong>: gearhead와 출력 사이에 의도적으로 stiffness가 낮은
                        torsional spring을 넣고, 스프링이 비틀린 각 <InlineMath math='\Delta\phi'/>를 encoder로 잰다. 전달
                        토크가 <InlineMath math='\tau = k\,\Delta\phi'/>이므로, 토크 측정이 <em>위치</em> 측정
                        문제로 바뀐다. 관절의 stiffness가 낮아 사람과의 접촉에 안전하고 기어도 충격에서
                        보호되지만, 낮은 stiffness 때문에 빠른 motion control은 어려워진다. 우주에 간 첫 휴머노이드인
                        NASA의 Robonaut 2가 SEA 기반이고, 스프링이 약 0.07 rad 비틀리면 하드 스탑에 닿도록 설계되어
                        있다.</li>
                </ul>}
            />
            <T
                en={<p>
                    Beyond this chapter: <strong>robust control</strong> guarantees performance under bounded
                    parameter uncertainty; <strong>adaptive control</strong> estimates the parameters online;{" "}
                    <strong>iterative learning control</strong> improves a single repeated trajectory by feeding last
                    run's error into next run's feedforward; <strong>flexible manipulators</strong> add vibration
                    modes and a mismatch between motor angle and link endpoint; and{" "}
                    <strong>variable-impedance actuators</strong> set the joint's <em>passive</em> stiffness
                    mechanically (one motor for torque, one for stiffness), which avoids the bandwidth limits of
                    rendering impedance in software.
                </p>}
                ko={<p>
                    이 챕터에서 다루지 않은 주제는 다음과 같다. <strong>Robust control</strong>은 파라미터 불확실성이
                    정해진 범위 안에 있을 때 성능을 보장하는 제어기를 설계하고, <strong>adaptive control</strong>은
                    실행 중에 파라미터를 추정해 control law에 반영한다. <strong>Iterative learning control</strong>은
                    같은 trajectory를 반복하는 작업에서 지난 실행의 오차를 다음 실행의 feedforward에 반영해 점점 나아지게
                    만든다. <strong>flexible manipulator</strong>는 vibration mode가 생기고 모터 각도와 링크 끝 위치가
                    어긋나는 어려운 제어 문제를 낳는다. <strong>Variable-impedance actuator</strong>는 관절의{" "}
                    <em>passive</em> stiffness 자체를 기계적으로 바꾼다(토크용 모터 하나, stiffness용 모터 하나). 소프트웨어로
                    impedance를 구현할 때 생기는 bandwidth 한계를 하드웨어로 해결하는 방식이다.
                </p>}
            />
        </>
    );
};

export default Chapter11;
