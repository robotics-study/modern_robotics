import {BlockMath, InlineMath} from "../../components/math/Tex";
import {Example, Proof, Theorem} from "../../components/math/Statement";
import Terms, {Term} from "../../components/math/Terms";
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
                    <InlineMath math='\theta(s)'/>는 joint space를 지나는 기하 곡선이다. parameter는 스칼라{" "}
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
            <Terms>
                <Term math='\theta(s)'
                      en={<>path: joint values as a function of the path parameter</>}
                      ko={<>경로. path parameter의 함수로 쓴 관절 값</>}/>
                <Term math='s, \dot s, \ddot s'
                      en={<>path parameter between 0 and 1, and its rates of change</>}
                      ko={<>0과 1 사이의 path parameter와 그 변화율</>}/>
                <Term math='d\theta/ds,\ d^2\theta/ds^2'
                      en={<>tangent of the path and its derivative, determined by the geometry alone</>}
                      ko={<>경로의 접선과 그 미분. 기하만으로 정해진다</>}/>
            </Terms>
            <T
                en={<p>
                    The two terms of the acceleration have different origins.{" "}
                    <InlineMath math='\frac{d\theta}{ds}\ddot s'/> points along the path and changes the speed.{" "}
                    <InlineMath math='\frac{d^2\theta}{ds^2}\dot s^2'/> is needed to follow the curvature even at
                    constant <InlineMath math='\dot s'/>, and it grows with the square of the speed. On a straight joint
                    path the second term vanishes. The curved paths in the last section are difficult because of it.
                </p>}
                ko={<p>
                    가속도의 두 항은 역할이 다르다. <InlineMath math='\frac{d\theta}{ds}\ddot s'/>는 경로 방향의 항이고
                    속력을 바꾼다. <InlineMath math='\frac{d^2\theta}{ds^2}\dot s^2'/>은 <InlineMath math='\dot s'/>가
                    일정해도 굽은 경로를 따라가는 데 필요한 항이며 속력의 제곱으로 커진다. joint space의 직선에서는 둘째
                    항이 없다. 마지막 절에서 다루는 굽은 경로가 어려운 것은 이 항 때문이다.
                </p>}
            />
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
            <Terms>
                <Term math='\theta_{\text{start}}, \theta_{\text{end}}'
                      en={<>start and goal configuration</>}
                      ko={<>시작 configuration과 목표 configuration</>}/>
                <Term math='s'
                      en={<>path parameter in <InlineMath math='[0, 1]'/></>}
                      ko={<><InlineMath math='[0, 1]'/>의 path parameter</>}/>
            </Terms>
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
            <Terms>
                <Term math='X_{\mathrm{start}}, X_{\mathrm{end}}'
                      en={<>start and goal pose, <InlineMath math='X = (R, p)'/></>}
                      ko={<>시작 pose와 목표 pose. <InlineMath math='X = (R, p)'/></>}/>
                <Term math='X_{\mathrm{start},\mathrm{end}}'
                      en={<>goal pose expressed in the start frame</>}
                      ko={<>시작 frame에서 본 목표 pose</>}/>
                <Term math='\log, \exp'
                      en={<>matrix logarithm and exponential of Chapter 3</>}
                      ko={<>3장의 matrix logarithm과 matrix exponential</>}/>
            </Terms>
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
            <Terms>
                <Term math='T'
                      en={<>total motion time</>}
                      ko={<>전체 운동 시간</>}/>
                <Term math='s, \dot s, \ddot s'
                      en={<>path parameter, its velocity and its acceleration</>}
                      ko={<>path parameter와 그 속도, 가속도</>}/>
            </Terms>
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
                    <strong>quintic</strong> (fifth-order) time scaling.
                </p>}
                ko={<p>
                    <InlineMath math='\ddot s(0) = \ddot s(T) = 0'/>을 추가하면 조건이 여섯 개가 되어{" "}
                    <strong>5차</strong>(fifth-order) time scaling이 나온다.
                </p>}
            />
            <T
                en={<p>
                    The conditions at <InlineMath math='t = 0'/> give <InlineMath math='a_0 = a_1 = a_2 = 0'/>. With{" "}
                    <InlineMath math='x = t/T'/> and <InlineMath math='s = c_3x^3 + c_4x^4 + c_5x^5'/>, the three
                    conditions at <InlineMath math='x = 1'/> are
                </p>}
                ko={<p>
                    <InlineMath math='t = 0'/>에서의 조건은 <InlineMath math='a_0 = a_1 = a_2 = 0'/>을 준다.{" "}
                    <InlineMath math='x = t/T'/>로 두고 <InlineMath math='s = c_3x^3 + c_4x^4 + c_5x^5'/>로 쓰면{" "}
                    <InlineMath math='x = 1'/>에서의 세 조건은 다음과 같다.
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\begin{aligned} c_3 + c_4 + c_5 &= 1 \\ 3c_3 + 4c_4 + 5c_5 &= 0 \\ 6c_3 + 12c_4 + 20c_5 &= 0 \end{aligned} \qquad\Longrightarrow\qquad c_3 = 10, \quad c_4 = -15, \quad c_5 = 6'/>
            </div>
            <Terms>
                <Term math='c_3, c_4, c_5'
                      en={<>new term: coefficients in normalized time, <InlineMath math='c_i = a_iT^i'/></>}
                      ko={<>새로 추가된 항. 정규화한 시간으로 쓴 계수. <InlineMath math='c_i = a_iT^i'/></>}/>
            </Terms>
            <T
                en={<p>
                    To solve the system, subtract 3 times the first equation from the second and 6 times the first from
                    the third. This leaves <InlineMath math='c_4 + 2c_5 = -3'/> and{" "}
                    <InlineMath math='6c_4 + 14c_5 = -6'/>, hence <InlineMath math='2c_5 = 12'/>. The time scaling is
                </p>}
                ko={<p>
                    둘째 식에서 첫째 식의 3배를, 셋째 식에서 첫째 식의 6배를 빼면 <InlineMath math='c_4 + 2c_5 = -3'/>,{" "}
                    <InlineMath math='6c_4 + 14c_5 = -6'/>이 남고, 여기서 <InlineMath math='2c_5 = 12'/>가 나온다. time
                    scaling은 다음과 같다.
                </p>}
            />
            <BlockMath math={`s(t) = 10\\Big(\\tfrac{t}{T}\\Big)^3 - 15\\Big(\\tfrac{t}{T}\\Big)^4 + 6\\Big(\\tfrac{t}{T}\\Big)^5`}/>
            <Terms>
                <Term math='T'
                      en={<>total motion time</>}
                      ko={<>전체 운동 시간</>}/>
            </Terms>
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
            <Proof title={<T en={<>peak values of the quintic</>} ko={<>5차 time scaling의 최댓값</>}/>}>
                <T
                    en={<p>
                        In normalized time <InlineMath math='T\dot s = 30x^2(1 - x)^2'/>, which is largest at{" "}
                        <InlineMath math='x = \tfrac12'/> with value <InlineMath math='\tfrac{30}{16} = \tfrac{15}{8}'/>.
                        The acceleration is <InlineMath math='T^2\ddot s = 60x(1 - x)(1 - 2x)'/>. Its derivative{" "}
                        <InlineMath math='60(1 - 6x + 6x^2)'/> vanishes at{" "}
                        <InlineMath math='x = \tfrac12 \mp \tfrac{\sqrt3}{6}'/>, that is, at <InlineMath math='x = 0.211'/>{" "}
                        and <InlineMath math='0.789'/>. There{" "}
                        <InlineMath math='x(1 - x) = \tfrac14 - \tfrac1{12} = \tfrac16'/> and{" "}
                        <InlineMath math='1 - 2x = \pm\tfrac{1}{\sqrt3}'/>, so the extreme values are{" "}
                        <InlineMath math='\pm\tfrac{10}{\sqrt3}'/>. The jerk is{" "}
                        <InlineMath math='T^3\dddot s = 60(1 - 6x + 6x^2)'/>. It equals 60 at both ends, so it is finite,
                        but it still jumps there because the robot was at rest before.
                    </p>}
                    ko={<p>
                        정규화한 시간으로 <InlineMath math='T\dot s = 30x^2(1 - x)^2'/>이고,{" "}
                        <InlineMath math='x = \tfrac12'/>에서 최댓값 <InlineMath math='\tfrac{30}{16} = \tfrac{15}{8}'/>을
                        갖는다. 가속도는 <InlineMath math='T^2\ddot s = 60x(1 - x)(1 - 2x)'/>다. 그 미분{" "}
                        <InlineMath math='60(1 - 6x + 6x^2)'/>은 <InlineMath math='x = \tfrac12 \mp \tfrac{\sqrt3}{6}'/>, 즉{" "}
                        <InlineMath math='x = 0.211'/>과 <InlineMath math='0.789'/>에서 0이다. 이때{" "}
                        <InlineMath math='x(1 - x) = \tfrac14 - \tfrac1{12} = \tfrac16'/>이고{" "}
                        <InlineMath math='1 - 2x = \pm\tfrac{1}{\sqrt3}'/>이므로 극값은{" "}
                        <InlineMath math='\pm\tfrac{10}{\sqrt3}'/>이다. jerk는{" "}
                        <InlineMath math='T^3\dddot s = 60(1 - 6x + 6x^2)'/>이고 양 끝에서 60이다. 유한한 값이지만, 그 전에
                        로봇이 멈춰 있었으므로 끝점에서 불연속인 것은 마찬가지다.
                    </p>}
                />
            </Proof>
            <T
                en={<p>
                    <strong>Choosing T.</strong> On the straight path{" "}
                    <InlineMath math='\dot\theta_i = \Delta\theta_i\,\dot s'/> and{" "}
                    <InlineMath math='\ddot\theta_i = \Delta\theta_i\,\ddot s'/>. The joint limits{" "}
                    <InlineMath math='|\dot\theta_i| \le \dot\theta_{i,\max}'/> and{" "}
                    <InlineMath math='|\ddot\theta_i| \le \ddot\theta_{i,\max}'/> applied to the peak values give the
                    shortest admissible time:
                </p>}
                ko={<p>
                    <strong>T의 선택.</strong> 직선 경로에서는{" "}
                    <InlineMath math='\dot\theta_i = \Delta\theta_i\,\dot s'/>,{" "}
                    <InlineMath math='\ddot\theta_i = \Delta\theta_i\,\ddot s'/>다. 관절 한계{" "}
                    <InlineMath math='|\dot\theta_i| \le \dot\theta_{i,\max}'/>,{" "}
                    <InlineMath math='|\ddot\theta_i| \le \ddot\theta_{i,\max}'/>를 최댓값에 적용하면 허용되는 가장 짧은
                    시간이 나온다.
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='T = \max_i\max\left(\frac{k_v\,|\Delta\theta_i|}{\dot\theta_{i,\max}},\ \sqrt{\frac{k_a\,|\Delta\theta_i|}{\ddot\theta_{i,\max}}}\right), \qquad (k_v, k_a) = \begin{cases} (1.5,\ 6) & \text{cubic} \\ (1.875,\ 5.774) & \text{quintic} \end{cases}'/>
            </div>
            <Terms>
                <Term math='\Delta\theta_i'
                      en={<>new term: displacement of joint <InlineMath math='i'/>, <InlineMath math='\theta_{i,\text{end}} - \theta_{i,\text{start}}'/></>}
                      ko={<>새로 추가된 항. 관절 <InlineMath math='i'/>의 변위 <InlineMath math='\theta_{i,\text{end}} - \theta_{i,\text{start}}'/></>}/>
                <Term math='\dot\theta_{i,\max}, \ddot\theta_{i,\max}'
                      en={<>new term: velocity and acceleration limits of joint <InlineMath math='i'/></>}
                      ko={<>새로 추가된 항. 관절 <InlineMath math='i'/>의 속도 한계와 가속도 한계</>}/>
                <Term math='k_v, k_a'
                      en={<>new term: peak values of <InlineMath math='T\dot s'/> and <InlineMath math='T^2\ddot s'/></>}
                      ko={<>새로 추가된 항. <InlineMath math='T\dot s'/>와 <InlineMath math='T^2\ddot s'/>의 최댓값</>}/>
            </Terms>
            <Example title={<T en={<>two joints with limits</>} ko={<>한계가 있는 두 관절</>}/>}>
                <T
                    en={<p>
                        Joint 1 moves by <InlineMath math='90^\circ = 1.571'/> rad with limits 2 rad/s and 4 rad/s². Joint 2
                        moves by <InlineMath math='-45^\circ'/> with limits 2 rad/s and 8 rad/s².
                    </p>}
                    ko={<p>
                        관절 1은 <InlineMath math='90^\circ = 1.571'/> rad을 움직이고 한계는 2 rad/s, 4 rad/s²다. 관절 2는{" "}
                        <InlineMath math='-45^\circ'/>를 움직이고 한계는 2 rad/s, 8 rad/s²다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <table className="table-center text-sm">
                        <thead>
                            <tr className="border-b border-border text-muted">
                                <th className="px-3 py-1.5"><T en={<>Bound on <InlineMath math='T'/> (s)</>} ko={<><InlineMath math='T'/>의 하한 (s)</>}/></th>
                                <th className="px-3 py-1.5"><T en={<>joint 1, velocity</>} ko={<>관절 1, 속도</>}/></th>
                                <th className="px-3 py-1.5"><T en={<>joint 1, acceleration</>} ko={<>관절 1, 가속도</>}/></th>
                                <th className="px-3 py-1.5"><T en={<>joint 2, velocity</>} ko={<>관절 2, 속도</>}/></th>
                                <th className="px-3 py-1.5"><T en={<>joint 2, acceleration</>} ko={<>관절 2, 가속도</>}/></th>
                                <th className="px-3 py-1.5"><InlineMath math='T'/></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><T en={<>cubic</>} ko={<>3차</>}/></td>
                                <td className="px-3 py-1.5">1.178</td>
                                <td className="px-3 py-1.5">1.535</td>
                                <td className="px-3 py-1.5">0.589</td>
                                <td className="px-3 py-1.5">0.767</td>
                                <td className="px-3 py-1.5"><strong>1.535</strong></td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><T en={<>quintic</>} ko={<>5차</>}/></td>
                                <td className="px-3 py-1.5">1.473</td>
                                <td className="px-3 py-1.5">1.506</td>
                                <td className="px-3 py-1.5">0.736</td>
                                <td className="px-3 py-1.5">0.753</td>
                                <td className="px-3 py-1.5"><strong>1.506</strong></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <T
                    en={<p>
                        The acceleration of joint 1 decides in both cases. Joint 2 follows the same{" "}
                        <InlineMath math='s(t)'/> and arrives at the same time, using only part of its capacity.
                    </p>}
                    ko={<p>
                        두 경우 모두 관절 1의 가속도가 시간을 결정한다. 관절 2는 같은 <InlineMath math='s(t)'/>를 따라 같은
                        시각에 도착하며, 낼 수 있는 속도와 가속도의 일부만 쓴다.
                    </p>}
                />
            </Example>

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
            <Terms>
                <Term math='v'
                      en={<>constant <InlineMath math='\dot s'/> of the coast phase</>}
                      ko={<>coast 구간의 일정한 <InlineMath math='\dot s'/></>}/>
                <Term math='a'
                      en={<>magnitude of <InlineMath math='\ddot s'/> while accelerating and decelerating</>}
                      ko={<>가속과 감속 구간에서 <InlineMath math='\ddot s'/>의 크기</>}/>
                <Term math='T'
                      en={<>total motion time</>}
                      ko={<>전체 운동 시간</>}/>
            </Terms>
            <T
                en={<p>
                    The relation between the parameters is the area under the trapezoid. Its parallel sides are{" "}
                    <InlineMath math='T'/> and <InlineMath math='T - 2v/a'/>, its height is <InlineMath math='v'/>, and{" "}
                    <InlineMath math='s(T) = 1'/> requires
                </p>}
                ko={<p>
                    파라미터 사이의 관계는 사다리꼴의 넓이에서 나온다. 평행한 두 변은 <InlineMath math='T'/>와{" "}
                    <InlineMath math='T - 2v/a'/>이고 높이는 <InlineMath math='v'/>다.{" "}
                    <InlineMath math='s(T) = 1'/>이므로
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\frac{v}{2}\Big(T + T - \frac{2v}{a}\Big) = vT - \frac{v^2}{a} = 1'/>
            </div>
            <Terms>
                <Term math='v^2/a'
                      en={<>new term: distance in <InlineMath math='s'/> covered by the two ramps together, so the coast phase exists only if it is at most 1</>}
                      ko={<>새로 추가된 항. 가속과 감속 구간에서 지나는 <InlineMath math='s'/>의 합. 이 값이 1 이하일 때만 coast 구간이 있다</>}/>
            </Terms>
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
                    That no other time scaling is faster can be seen directly. Any admissible <InlineMath math='s(t)'/>{" "}
                    satisfies <InlineMath math='\dot s(t) \le \min(v,\ at,\ a(T - t))'/>, because it starts and ends at
                    rest and its slope is bounded by <InlineMath math='a'/>. The trapezoid equals this bound at every
                    instant. A faster motion would therefore enclose less area than 1 under <InlineMath math='\dot s'/>{" "}
                    and would not reach the goal.
                </p>}
                ko={<p>
                    이보다 빠른 time scaling이 없다는 것은 바로 확인할 수 있다. 정지에서 시작해 정지로 끝나고 기울기의
                    크기가 <InlineMath math='a'/> 이하이므로, 허용되는 모든 <InlineMath math='s(t)'/>는{" "}
                    <InlineMath math='\dot s(t) \le \min(v,\ at,\ a(T - t))'/>를 만족한다. 사다리꼴은 모든 순간에 이
                    상한과 같다. 따라서 시간을 더 줄이면 <InlineMath math='\dot s'/> 아래의 넓이가 1보다 작아져 목표에
                    도달하지 못한다.
                </p>}
            />
            <T
                en={<p>
                    For several joints the limits are first converted to limits on <InlineMath math='s'/>:{" "}
                    <InlineMath math='v = \min_i \dot\theta_{i,\max}/|\Delta\theta_i|'/> and{" "}
                    <InlineMath math='a = \min_i \ddot\theta_{i,\max}/|\Delta\theta_i|'/>. In the example of the
                    previous section <InlineMath math='v = 1.273'/> and <InlineMath math='a = 2.546'/> per second and
                    per second squared. Then <InlineMath math='v^2/a = 0.637 < 1'/>, the ramps last{" "}
                    <InlineMath math='v/a = 0.5'/> s, the coast phase 0.285 s, and{" "}
                    <InlineMath math='T = (a + v^2)/(va) = 1.285'/> s, against 1.535 s for the cubic. Without the
                    velocity limit a bang-bang motion would need <InlineMath math='T = 2/\sqrt a = 1.253'/> s.
                </p>}
                ko={<p>
                    관절이 여럿이면 먼저 관절 한계를 <InlineMath math='s'/>의 한계로 바꾼다.{" "}
                    <InlineMath math='v = \min_i \dot\theta_{i,\max}/|\Delta\theta_i|'/>,{" "}
                    <InlineMath math='a = \min_i \ddot\theta_{i,\max}/|\Delta\theta_i|'/>다. 앞 절의 예제에서는{" "}
                    <InlineMath math='v = 1.273'/> 1/s, <InlineMath math='a = 2.546'/> 1/s²다.{" "}
                    <InlineMath math='v^2/a = 0.637 < 1'/>이므로 가속과 감속에 각각 <InlineMath math='v/a = 0.5'/> s,
                    coast에 0.285 s가 걸리고 <InlineMath math='T = (a + v^2)/(va) = 1.285'/> s다. 3차 time scaling은
                    1.535 s였다. 속도 한계가 없다면 bang-bang 운동으로 <InlineMath math='T = 2/\sqrt a = 1.253'/> s가
                    걸린다.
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
            <T
                en={<p>
                    The added time has a short formula when all seven stages occur. Let <InlineMath math='J'/> be the
                    jerk limit. Each corner is replaced by a ramp of duration <InlineMath math='a/J'/>, and by symmetry
                    the acceleration phase now lasts <InlineMath math='v/a + a/J'/> and has mean speed{" "}
                    <InlineMath math='v/2'/>. The area condition becomes
                </p>}
                ko={<p>
                    일곱 단계가 모두 나타날 때 늘어나는 시간은 간단한 식으로 쓸 수 있다. jerk 한계를{" "}
                    <InlineMath math='J'/>라 한다. 모서리마다 길이 <InlineMath math='a/J'/>인 구간이 들어가므로 가속하는
                    데 걸리는 시간은 <InlineMath math='v/a + a/J'/>가 되고, 대칭이므로 그동안의 평균 속도는{" "}
                    <InlineMath math='v/2'/>다. 넓이 조건에서 다음을 얻는다.
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='T = \frac1v + \frac va + \frac aJ, \qquad \text{valid if } \frac va \ge \frac aJ \text{ and } v\Big(\frac va + \frac aJ\Big) \le 1'/>
            </div>
            <Terms>
                <Term math='J'
                      en={<>new term: limit on <InlineMath math='|\dddot s|'/> (not the Jacobian)</>}
                      ko={<>새로 추가된 항. <InlineMath math='|\dddot s|'/>의 한계. Jacobian과는 다른 기호다</>}/>
                <Term math='a/J'
                      en={<>new term: duration of one constant-jerk ramp</>}
                      ko={<>새로 추가된 항. jerk가 일정한 구간 하나의 길이</>}/>
                <Term math='v, a'
                      en={<>limits on <InlineMath math='\dot s'/> and <InlineMath math='\ddot s'/></>}
                      ko={<><InlineMath math='\dot s'/>와 <InlineMath math='\ddot s'/>의 한계</>}/>
            </Terms>
            <T
                en={<p>
                    The first condition says that the acceleration limit is reached, the second that the velocity limit
                    is reached. In the example, <InlineMath math='J = 20'/> s⁻³ gives{" "}
                    <InlineMath math='T = 0.785 + 0.5 + 0.127 = 1.413'/> s. The jerk limit costs 0.127 s, about 10 %. If
                    a condition fails, the corresponding constant phase disappears and a lower peak value has to be
                    computed.
                </p>}
                ko={<p>
                    첫째 조건은 가속도 한계에, 둘째 조건은 속도 한계에 도달한다는 뜻이다. 예제에서{" "}
                    <InlineMath math='J = 20'/> s⁻³이면 <InlineMath math='T = 0.785 + 0.5 + 0.127 = 1.413'/> s다. jerk를
                    제한하면 0.127 s, 약 10 %가 더 걸린다. 조건이 성립하지 않으면 해당하는 일정 구간이 없어지므로 더
                    낮은 최댓값을 다시 계산해야 한다.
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
            <Terms>
                <Term math='\beta_j, \dot\beta_j'
                      en={<>prescribed position and velocity at via point <InlineMath math='j'/></>}
                      ko={<>via point <InlineMath math='j'/>에서 정한 위치와 속도</>}/>
                <Term math='\Delta T_j'
                      en={<>duration of segment <InlineMath math='j'/></>}
                      ko={<>구간 <InlineMath math='j'/>의 길이</>}/>
                <Term math='a_{j0}, \dots, a_{j3}'
                      en={<>new term: coefficients of the cubic on segment <InlineMath math='j'/></>}
                      ko={<>새로 추가된 항. 구간 <InlineMath math='j'/>의 3차식 계수</>}/>
            </Terms>
            <T
                en={<p>
                    The first two coefficients are the conditions at <InlineMath math='\Delta t = 0'/>. The conditions
                    at <InlineMath math='\Delta t = \Delta T_j'/> are two linear equations for{" "}
                    <InlineMath math='a_{j2}'/> and <InlineMath math='a_{j3}'/>, with{" "}
                    <InlineMath math='D = \beta_{j+1} - \beta_j - \dot\beta_j\Delta T_j'/> and{" "}
                    <InlineMath math='E = \dot\beta_{j+1} - \dot\beta_j'/>:{" "}
                    <InlineMath math='a_{j2}\Delta T_j^2 + a_{j3}\Delta T_j^3 = D'/> and{" "}
                    <InlineMath math='2a_{j2}\Delta T_j + 3a_{j3}\Delta T_j^2 = E'/>. Eliminating{" "}
                    <InlineMath math='a_{j3}'/> gives <InlineMath math='a_{j2} = (3D - E\Delta T_j)/\Delta T_j^2'/>,
                    which is the expression above.
                </p>}
                ko={<p>
                    앞의 두 계수는 <InlineMath math='\Delta t = 0'/>에서의 조건이다.{" "}
                    <InlineMath math='\Delta t = \Delta T_j'/>에서의 조건은 <InlineMath math='a_{j2}'/>,{" "}
                    <InlineMath math='a_{j3}'/>에 대한 일차방정식 두 개다.{" "}
                    <InlineMath math='D = \beta_{j+1} - \beta_j - \dot\beta_j\Delta T_j'/>,{" "}
                    <InlineMath math='E = \dot\beta_{j+1} - \dot\beta_j'/>로 쓰면{" "}
                    <InlineMath math='a_{j2}\Delta T_j^2 + a_{j3}\Delta T_j^3 = D'/>,{" "}
                    <InlineMath math='2a_{j2}\Delta T_j + 3a_{j3}\Delta T_j^2 = E'/>다. <InlineMath math='a_{j3}'/>을
                    소거하면 <InlineMath math='a_{j2} = (3D - E\Delta T_j)/\Delta T_j^2'/>이고, 이것이 위의 식이다.
                </p>}
            />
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
                    point의 <strong>속도</strong>는 곡선의 모양을 정하는 자유 parameter이고, 적절히 고르면 모서리가
                    부드럽게 둥글어진다. 점이 두 개뿐이고 양쪽 속도가 모두 0이면 앞에서 구한 직선 3차 time scaling과
                    같아진다. 아래에서 화살표를 끌어 중간 via point 두 곳의 속도를 바꾸고 경로가 어떻게 휘는지 볼 수 있다.
                </p>}
            />
            <ViaPointTrajectory/>
            <T
                en={<p>
                    One systematic choice is to pick the interior velocities so that the acceleration is continuous as
                    well. The acceleration at the end of segment <InlineMath math='j-1'/> is{" "}
                    <InlineMath math='2a_{j-1,2} + 6a_{j-1,3}\Delta T_{j-1}'/>, at the start of segment{" "}
                    <InlineMath math='j'/> it is <InlineMath math='2a_{j2}'/>. Setting them equal, for equal durations{" "}
                    <InlineMath math='\Delta T'/>, gives
                </p>}
                ko={<p>
                    중간 속도를 체계적으로 정하는 방법 하나는 가속도까지 연속이 되게 하는 것이다. 구간{" "}
                    <InlineMath math='j-1'/>의 끝에서 가속도는{" "}
                    <InlineMath math='2a_{j-1,2} + 6a_{j-1,3}\Delta T_{j-1}'/>이고, 구간 <InlineMath math='j'/>의
                    시작에서는 <InlineMath math='2a_{j2}'/>다. 구간 길이가 모두 <InlineMath math='\Delta T'/>일 때 둘을
                    같게 두면
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\dot\beta_{j-1} + 4\dot\beta_j + \dot\beta_{j+1} = \frac{3(\beta_{j+1} - \beta_{j-1})}{\Delta T}'/>
            </div>
            <Terms>
                <Term math='\dot\beta_j'
                      en={<>unknown velocity at interior via point <InlineMath math='j'/></>}
                      ko={<>중간 via point <InlineMath math='j'/>에서의 미지수 속도</>}/>
                <Term math='\Delta T'
                      en={<>common duration of the segments</>}
                      ko={<>모든 구간의 공통 길이</>}/>
            </Terms>
            <T
                en={<p>
                    There is one equation per interior point. The matrix is tridiagonal and diagonally dominant, so the
                    system has a unique solution that is computed in time linear in the number of points. The result is
                    the cubic spline with prescribed end velocities.
                </p>}
                ko={<p>
                    중간 점마다 방정식이 하나씩 있다. 계수 행렬은 tridiagonal이고 diagonally dominant이므로 해가 하나로
                    정해지며, 점의 개수에 비례하는 시간에 풀 수 있다. 이 결과가 양 끝의 속도를 지정한 cubic spline이다.
                </p>}
            />
            <Example title={<T en={<>one interior via point</>} ko={<>중간 via point 하나</>}/>}>
                <T
                    en={<p>
                        Let <InlineMath math='\beta = 0, 1, 3'/> at <InlineMath math='t = 0, 1, 2'/> s, with zero velocity
                        at both ends. The equation is <InlineMath math='4\dot\beta_2 = 3(3 - 0) = 9'/>, so{" "}
                        <InlineMath math='\dot\beta_2 = 2.25'/>. The table compares this with two other choices.
                    </p>}
                    ko={<p>
                        <InlineMath math='t = 0, 1, 2'/> s에서 <InlineMath math='\beta = 0, 1, 3'/>이고 양 끝의 속도는 0이라
                        한다. 방정식은 <InlineMath math='4\dot\beta_2 = 3(3 - 0) = 9'/>이므로{" "}
                        <InlineMath math='\dot\beta_2 = 2.25'/>다. 다른 두 선택과 비교하면 다음과 같다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <table className="table-center text-sm">
                        <thead>
                            <tr className="border-b border-border text-muted">
                                <th className="px-3 py-1.5"><InlineMath math='\dot\beta_2'/></th>
                                <th className="px-3 py-1.5"><T en={<>acceleration just before</>} ko={<>직전의 가속도</>}/></th>
                                <th className="px-3 py-1.5"><T en={<>just after</>} ko={<>직후의 가속도</>}/></th>
                                <th className="px-3 py-1.5"><T en={<>jump</>} ko={<>차이</>}/></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5">0</td>
                                <td className="px-3 py-1.5"><InlineMath math='-6'/></td>
                                <td className="px-3 py-1.5">12</td>
                                <td className="px-3 py-1.5">18</td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5">1.5</td>
                                <td className="px-3 py-1.5">0</td>
                                <td className="px-3 py-1.5">6</td>
                                <td className="px-3 py-1.5">6</td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5">2.25</td>
                                <td className="px-3 py-1.5">3</td>
                                <td className="px-3 py-1.5">3</td>
                                <td className="px-3 py-1.5">0</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <T
                    en={<p>
                        With <InlineMath math='\dot\beta_2 = 0'/> the joint stops in the middle of the motion. A via
                        velocity that is too large has the opposite effect: the curve overshoots the neighbouring points,
                        which can violate joint limits although all via points respect them.
                    </p>}
                    ko={<p>
                        <InlineMath math='\dot\beta_2 = 0'/>이면 관절이 운동 도중에 멈춘다. 반대로 속도를 너무 크게 잡으면
                        곡선이 이웃한 점을 지나쳤다가 돌아온다. 이때는 모든 via point가 관절 한계 안에 있어도 그 사이에서
                        한계를 넘을 수 있다.
                    </p>}
                />
            </Example>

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
            <Terms>
                <Term math='m(s)'
                      en={<>new term: effective inertia vector along the path, <InlineMath math='M\theta^{\prime}'/></>}
                      ko={<>새로 추가된 항. 경로 방향의 effective inertia 벡터 <InlineMath math='M\theta^{\prime}'/></>}/>
                <Term math='c(s)'
                      en={<>new term: coefficient of the velocity-product and curvature terms</>}
                      ko={<>새로 추가된 항. velocity-product 항과 곡률 항의 계수</>}/>
                <Term math='g(s)'
                      en={<>gravity vector on the path</>}
                      ko={<>경로 위의 중력 벡터</>}/>
                <Term math='\Gamma'
                      en={<>Christoffel symbols of the mass matrix, from Chapter 8</>}
                      ko={<>mass matrix의 Christoffel symbol. 8장에서 정의했다</>}/>
                <Term math='L_i, U_i'
                      en={<>new term: smallest and largest <InlineMath math='\ddot s'/> that actuator <InlineMath math='i'/> allows</>}
                      ko={<>새로 추가된 항. actuator <InlineMath math='i'/>가 허용하는 <InlineMath math='\ddot s'/>의 최솟값과 최댓값</>}/>
                <Term math='L, U'
                      en={<>new term: bounds on <InlineMath math='\ddot s'/> with all actuators taken together</>}
                      ko={<>새로 추가된 항. 모든 actuator를 함께 고려한 <InlineMath math='\ddot s'/>의 하한과 상한</>}/>
            </Terms>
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
            <Terms>
                <Term math='\dot s(s)'
                      en={<>new term: speed of the time scaling as a function of the position on the path, a curve in the phase plane</>}
                      ko={<>새로 추가된 항. 경로 위의 위치에 따른 time scaling의 속력. phase plane의 곡선이다</>}/>
                <Term math='T'
                      en={<>total motion time</>}
                      ko={<>전체 운동 시간</>}/>
            </Terms>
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
            <Theorem title={<T en={<>optimality of the single switch</>} ko={<>전환이 한 번인 해의 최적성</>}/>}>
                <T
                    en={<p>
                        Let <InlineMath math='F(s)'/> be the solution of <InlineMath math='\ddot s = U'/> starting at{" "}
                        <InlineMath math='(0,0)'/> and <InlineMath math='B(s)'/> the solution of{" "}
                        <InlineMath math='\ddot s = L'/> ending at <InlineMath math='(1,0)'/>. If{" "}
                        <InlineMath math='\min(F(s), B(s))'/> stays below the velocity limit curve, it is the time-optimal
                        time scaling.
                    </p>}
                    ko={<p>
                        <InlineMath math='(0,0)'/>에서 시작하는 <InlineMath math='\ddot s = U'/>의 해를{" "}
                        <InlineMath math='F(s)'/>, <InlineMath math='(1,0)'/>에서 끝나는 <InlineMath math='\ddot s = L'/>의
                        해를 <InlineMath math='B(s)'/>라 한다. <InlineMath math='\min(F(s), B(s))'/>가 velocity limit curve
                        아래에 있으면, 이것이 time-optimal time scaling이다.
                    </p>}
                />
            </Theorem>
            <Proof>
                <T
                    en={<p>
                        Write a time scaling as a curve <InlineMath math='y(s) = \dot s'/>. Since{" "}
                        <InlineMath math='\ddot s = \frac{d\dot s}{ds}\dot s'/>, its slope is{" "}
                        <InlineMath math='y^{\prime} = \ddot s/y'/> and satisfies{" "}
                        <InlineMath math='L(s,y)/y \le y^{\prime} \le U(s,y)/y'/>. Suppose a feasible curve rises above{" "}
                        <InlineMath math='F'/>. At the point where it crosses, both have the same{" "}
                        <InlineMath math='(s, \dot s)'/>, and <InlineMath math='F'/> has the largest slope that is allowed
                        there. By the comparison principle for differential equations, a curve with{" "}
                        <InlineMath math='y^{\prime} \le U/y'/> that starts on or below <InlineMath math='F'/> cannot get
                        above it. The same argument, run backward from the goal, gives <InlineMath math='y \le B'/>. Every
                        feasible curve therefore lies below <InlineMath math='\min(F, B)'/>, and{" "}
                        <InlineMath math='\int_0^1 ds/y'/> is smallest for the largest <InlineMath math='y'/>.
                    </p>}
                    ko={<p>
                        time scaling을 곡선 <InlineMath math='y(s) = \dot s'/>로 쓴다.{" "}
                        <InlineMath math='\ddot s = \frac{d\dot s}{ds}\dot s'/>이므로 기울기는{" "}
                        <InlineMath math='y^{\prime} = \ddot s/y'/>이고{" "}
                        <InlineMath math='L(s,y)/y \le y^{\prime} \le U(s,y)/y'/>를 만족한다. 실현 가능한 곡선이{" "}
                        <InlineMath math='F'/> 위로 올라간다고 해 보자. 교차하는 점에서 둘은 같은{" "}
                        <InlineMath math='(s, \dot s)'/>를 갖고, <InlineMath math='F'/>의 기울기는 그 점에서 허용되는
                        최댓값이다. 미분방정식의 comparison principle에 따라, <InlineMath math='y^{\prime} \le U/y'/>이고{" "}
                        <InlineMath math='F'/> 위나 아래에서 시작한 곡선은 <InlineMath math='F'/>보다 커질 수 없다.
                        목표점에서 거꾸로 같은 논증을 하면 <InlineMath math='y \le B'/>다. 따라서 실현 가능한 곡선은 모두{" "}
                        <InlineMath math='\min(F, B)'/> 이하이고, <InlineMath math='\int_0^1 ds/y'/>는{" "}
                        <InlineMath math='y'/>가 가장 클 때 가장 작다.
                    </p>}
                />
            </Proof>
            <Example title={<T en={<>lifting a mass</>} ko={<>물체 들어 올리기</>}/>}>
                <T
                    en={<p>
                        A vertical axis lifts <InlineMath math='m = 2'/> kg by 1 m along a straight path,{" "}
                        <InlineMath math='x = s'/>, with an actuator force <InlineMath math='|f| \le 30'/> N. The equation
                        of motion <InlineMath math='m\ddot s + mg = f'/> gives constant limits:
                    </p>}
                    ko={<p>
                        수직축이 <InlineMath math='m = 2'/> kg의 물체를 직선 경로 <InlineMath math='x = s'/>를 따라 1 m 들어
                        올린다. actuator의 힘은 <InlineMath math='|f| \le 30'/> N이다. 운동 방정식{" "}
                        <InlineMath math='m\ddot s + mg = f'/>에서 한계는 상수다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='U = \frac{30 - 19.62}{2} = 5.19\ \mathrm{m/s^2}, \qquad L = \frac{-30 - 19.62}{2} = -24.81\ \mathrm{m/s^2}'/>
                </div>
                <Terms>
                    <Term math='U, L'
                          en={<>largest and smallest acceleration that the actuator can produce</>}
                          ko={<>actuator가 낼 수 있는 가장 큰 가속도와 가장 작은 가속도</>}/>
                </Terms>
                <T
                    en={<p>
                        In the phase plane <InlineMath math='F^2 = 2Us'/> and <InlineMath math='B^2 = 2|L|(1 - s)'/>. They
                        meet at
                    </p>}
                    ko={<p>
                        phase plane에서 <InlineMath math='F^2 = 2Us'/>, <InlineMath math='B^2 = 2|L|(1 - s)'/>이고, 두
                        곡선은 다음 점에서 만난다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='s^* = \frac{|L|}{U + |L|} = \frac{24.81}{30} = 0.827, \qquad \dot s^* = \sqrt{2 \cdot 5.19 \cdot 0.827} = 2.93\ \mathrm{m/s}'/>
                </div>
                <Terms>
                    <Term math='s^*, \dot s^*'
                          en={<>new term: position and speed at the switch from maximum acceleration to maximum deceleration</>}
                          ko={<>새로 추가된 항. 최대 가속에서 최대 감속으로 바뀌는 점의 위치와 속력</>}/>
                </Terms>
                <T
                    en={<p>
                        The acceleration phase takes <InlineMath math='\dot s^*/U = 0.565'/> s, the deceleration phase{" "}
                        <InlineMath math='\dot s^*/|L| = 0.118'/> s, and <InlineMath math='T = 0.683'/> s. Gravity helps
                        while braking, so the switch comes late. A cubic time scaling must respect the smaller of the two
                        limits at both ends and needs <InlineMath math='T = \sqrt{6/5.19} = 1.075'/> s.
                    </p>}
                    ko={<p>
                        가속에 <InlineMath math='\dot s^*/U = 0.565'/> s, 감속에 <InlineMath math='\dot s^*/|L| = 0.118'/>{" "}
                        s가 걸려 <InlineMath math='T = 0.683'/> s다. 감속할 때는 중력이 도와주므로 전환이 늦게 일어난다. 3차
                        time scaling은 양 끝에서 둘 중 작은 한계를 지켜야 하므로{" "}
                        <InlineMath math='T = \sqrt{6/5.19} = 1.075'/> s가 걸린다.
                    </p>}
                />
            </Example>
            <T
                en={<p>
                    For a robot arm <InlineMath math='L'/> and <InlineMath math='U'/> change with <InlineMath math='s'/>{" "}
                    and <InlineMath math='\dot s'/>, and the two curves are integrated numerically.
                </p>}
                ko={<p>
                    로봇 팔에서는 <InlineMath math='L'/>과 <InlineMath math='U'/>가 <InlineMath math='s'/>와{" "}
                    <InlineMath math='\dot s'/>에 따라 변하므로 두 곡선을 수치적으로 적분한다.
                </p>}
            />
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
            <Example title={<T en={<>a path that needs more than one switch</>} ko={<>전환이 한 번으로 끝나지 않는 경로</>}/>}>
                <T
                    en={<p>
                        A Cartesian robot moves a mass along a circle of radius <InlineMath math='\rho'/>,{" "}
                        <InlineMath math='x = \rho\cos\psi'/>, <InlineMath math='y = \rho\sin\psi'/>, with separate
                        actuators for <InlineMath math='x'/> and <InlineMath math='y'/>, each limited to a force{" "}
                        <InlineMath math='F'/>. The angle <InlineMath math='\psi'/> plays the role of{" "}
                        <InlineMath math='s'/>. With <InlineMath math='a = F/(m\rho)'/> the two limits are
                    </p>}
                    ko={<p>
                        Cartesian robot이 반지름 <InlineMath math='\rho'/>인 원 <InlineMath math='x = \rho\cos\psi'/>,{" "}
                        <InlineMath math='y = \rho\sin\psi'/>를 따라 질량 <InlineMath math='m'/>을 옮긴다.{" "}
                        <InlineMath math='x'/>와 <InlineMath math='y'/>의 actuator는 따로 있고 각각 힘{" "}
                        <InlineMath math='F'/>까지 낸다. 각 <InlineMath math='\psi'/>가 <InlineMath math='s'/>의 역할을
                        한다. <InlineMath math='a = F/(m\rho)'/>라 하면 두 한계는 다음과 같다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='|\sin\psi\;\ddot\psi + \cos\psi\;\dot\psi^2| \le a, \qquad |\cos\psi\;\ddot\psi - \sin\psi\;\dot\psi^2| \le a'/>
                </div>
                <Terms>
                    <Term math='\psi'
                          en={<>new term: angle on the circle, used as path parameter</>}
                          ko={<>새로 추가된 항. 원 위의 각. path parameter로 쓴다</>}/>
                    <Term math='a'
                          en={<>new term: largest angular acceleration <InlineMath math='F/(m\rho)'/> that one actuator can produce</>}
                          ko={<>새로 추가된 항. actuator 하나가 낼 수 있는 최대 각가속도 <InlineMath math='F/(m\rho)'/></>}/>
                </Terms>
                <T
                    en={<p>
                        Eliminating <InlineMath math='\ddot\psi'/> (multiply the first expression by{" "}
                        <InlineMath math='\cos\psi'/>, the second by <InlineMath math='\sin\psi'/> and subtract) shows that{" "}
                        <InlineMath math='\dot\psi^2 \le a(|\sin\psi| + |\cos\psi|)'/>. This is the velocity limit curve. It
                        has the value <InlineMath math='\sqrt2\,a'/> at <InlineMath math='45^\circ'/> and dips to{" "}
                        <InlineMath math='a'/> at <InlineMath math='90^\circ'/>, where the path runs along{" "}
                        <InlineMath math='x'/> and only one actuator can supply the centripetal force.
                    </p>}
                    ko={<p>
                        첫째 식에 <InlineMath math='\cos\psi'/>, 둘째 식에 <InlineMath math='\sin\psi'/>를 곱하고 빼서{" "}
                        <InlineMath math='\ddot\psi'/>를 소거하면{" "}
                        <InlineMath math='\dot\psi^2 \le a(|\sin\psi| + |\cos\psi|)'/>가 나온다. 이것이 velocity limit
                        curve다. <InlineMath math='45^\circ'/>에서 <InlineMath math='\sqrt2\,a'/>이고{" "}
                        <InlineMath math='90^\circ'/>에서는 <InlineMath math='a'/>까지 내려간다.{" "}
                        <InlineMath math='90^\circ'/>에서는 경로가 <InlineMath math='x'/> 방향이어서 구심력을 낼 수 있는
                        actuator가 하나뿐이다.
                    </p>}
                />
                <T
                    en={<ul className="list-disc pl-6 space-y-1">
                        <li>
                            <strong>Quarter circle, <InlineMath math='0^\circ'/> to <InlineMath math='90^\circ'/>, rest to rest.</strong>{" "}
                            The forward curve reaches <InlineMath math='\dot\psi^2 = 1.106\,a'/> at{" "}
                            <InlineMath math='45^\circ'/>, below the limit <InlineMath math='1.414\,a'/>. By symmetry the
                            backward curve meets it there. One switch suffices, and <InlineMath math='T = 2.55/\sqrt a'/>.
                        </li>
                        <li>
                            <strong>Half circle, <InlineMath math='0^\circ'/> to <InlineMath math='180^\circ'/>.</strong>{" "}
                            The forward curve continues to grow and hits the limit curve at <InlineMath math='63.5^\circ'/>,
                            the backward curve at <InlineMath math='116.5^\circ'/>. They never meet, so a single switch is
                            infeasible. The optimal motion switches at <InlineMath math='48.5^\circ'/> to deceleration,
                            touches the limit curve at <InlineMath math='90^\circ'/> with{" "}
                            <InlineMath math='\dot\psi^2 = a'/>, accelerates again, and switches for the last time at{" "}
                            <InlineMath math='131.5^\circ'/>. The time is <InlineMath math='T = 4.08/\sqrt a'/>.
                        </li>
                    </ul>}
                    ko={<ul className="list-disc pl-6 space-y-1">
                        <li>
                            <strong><InlineMath math='0^\circ'/>에서 <InlineMath math='90^\circ'/>로 가는 사분원, 양 끝에서 정지.</strong>{" "}
                            앞으로 적분한 곡선은 <InlineMath math='45^\circ'/>에서{" "}
                            <InlineMath math='\dot\psi^2 = 1.106\,a'/>에 이르고 한계 <InlineMath math='1.414\,a'/>보다 작다.
                            대칭이므로 뒤로 적분한 곡선도 여기서 만난다. 전환 한 번으로 충분하고{" "}
                            <InlineMath math='T = 2.55/\sqrt a'/>다.
                        </li>
                        <li>
                            <strong><InlineMath math='0^\circ'/>에서 <InlineMath math='180^\circ'/>로 가는 반원.</strong>{" "}
                            앞으로 적분한 곡선은 계속 커져 <InlineMath math='63.5^\circ'/>에서 한계 곡선에 닿고, 뒤로 적분한
                            곡선은 <InlineMath math='116.5^\circ'/>에서 닿는다. 둘이 만나지 않으므로 전환 한 번으로는
                            불가능하다. 최적 운동은 <InlineMath math='48.5^\circ'/>에서 감속으로 전환하고,{" "}
                            <InlineMath math='90^\circ'/>에서 <InlineMath math='\dot\psi^2 = a'/>로 한계 곡선에 닿은 뒤 다시
                            가속하고, <InlineMath math='131.5^\circ'/>에서 마지막으로 전환한다. 시간은{" "}
                            <InlineMath math='T = 4.08/\sqrt a'/>다.
                        </li>
                    </ul>}
                />
                <T
                    en={<p>
                        At <InlineMath math='90^\circ'/> the coefficient <InlineMath math='\cos\psi'/> of{" "}
                        <InlineMath math='\ddot\psi'/> in the second limit is zero. The point where the optimal motion
                        touches the limit curve is a zero-inertia point, one of the special cases mentioned above.
                    </p>}
                    ko={<p>
                        <InlineMath math='90^\circ'/>에서는 둘째 한계에서 <InlineMath math='\ddot\psi'/>의 계수{" "}
                        <InlineMath math='\cos\psi'/>가 0이다. 최적 운동이 한계 곡선에 닿는 점은 위에서 특수한 경우로 언급한
                        zero-inertia point다.
                    </p>}
                />
            </Example>
            <T
                en={<p>
                    The phase-plane method was published in 1985 by Bobrow, Dubowsky and Gibson
                    (<a href="https://doi.org/10.1177/027836498500400301" target="_blank" rel="noopener noreferrer">Time-Optimal Control of Robotic Manipulators Along Specified Paths</a>,
                    International Journal of Robotics Research) and, separately, by Shin and McKay
                    (<em>Minimum-Time Control of Robotic Manipulators with Geometric Path Constraints</em>, IEEE
                    Transactions on Automatic Control 30(6)). In numerical work the path is divided into{" "}
                    <InlineMath math='N'/> intervals, and the limits are linear in <InlineMath math='\ddot s'/> and{" "}
                    <InlineMath math='\dot s^2'/> at each grid point. The computation time grows linearly with{" "}
                    <InlineMath math='N'/>. The integration needs small steps close to the limit curve, where{" "}
                    <InlineMath math='U - L'/> goes to zero, and near <InlineMath math='\dot s = 0'/>, where the slope{" "}
                    <InlineMath math='\ddot s/\dot s'/> is unbounded. Using <InlineMath math='\dot s^2'/> as the
                    variable removes the second difficulty, since <InlineMath math='d(\dot s^2)/ds = 2\ddot s'/>.
                </p>}
                ko={<p>
                    phase plane 방법은 1985년에 Bobrow, Dubowsky,
                    Gibson(<a href="https://doi.org/10.1177/027836498500400301" target="_blank" rel="noopener noreferrer">Time-Optimal Control of Robotic Manipulators Along Specified Paths</a>,
                    International Journal of Robotics Research)과 Shin,
                    McKay(<em>Minimum-Time Control of Robotic Manipulators with Geometric Path Constraints</em>, IEEE
                    Transactions on Automatic Control 30(6))가 각각 발표했다. 수치 계산에서는 경로를{" "}
                    <InlineMath math='N'/>개 구간으로 나눈다. 각 격자점에서 한계는 <InlineMath math='\ddot s'/>와{" "}
                    <InlineMath math='\dot s^2'/>에 대해 선형이고, 계산 시간은 <InlineMath math='N'/>에 비례한다.{" "}
                    <InlineMath math='U - L'/>이 0에 가까워지는 한계 곡선 근처와 기울기{" "}
                    <InlineMath math='\ddot s/\dot s'/>가 한없이 커지는 <InlineMath math='\dot s = 0'/> 근처에서는 적분
                    간격을 작게 잡아야 한다. <InlineMath math='d(\dot s^2)/ds = 2\ddot s'/>이므로{" "}
                    <InlineMath math='\dot s^2'/>을 변수로 쓰면 <InlineMath math='\dot s = 0'/>에서의 문제는 없어진다.
                </p>}
            />
        </>
    )
}

export default Chapter9
