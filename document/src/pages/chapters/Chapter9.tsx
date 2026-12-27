import {BlockMath, InlineMath} from "../../components/math/Tex";
import ScrewVsDecoupled3D from "../../components/pages/chapter9/ScrewVsDecoupled3D";
import TimeOptimalPhasePlane from "../../components/pages/chapter9/TimeOptimalPhasePlane";
import TimeScalingProfiles from "../../components/pages/chapter9/TimeScalingProfiles";
import ViaPointTrajectory from "../../components/pages/chapter9/ViaPointTrajectory";
import {T} from "../../libs/i18n";

const Chapter9 = () => {
    return (
        <>
            <T en={<h2>Paths and Time Scaling</h2>} ko={<h2>경로와 Time Scaling</h2>}/>
            <T
                en={<p>
                    A <strong>trajectory</strong> specifies both the shape a robot traces and{" "}
                    <em>when</em> it reaches each configuration. It helps to separate the two.
                    A <strong>path</strong> <InlineMath math='\theta(s)'/> is a purely geometric curve through the
                    joint space, parameterized by a scalar <InlineMath math='s \in [0, 1]'/> that runs from the start{" "}
                    <InlineMath math='(s=0)'/> to the goal <InlineMath math='(s=1)'/>. A <strong>time scaling</strong>{" "}
                    <InlineMath math='s(t)'/>, <InlineMath math='t \in [0, T]'/>, then says how fast the parameter is
                    swept, turning the static path into a motion <InlineMath math='\theta(s(t))'/>.
                </p>}
                ko={<p>
                    <strong>Trajectory</strong>는 로봇이 그리는 모양뿐 아니라 각 configuration에 <em>언제</em> 도달하는지까지
                    지정한다. 두 가지는 나누어 다루는 편이 편하다. <strong>경로</strong>{" "}
                    <InlineMath math='\theta(s)'/>는 joint space를 지나는 기하 곡선이다. 매개변수는 스칼라{" "}
                    <InlineMath math='s \in [0, 1]'/>이며, <InlineMath math='s=0'/>이 시작점이고{" "}
                    <InlineMath math='s=1'/>이 목표점이다. <strong>Time scaling</strong>{" "}
                    <InlineMath math='s(t)'/>, <InlineMath math='t \in [0, T]'/>는 시간에 따라 <InlineMath math='s'/>가
                    얼마나 빨리 변하는지 정한다. 둘을 합치면 운동 <InlineMath math='\theta(s(t))'/>가 된다.
                </p>}
            />
            <T
                en={<p>
                    By the chain rule, the joint velocities and accelerations are
                </p>}
                ko={<p>
                    chain rule로 미분하면 관절 속도와 가속도는 다음과 같다.
                </p>}
            />
            <BlockMath math={`\\dot\\theta = \\frac{d\\theta}{ds}\\,\\dot s, \\qquad \\ddot\\theta = \\frac{d\\theta}{ds}\\,\\ddot s + \\frac{d^2\\theta}{ds^2}\\,\\dot s^{\\,2}`}/>
            <T
                en={<p>
                    so both the path <InlineMath math='\theta(s)'/> and the time scaling <InlineMath math='s(t)'/> must be
                    twice differentiable for the motion to have a well-defined acceleration. The simplest path is the{" "}
                    <strong>straight line in joint space</strong>,
                </p>}
                ko={<p>
                    따라서 가속도가 잘 정의되려면 경로 <InlineMath math='\theta(s)'/>와 time scaling{" "}
                    <InlineMath math='s(t)'/>가 모두 두 번 미분 가능해야 한다. 가장 단순한 경로는{" "}
                    <strong>joint space의 직선</strong>이다.
                </p>}
            />
            <BlockMath math={`\\theta(s) = \\theta_\\text{start} + s\\,(\\theta_\\text{end} - \\theta_\\text{start})`}/>
            <T
                en={<p>
                    This path always respects joint limits. The limits form a box, which is a convex set, and every
                    intermediate configuration is a weighted average of two points in it. A straight line in{" "}
                    <em>task</em> space is often more natural to specify, but it can leave the reachable workspace or pass
                    near a <strong>singularity</strong>, where the required joint velocities become very large.
                </p>}
                ko={<p>
                    이 경로는 관절 한계를 자동으로 지킨다. 관절 한계 안의 영역은 상자 모양의 convex set이고, 중간
                    configuration은 모두 그 안에 있는 두 점의 가중 평균이기 때문이다. <em>Task</em> 공간의 직선은 지정하기
                    더 자연스러울 때가 많다. 하지만 도달 가능한 workspace를 벗어나거나, 필요한 관절 속도가 매우 커지는{" "}
                    <strong>singularity</strong> 근처를 지날 수 있다.
                </p>}
            />
            <T
                en={<p>
                    If the endpoints are poses <InlineMath math='X = (R, p) \in SE(3)'/>, a "straight line" has to be
                    defined first. Linear interpolation <InlineMath math='X_{\mathrm{start}} + s(X_{\mathrm{end}} - X_{\mathrm{start}})'/>{" "}
                    leaves <InlineMath math='SE(3)'/>: an average of two rotation matrices is generally not a rotation
                    matrix. There are two standard alternatives, both built from Chapter 3's tools:
                </p>}
                ko={<p>
                    끝점이 pose <InlineMath math='X = (R, p) \in SE(3)'/>로 주어지면 "직선"을 새로 정의해야 한다. 단순히
                    보간한 <InlineMath math='X_{\mathrm{start}} + s(X_{\mathrm{end}} - X_{\mathrm{start}})'/>은{" "}
                    <InlineMath math='SE(3)'/>을 벗어난다. 회전 행렬 두 개의 평균은 일반적으로 회전 행렬이 아니기
                    때문이다. 흔히 쓰는 방법은 두 가지이고, 모두 3장의 도구로 만들 수 있다:
                </p>}
            />
            <ol className="list-decimal pl-6 space-y-1">
                <li>
                    <T
                        en={<span>Express the displacement from start to end in the start frame with the subscript
                            cancellation rule:</span>}
                        ko={<span>subscript cancellation rule을 써서 시작에서 끝까지의 변위를 시작 frame에서 표현한다:</span>}
                    />
                    <BlockMath math={`X_{\\mathrm{start,end}} = X_{\\mathrm{start},s}X_{s,\\mathrm{end}} = X_{\\mathrm{start}}^{-1}X_{\\mathrm{end}}`}/>
                </li>
                <li>
                    <T
                        en={<span>The matrix log turns that displacement into a single twist (a screw axis and how far
                            to travel along it), and the exponential applies a fraction <InlineMath math='s'/> of
                            it:</span>}
                        ko={<span>matrix logarithm으로 이 변위를 twist 하나(screw axis와 그 축을 따라 이동할 양)로 바꾸고,
                            exponential로 그중 <InlineMath math='s'/>만큼의 비율을 적용한다:</span>}
                    />
                    <BlockMath math={`X(s) = X_{\\mathrm{start}}\\exp\\big(\\log(X_{\\mathrm{start}}^{-1}X_{\\mathrm{end}})\\,s\\big)`}/>
                    <T
                        en={<span>This <strong>screw path</strong> rotates about and translates along one fixed screw
                            axis, so the origin generally traces a curve, not a Cartesian line.</span>}
                        ko={<span>이 <strong>screw path</strong>는 고정된 screw axis 둘레로 회전하면서 그 축을 따라
                            이동한다. 그래서 frame 원점은 일반적으로 곡선을 그린다.</span>}
                    />
                </li>
                <li>
                    <T
                        en={<span>If a straight Cartesian tip motion matters, <strong>decouple</strong> translation from
                            rotation. The origin moves on a line while the frame rotates about a constant axis:</span>}
                        ko={<span>끝점이 직선으로 움직여야 한다면 이동과 회전을 <strong>decouple</strong>한다. 원점은
                            직선을 따라 움직이고, 방향은 고정된 축 둘레로 따로 회전한다:</span>}
                    />
                    <div className="overflow-x-auto">
                        <BlockMath math={`p(s) = p_{\\mathrm{start}} + s(p_{\\mathrm{end}} - p_{\\mathrm{start}}), \\qquad
R(s) = R_{\\mathrm{start}}\\exp\\big(\\log(R_{\\mathrm{start}}^{\\mathsf T}R_{\\mathrm{end}})\\,s\\big)`}/>
                    </div>
                </li>
            </ol>
            <T
                en={<p>
                    The figure below runs both paths between the same two poses. The origin of the screw path
                    follows a curve and the decoupled origin goes straight, but both frames end at the same pose.
                </p>}
                ko={<p>
                    아래 그림은 같은 두 pose 사이에서 두 경로를 동시에 재생한다. Screw path의 원점은 곡선을 그리고
                    decoupled path의 원점은 직선으로 가지만, 두 frame은 같은 최종 pose에 도착한다.
                </p>}
            />
            <ScrewVsDecoupled3D/>
            <T
                en={<p>
                    Once the path is chosen, what remains is the time scaling.
                </p>}
                ko={<p>
                    경로를 정했으면 이제 time scaling을 정할 차례다.
                </p>}
            />
            <TimeScalingProfiles/>

            <T en={<h2>Polynomial Time Scaling</h2>} ko={<h2>다항식 Time Scaling</h2>}/>
            <T
                en={<p>
                    A point-to-point motion must start and end at rest. That is four conditions, so a{" "}
                    <strong>cubic</strong> (third-order) polynomial{" "}
                    <InlineMath math='s(t) = a_0 + a_1 t + a_2 t^2 + a_3 t^3'/> has enough coefficients. They are found
                    in three steps:
                </p>}
                ko={<p>
                    Point-to-point motion은 정지 상태에서 시작해 정지 상태로 끝나야 한다. 조건이 네 개이므로{" "}
                    <strong>3차</strong>(third-order) 다항식{" "}
                    <InlineMath math='s(t) = a_0 + a_1 t + a_2 t^2 + a_3 t^3'/>의 계수 개수와 맞는다. 계수는 세
                    단계로 구한다:
                </p>}
            />
            <ol className="list-decimal pl-6 space-y-1">
                <li>
                    <T
                        en={<span>State the rest-to-rest boundary conditions:</span>}
                        ko={<span>정지에서 출발해 정지로 끝나는 경계 조건을 쓴다:</span>}
                    />
                    <BlockMath math={`s(0) = 0, \\quad \\dot s(0) = 0, \\quad s(T) = 1, \\quad \\dot s(T) = 0`}/>
                </li>
                <li>
                    <T
                        en={<span>Evaluate <InlineMath math='s'/> and{" "}
                            <InlineMath math='\dot s(t) = a_1 + 2a_2t + 3a_3t^2'/> at <InlineMath math='t = 0'/>: the
                            first two conditions give <InlineMath math='a_0 = a_1 = 0'/> immediately.</span>}
                        ko={<span><InlineMath math='s'/>와{" "}
                            <InlineMath math='\dot s(t) = a_1 + 2a_2t + 3a_3t^2'/>에 <InlineMath math='t = 0'/>을
                            대입한다. 앞의 두 조건에서 <InlineMath math='a_0 = a_1 = 0'/>이 나온다.</span>}
                    />
                </li>
                <li>
                    <T
                        en={<span>The two conditions at <InlineMath math='t = T'/> become a 2&times;2 linear system in{" "}
                            <InlineMath math='a_2, a_3'/>:</span>}
                        ko={<span><InlineMath math='t = T'/>에서의 두 조건은 <InlineMath math='a_2, a_3'/>에 대한
                            2&times;2 연립일차방정식이 된다:</span>}
                    />
                    <BlockMath math={`a_2T^2 + a_3T^3 = 1, \\quad 2a_2T + 3a_3T^2 = 0
\\;\\;\\Longrightarrow\\;\\; a_2 = \\frac{3}{T^2}, \\quad a_3 = -\\frac{2}{T^3}`}/>
                </li>
            </ol>
            <T
                en={<p>
                    So the cubic time scaling and its derivatives are
                </p>}
                ko={<p>
                    따라서 3차 time scaling과 그 도함수는 다음과 같다.
                </p>}
            />
            <BlockMath math={`s(t) = 3\\Big(\\tfrac{t}{T}\\Big)^2 - 2\\Big(\\tfrac{t}{T}\\Big)^3, \\qquad \\dot s(t) = \\frac{6t}{T^2} - \\frac{6t^2}{T^3}, \\qquad \\ddot s(t) = \\frac{6}{T^2} - \\frac{12t}{T^3}`}/>
            <T
                en={<p>
                    The speed peaks at the midpoint with <InlineMath math='\dot s_\text{max} = \tfrac{3}{2T}'/>, so the
                    motion is fast in the middle and slow at the ends. But the acceleration <InlineMath math='\ddot s'/>{" "}
                    is <strong>nonzero at the endpoints</strong> and jumps discontinuously from zero to{" "}
                    <InlineMath math='6/T^2'/> at <InlineMath math='t=0'/> (and from <InlineMath math='-6/T^2'/> back to
                    zero at <InlineMath math='t=T'/>). That
                    step in acceleration is an <strong>infinite jerk</strong> (jerk is <InlineMath math='da/dt'/>), which
                    excites structural vibration in the arm.
                </p>}
                ko={<p>
                    속도는 중간 시점에서 최댓값 <InlineMath math='\dot s_\text{max} = \tfrac{3}{2T}'/>이 되므로, 운동은
                    가운데에서 빠르고 양 끝에서 느리다. 그러나 가속도 <InlineMath math='\ddot s'/>는{" "}
                    <strong>끝점에서 0이 아니다</strong>. <InlineMath math='t=0'/>에서 0이던 값이{" "}
                    <InlineMath math='6/T^2'/>으로 불연속적으로 뛰고, <InlineMath math='t=T'/>에서는{" "}
                    <InlineMath math='-6/T^2'/>이던 값이 다시 0으로 뛴다. 이렇게 가속도가 계단처럼 변하는 순간{" "}
                    <strong>jerk가 무한대</strong>가 되어(jerk는 <InlineMath math='da/dt'/>) 팔에 구조 진동을 일으킨다.
                </p>}
            />
            <T
                en={<p>
                    Adding <InlineMath math='\ddot s(0) = \ddot s(T) = 0'/> gives six conditions and a{" "}
                    <strong>quintic</strong> (fifth-order) time scaling,
                </p>}
                ko={<p>
                    <InlineMath math='\ddot s(0) = \ddot s(T) = 0'/>을 추가하면 조건이 여섯 개가 되어{" "}
                    <strong>5차</strong>(fifth-order) time scaling이 나온다.
                </p>}
            />
            <BlockMath math={`s(t) = 10\\Big(\\tfrac{t}{T}\\Big)^3 - 15\\Big(\\tfrac{t}{T}\\Big)^4 + 6\\Big(\\tfrac{t}{T}\\Big)^5`}/>
            <T
                en={<p>
                    Its acceleration starts and ends at zero, so there are no jerk spikes. The peak speed{" "}
                    <InlineMath math='\dot s_\text{max} = \tfrac{15}{8T}'/> is higher than the cubic's, because the arm
                    must move faster in the middle to make up for its gentler start and stop. The peak acceleration is{" "}
                    <InlineMath math='\tfrac{10}{\sqrt 3\,T^2} \approx 5.77/T^2'/>, slightly below the
                    cubic's <InlineMath math='6/T^2'/>. Selecting <em>quintic</em> in the figure above overlays the cubic
                    as a faint dashed reference so the difference in the <InlineMath math='\ddot s'/> plot is visible.
                </p>}
                ko={<p>
                    가속도가 0에서 시작해 0으로 끝나므로 jerk가 튀지 않는다. 대신 최대 속도{" "}
                    <InlineMath math='\dot s_\text{max} = \tfrac{15}{8T}'/>는 3차보다 크다. 출발과 정지가 완만한 만큼
                    가운데에서 더 빨리 움직여야 하기 때문이다. 최대 가속도는{" "}
                    <InlineMath math='\tfrac{10}{\sqrt 3\,T^2} \approx 5.77/T^2'/>으로 3차의{" "}
                    <InlineMath math='6/T^2'/>보다 조금 작다. 위 그림에서 <em>quintic</em>을 선택하면 cubic이 흐린
                    점선으로 함께 그려져 <InlineMath math='\ddot s'/> 그래프의 차이를 볼 수 있다.
                </p>}
            />

            <T en={<h2>Trapezoidal and S-Curve Profiles</h2>} ko={<h2>Trapezoidal·S-Curve Profile</h2>}/>
            <T
                en={<p>
                    When the goal is the <em>fastest</em> straight-line motion under velocity and acceleration limits,
                    the polynomial scalings are inefficient: they reach their peak speed only for an instant. The{" "}
                    <strong>trapezoidal motion profile</strong> instead accelerates at a constant{" "}
                    <InlineMath math='a'/> for a time <InlineMath math='t_a = v/a'/>, <strong>coasts</strong> at a
                    constant <InlineMath math='v'/>, then decelerates at <InlineMath math='-a'/>. Its{" "}
                    <InlineMath math='\dot s'/> is a trapezoid, and integrating each phase makes{" "}
                    <InlineMath math='s'/> a parabola, then a line, then a parabola:
                </p>}
                ko={<p>
                    속도와 가속도 한계 안에서 <em>가장 빠른</em> 직선 운동을 원한다면 다항식 time scaling은 비효율적이다.
                    최대 속도에 한순간만 도달하기 때문이다. <strong>Trapezoidal motion profile</strong>은 시간{" "}
                    <InlineMath math='t_a = v/a'/> 동안 일정한 가속도 <InlineMath math='a'/>로 가속하고, 일정한 속도{" "}
                    <InlineMath math='v'/>로 <strong>coast</strong>한 뒤, <InlineMath math='-a'/>로
                    감속한다. <InlineMath math='\dot s'/> 그래프는 사다리꼴이고, 구간마다 적분하면{" "}
                    <InlineMath math='s'/>는 포물선, 직선, 포물선으로 이어진다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\dot s(t) = \\begin{cases} a\\,t, & 0 \\le t \\le v/a \\\\[2pt] v, & v/a < t \\le T - v/a \\\\[2pt] a\\,(T - t), & T - v/a < t \\le T \\end{cases}
\\qquad
s(t) = \\begin{cases} \\tfrac12 a t^2 \\\\[2pt] vt - \\tfrac{v^2}{2a} \\\\[2pt] \\dfrac{2avT - 2v^2 - a^2(t-T)^2}{2a} \\end{cases}`}/>
            </div>
            <T
                en={<p>
                    The three parameters <InlineMath math='v, a, T'/> are tied together by{" "}
                    <InlineMath math='s(T) = 1'/>, so only two can be chosen freely. Each choice comes with a
                    feasibility condition and the third value follows from solving <InlineMath math='s(T) = 1'/>:
                </p>}
                ko={<p>
                    세 파라미터 <InlineMath math='v, a, T'/>는 <InlineMath math='s(T) = 1'/>로 묶여 있어 둘만 자유롭게
                    고를 수 있다. 경우마다 실현 가능 조건이 있고, 나머지 하나는 <InlineMath math='s(T) = 1'/>을
                    풀어 구한다:
                </p>}
            />
            <T
                en={<ul className="list-disc pl-6 space-y-1">
                    <li>Pick <InlineMath math='v, a'/> (with <InlineMath math='v^2/a \le 1'/>):{" "}
                        <InlineMath math='T = \dfrac{a + v^2}{va}'/>. With <InlineMath math='v, a'/> at the joint
                        limits, this is the minimum possible motion time.</li>
                    <li>Pick <InlineMath math='v, T'/> (with <InlineMath math='1 < vT \le 2'/>):{" "}
                        <InlineMath math='a = \dfrac{v^2}{vT - 1}'/>.</li>
                    <li>Pick <InlineMath math='a, T'/> (with <InlineMath math='aT^2 \ge 4'/>):{" "}
                        <InlineMath math='v = \tfrac12\big(aT - \sqrt{a}\sqrt{aT^2 - 4}\big)'/>.</li>
                </ul>}
                ko={<ul className="list-disc pl-6 space-y-1">
                    <li><InlineMath math='v, a'/>를 고르면 (<InlineMath math='v^2/a \le 1'/> 조건):{" "}
                        <InlineMath math='T = \dfrac{a + v^2}{va}'/>. <InlineMath math='v, a'/>를 관절 한계값으로 두면
                        최소 운동 시간이 된다.</li>
                    <li><InlineMath math='v, T'/>를 고르면 (<InlineMath math='1 < vT \le 2'/> 조건):{" "}
                        <InlineMath math='a = \dfrac{v^2}{vT - 1}'/>.</li>
                    <li><InlineMath math='a, T'/>를 고르면 (<InlineMath math='aT^2 \ge 4'/> 조건):{" "}
                        <InlineMath math='v = \tfrac12\big(aT - \sqrt{a}\sqrt{aT^2 - 4}\big)'/>.</li>
                </ul>}
            />
            <T
                en={<p>
                    With <InlineMath math='v'/> and <InlineMath math='a'/> set to the largest values the joints allow,
                    this is the time-optimal straight-line motion. The coast phase exists only while{" "}
                    <InlineMath math='v^2/a \le 1'/>; if <InlineMath math='v^2/a > 1'/> the trapezoid loses its flat top
                    and becomes a triangular <strong>bang-bang</strong> profile that accelerates for the first
                    half and decelerates for the second. Either way the acceleration is <strong>discontinuous</strong> at
                    the switching instants: finite, but with infinite jerk at each corner. Select{" "}
                    <em>trapezoidal</em> in the figure above and slide <InlineMath math='v'/> to see the coast phase
                    change length and disappear.
                </p>}
                ko={<p>
                    <InlineMath math='v'/>와 <InlineMath math='a'/>를 관절이 허용하는 최댓값으로 두면 time-optimal 직선
                    운동이 된다. coast 구간은 <InlineMath math='v^2/a \le 1'/>일 때만 존재한다.{" "}
                    <InlineMath math='v^2/a > 1'/>이면 평평한 윗변이 없어지고, 전반부에 가속하고 후반부에 감속하는
                    삼각형 <strong>bang-bang</strong> profile이 된다. 어느 쪽이든 가속도는 전환 순간에{" "}
                    <strong>불연속</strong>이다. 가속도 값은 유한하지만 전환 순간의 jerk는 무한대다. 위 그림에서
                    trapezoidal을 선택하고 <InlineMath math='v'/>를 움직이면 coast 구간의 길이가 변하다가 사라지는 것을
                    볼 수 있다.
                </p>}
            />
            <T
                en={<p>
                    The <strong>S-curve</strong> profile smooths those corners by inserting constant-<em>jerk</em> ramps,
                    so the acceleration itself rises and falls linearly instead of stepping. This splits the motion into
                    seven stages (jerk up, constant accel, jerk down, coast, and the mirror image while decelerating) and
                    is a standard choice in motor control because the bounded jerk avoids exciting vibration.
                </p>}
                ko={<p>
                    <strong>S-Curve</strong> profile은 <em>jerk</em>가 일정한 구간을 넣어 이 모서리를 매끄럽게 한다.
                    가속도는 계단처럼 뛰지 않고 선형으로 오르내린다. 운동은 일곱 단계로 나뉜다. 가속 쪽은 가속도 증가,
                    등가속, 가속도 감소이고, coast 구간을 지나 감속 쪽에서 이 세 단계가 대칭으로 반복된다. Jerk가 제한되어
                    진동을 덜 일으키므로 모터 제어에서 표준처럼 쓰인다.
                </p>}
            />

            <T en={<h2>Via Point Trajectories</h2>} ko={<h2>Via Point Trajectory</h2>}/>
            <T
                en={<p>
                    Sometimes the path shape does not matter and the robot only has to <strong>pass through</strong>{" "}
                    a sequence of <strong>via points</strong> at specified times, for example to clear obstacles or touch
                    a series of workpieces. Given <InlineMath math='k'/> via points at times{" "}
                    <InlineMath math='T_1 = 0, \dots, T_k = T'/>, each with a position <InlineMath math='\beta_i'/> and a
                    velocity <InlineMath math='\dot\beta_i'/>, one interpolates each joint history directly with a{" "}
                    <strong>piecewise cubic</strong>. On segment <InlineMath math='j'/> of duration{" "}
                    <InlineMath math='\Delta T_j = T_{j+1} - T_j'/>, with local time{" "}
                    <InlineMath math='\Delta t \in [0, \Delta T_j]'/>,{" "}
                    <InlineMath math='\beta(T_j + \Delta t) = a_{j0} + a_{j1}\Delta t + a_{j2}\Delta t^2 + a_{j3}\Delta t^3'/>{" "}
                    where
                </p>}
                ko={<p>
                    경로의 모양은 상관없고, 정해진 시각에 여러 <strong>via point</strong>를 <strong>통과</strong>하기만
                    하면 될 때가 있다. 장애물을 피하거나 여러 공작물을 차례로 건드리는 경우가 그렇다. 시각{" "}
                    <InlineMath math='T_1 = 0, \dots, T_k = T'/>에 <InlineMath math='k'/>개의 via point가 위치{" "}
                    <InlineMath math='\beta_i'/>와 속도 <InlineMath math='\dot\beta_i'/>로 주어졌다고 한다. 그러면 각
                    관절의 trajectory를 <strong>piecewise cubic</strong>으로 보간한다. 구간 <InlineMath math='j'/>의 길이는{" "}
                    <InlineMath math='\Delta T_j = T_{j+1} - T_j'/>이고, 구간 안의 시간을{" "}
                    <InlineMath math='\Delta t \in [0, \Delta T_j]'/>라 하면{" "}
                    <InlineMath math='\beta(T_j + \Delta t) = a_{j0} + a_{j1}\Delta t + a_{j2}\Delta t^2 + a_{j3}\Delta t^3'/>이다.
                    계수는 다음과 같다.
                </p>}
            />
            <BlockMath math={`\\begin{gathered} a_{j0} = \\beta_j, \\quad a_{j1} = \\dot\\beta_j, \\\\[6pt] a_{j2} = \\frac{3\\beta_{j+1} - 3\\beta_j - 2\\dot\\beta_j\\Delta T_j - \\dot\\beta_{j+1}\\Delta T_j}{\\Delta T_j^{\\,2}}, \\\\[6pt] a_{j3} = \\frac{2\\beta_j + (\\dot\\beta_j + \\dot\\beta_{j+1})\\Delta T_j - 2\\beta_{j+1}}{\\Delta T_j^{\\,3}} \\end{gathered}`}/>
            <T
                en={<p>
                    Matching each segment's endpoint position and velocity makes the assembled trajectory continuous in
                    both position and velocity at every via point, but not in acceleration (fifth-order
                    segments fix that at the cost of more coefficients). The interior via{" "}
                    <strong>velocities</strong> are free parameters that shape the curve, and reasonable choices round the
                    corners smoothly. With only two points, both at zero velocity, the result is the straight-line cubic
                    time scaling derived above. Drag the arrows below to set the two interior via velocities and see how
                    the path changes.
                </p>}
                ko={<p>
                    각 구간의 끝점에서 위치와 속도를 맞추면 전체 trajectory는 모든 via point에서 위치와 속도가 연속이다.
                    가속도는 연속이 아니다. 계수가 늘어나더라도 5차식을 쓰면 가속도까지 연속으로 만들 수 있다. 중간 via
                    point의 <strong>속도</strong>는 곡선의 모양을 정하는 자유 매개변수이고, 적절히 고르면 모서리가
                    부드럽게 둥글어진다. 점이 두 개뿐이고 양쪽 속도가 모두 0이면 앞에서 구한 직선 3차 time scaling과
                    같아진다. 아래에서 화살표를 끌어 중간 via point 두 곳의 속도를 바꾸고 경로가 어떻게 휘는지 볼 수 있다.
                </p>}
            />
            <ViaPointTrajectory/>

            <T en={<h2>Time-Optimal Time Scaling</h2>} ko={<h2>Time-Optimal Time Scaling</h2>}/>
            <T
                en={<p>
                    Now suppose the <strong>path is fully fixed</strong>, say by an obstacle-avoiding planner. How fast
                    can the robot traverse it without exceeding its{" "}
                    <strong>actuator limits</strong>{" "}
                    <InlineMath math='\tau_i^{\min}(\theta,\dot\theta) \le \tau_i \le \tau_i^{\max}(\theta,\dot\theta)'/>?
                    The trapezoid assumed constant limits, but real limits change along the path because the dynamics
                    do. Constraining the dynamics to the path takes two steps:
                </p>}
                ko={<p>
                    이제 <strong>경로가 완전히 고정</strong>되어 있다고 한다. 장애물 회피 planner가 내준 경로 같은
                    경우다. <strong>actuator 한계</strong>{" "}
                    <InlineMath math='\tau_i^{\min}(\theta,\dot\theta) \le \tau_i \le \tau_i^{\max}(\theta,\dot\theta)'/>를
                    넘지 않으면서 얼마나 빨리 이 경로를 지날 수 있는가? Trapezoidal profile은 한계가 상수라고 가정했지만,
                    실제로는 dynamics가 경로를 따라 변하므로 가속도 한계도 함께 변한다. dynamics를 경로 위로 제한하는 과정은
                    두 단계다:
                </p>}
            />
            <ol className="list-decimal pl-6 space-y-1">
                <li>
                    <T
                        en={<span>Substitute the chain rule{" "}
                            <InlineMath math='\dot\theta = \theta^{\prime}\dot s'/>,{" "}
                            <InlineMath math='\ddot\theta = \theta^{\prime}\ddot s + \theta^{\prime\prime}\dot s^2'/>{" "}
                            (primes are <InlineMath math='d/ds'/>) into{" "}
                            <InlineMath math='M\ddot\theta + \dot\theta^{\mathsf T}\Gamma\dot\theta + g = \tau'/> and
                            group by <InlineMath math='\ddot s'/> and <InlineMath math='\dot s^2'/>:</span>}
                        ko={<span>chain rule{" "}
                            <InlineMath math='\dot\theta = \theta^{\prime}\dot s'/>,{" "}
                            <InlineMath math='\ddot\theta = \theta^{\prime}\ddot s + \theta^{\prime\prime}\dot s^2'/>{" "}
                            (prime은 <InlineMath math='d/ds'/>)을{" "}
                            <InlineMath math='M\ddot\theta + \dot\theta^{\mathsf T}\Gamma\dot\theta + g = \tau'/>에
                            대입하고 <InlineMath math='\ddot s'/>와 <InlineMath math='\dot s^2'/>로 묶는다:</span>}
                    />
                    <div className="overflow-x-auto">
                        <BlockMath math={`\\underbrace{M(\\theta(s))\\theta^{\\prime}}_{m(s)}\\,\\ddot s
+ \\underbrace{\\big(M\\theta^{\\prime\\prime} + \\theta^{\\prime\\mathsf T}\\Gamma\\theta^{\\prime}\\big)}_{c(s)}\\,\\dot s^2
+ \\underbrace{g(\\theta(s))}_{g(s)} = \\tau`}/>
                    </div>
                    <T
                        en={<span>The robot's dynamics are now expressed in the single variable <InlineMath math='s'/>,
                            and <InlineMath math='m(s)'/> is the effective inertia along the path.</span>}
                        ko={<span>로봇의 dynamics가 변수 <InlineMath math='s'/> 하나로 표현되었다.{" "}
                            <InlineMath math='m(s)'/>는 경로 방향의 effective inertia다.</span>}
                    />
                </li>
                <li>
                    <T
                        en={<span>Each actuator bound becomes a bound on <InlineMath math='\ddot s'/>. Solving component{" "}
                            <InlineMath math='i'/> for <InlineMath math='\ddot s'/> (flipping the inequality when{" "}
                            <InlineMath math='m_i(s) < 0'/>) and intersecting over all joints:</span>}
                        ko={<span>각 actuator의 한계는 <InlineMath math='\ddot s'/>의 한계로 바뀐다. 성분{" "}
                            <InlineMath math='i'/>를 <InlineMath math='\ddot s'/>에 대해 풀고 모든 관절에 대해
                            교집합을 구한다. <InlineMath math='m_i(s) < 0'/>이면 부등호 방향이 바뀐다:</span>}
                    />
                    <BlockMath math={`L(s, \\dot s) \\le \\ddot s \\le U(s, \\dot s), \\qquad
L = \\max_i L_i, \\quad U = \\min_i U_i`}/>
                </li>
            </ol>
            <T
                en={<p>
                    The problem can now be drawn in the <strong><InlineMath math='(s, \dot s)'/> phase plane</strong>. A time
                    scaling is a curve from <InlineMath math='(0,0)'/> to <InlineMath math='(1,0)'/> whose slope stays
                    inside the cone allowed by <InlineMath math='[L, U]'/> at every point. Where <InlineMath math='L > U'/>, the
                    cone is empty and no torque can keep the robot on the path. The boundary of that region,{" "}
                    <InlineMath math='L = U'/>, is the <strong>velocity limit curve</strong>. To see which curve is
                    fastest, change the integration variable in the total time:
                </p>}
                ko={<p>
                    이제 문제를 <strong><InlineMath math='(s, \dot s)'/> phase plane</strong> 위에 그릴 수 있다. Time
                    scaling은 <InlineMath math='(0,0)'/>에서 <InlineMath math='(1,0)'/>으로 가는 곡선이며, 각 점에서의
                    기울기는 <InlineMath math='[L, U]'/>가 허용하는 cone 안에 있어야 한다.{" "}
                    <InlineMath math='L > U'/>인 곳에서는 cone이 비어 있어 어떤 토크로도 로봇을 경로 위에 유지할 수 없다.
                    이 영역의 경계인 <InlineMath math='L = U'/>가 <strong>velocity limit curve</strong>다. 어떤 곡선이
                    가장 빠른지 알기 위해 총 시간의 적분 변수를 바꿔 보면:
                </p>}
            />
            <BlockMath math={`T = \\int_0^T 1\\,dt = \\int_0^T \\frac{ds}{ds}\\,dt = \\int_0^1 \\frac{dt}{ds}\\,ds = \\int_0^1 \\frac{1}{\\dot s(s)}\\,ds`}/>
            <T
                en={<p>
                    Minimizing <InlineMath math='T'/> means making <InlineMath math='\dot s'/> as large as possible at
                    every <InlineMath math='s'/>. So the optimal time scaling always follows one of the two limits, and
                    what remains is to find the switching points. The simplest case is <strong>bang-bang</strong>:
                    integrate <InlineMath math='\ddot s = U'/> forward from <InlineMath math='(0,0)'/>, integrate{" "}
                    <InlineMath math='\ddot s = L'/> backward from <InlineMath math='(1,0)'/>, and switch where the two
                    curves meet. The figure below runs this on the Chapter 8 arm, constrained to a joint-space line,
                    with torque limits <InlineMath math='|\tau_i| \le \tau_{\max}'/>:
                </p>}
                ko={<p>
                    <InlineMath math='T'/>를 최소화하려면 모든 <InlineMath math='s'/>에서{" "}
                    <InlineMath math='\dot s'/>를 최대한 크게 해야 한다. 그래서 최적 time scaling은 항상 두 한계 중 하나를
                    따라가며, 언제 전환할지만 정하면 된다. 가장 단순한 경우가{" "}
                    <strong>bang-bang</strong>이다. <InlineMath math='\ddot s = U'/>를 <InlineMath math='(0,0)'/>에서
                    앞으로 적분하고, <InlineMath math='\ddot s = L'/>을 <InlineMath math='(1,0)'/>에서 뒤로 적분해, 두
                    곡선이 만나는 곳에서 전환한다. 아래 그림은 8장의 팔이 joint space의 직선을 따라갈 때, 토크 한계{" "}
                    <InlineMath math='|\tau_i| \le \tau_{\max}'/>에서 이 방법을 계산한 결과다:
                </p>}
            />
            <TimeOptimalPhasePlane/>
            <T
                en={<p>
                    When the velocity limit curve dips low enough to block the single switch, the algorithm needs more
                    steps: find the point where the limit curve is <em>tangent</em> to a feasible motion direction
                    (searching by bisection over speeds), decelerate into it, accelerate out of it, and repeat. There are
                    three caveats. The algorithm assumes the robot can hold any posture on the path
                    statically; it assumes no <em>zero-inertia points</em> (<InlineMath math='m_i(s) = 0'/>), where an
                    actuator bound turns into a pure velocity bound; and since the result saturates at least one
                    actuator at all times and jumps in acceleration at each switch, real systems back off from it: it
                    leaves no torque margin for feedback and excites vibration. It is still useful for finding how
                    fast a robot can possibly move along a path.
                </p>}
                ko={<p>
                    Velocity limit curve가 낮게 내려와 있으면 전환 한 번으로는 끝나지 않아 단계가 더 필요하다. 속도에 대한
                    binary search로 한계 곡선이 실현 가능한 운동 방향과 <em>접하는</em> 점을 찾고, 그 점까지 감속했다가 다시
                    가속하기를 반복한다. 주의할 점은 세 가지다. 첫째, 이 알고리즘은 로봇이 경로 위의 모든 자세에서 정지한
                    채 버틸 수 있다고 가정한다. 둘째, actuator 한계가 속도만의 한계로 바뀌는 <em>zero-inertia point</em>{" "}
                    (<InlineMath math='m_i(s) = 0'/>)가 없다고 가정한다. 셋째, 결과를 실제 시스템에 그대로 쓰기는 어렵다.
                    항상 actuator 하나 이상이 saturation 상태여서 feedback에 쓸 토크 여유가 없고, 전환할 때마다 가속도가 불연속으로 변해
                    진동이 생긴다. 그래도 주어진 경로에서 로봇이 낼 수 있는 속도의 한계를 알아보는 데 유용하다.
                </p>}
            />
        </>
    )
}

export default Chapter9
