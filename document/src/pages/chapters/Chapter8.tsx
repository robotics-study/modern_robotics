import {BlockMath, InlineMath} from "../../components/math/Tex";
import GearedMotor from "../../components/pages/chapter8/GearedMotor";
import MassMatrixEllipse from "../../components/pages/chapter8/MassMatrixEllipse";
import NewtonEulerPasses from "../../components/pages/chapter8/NewtonEulerPasses";
import TwoRDynamics from "../../components/pages/chapter8/TwoRDynamics";
import {T} from "../../libs/i18n";

const Chapter8 = () => {
    return (
        <>
            <T en={<h2>The Equations of Motion</h2>} ko={<h2>운동 방정식</h2>}/>
            <T
                en={<p>
                    Kinematics answers <em>where</em> a robot can go; <strong>dynamics</strong> answers what forces and
                    torques make it go there. For an open chain the relationship between joint torques and joint motion
                    is captured by the <strong>equations of motion</strong>,
                </p>}
                ko={<p>
                    kinematics는 로봇이 <em>어디로</em> 갈 수 있는지 답하고, <strong>dynamics</strong>는 어떤 힘과 토크가
                    로봇을 그곳으로 가게 하는지 답한다. Open Chain에서 관절 토크와 관절 운동 사이의 관계는{" "}
                    <strong>운동 방정식</strong>으로 표현된다.
                </p>}
            />
            <BlockMath math={`\\tau = M(\\theta)\\,\\ddot\\theta + h(\\theta, \\dot\\theta)`}/>
            <T
                en={<p>
                    Here <InlineMath math='M(\theta)'/> is the <InlineMath math='n \times n'/>{" "}
                    <strong>mass matrix</strong>: symmetric, positive definite, and configuration-dependent, because
                    a folded arm and an extended one have different inertia. The term{" "}
                    <InlineMath math='h(\theta, \dot\theta)'/> lumps together everything that is not proportional to
                    acceleration: <strong>centripetal</strong> and <strong>Coriolis</strong> forces (quadratic in{" "}
                    <InlineMath math='\dot\theta'/>), <strong>gravity</strong>, and friction. The equation can be used in two
                    directions:
                </p>}
                ko={<p>
                    여기서 <InlineMath math='M(\theta)'/>는 <InlineMath math='n \times n'/>{" "}
                    <strong>mass matrix</strong>다. 대칭이고 positive definite다. 팔을 접었을 때와 폈을 때의 관성이 다르므로
                    configuration에 따라 값이 바뀐다. <InlineMath math='h(\theta, \dot\theta)'/>는 가속도에 비례하지
                    않는 항을 모두 모은 것이다. <strong>centripetal</strong> force와 <strong>Coriolis</strong> force
                    (<InlineMath math='\dot\theta'/>에 대한 이차항), <strong>중력</strong>, 마찰이 여기에 들어간다. 이
                    방정식을 어느 쪽으로 푸느냐에 따라 두 문제로 나뉜다:
                </p>}
            />
            <T
                en={<ul className="list-disc pl-6 space-y-1">
                    <li>
                        <strong>Inverse dynamics</strong>: given a desired motion{" "}
                        <InlineMath math='(\theta, \dot\theta, \ddot\theta)'/>, compute the torques{" "}
                        <InlineMath math='\tau'/> that produce it. A controller uses this to compute its motor
                        commands.
                    </li>
                    <li>
                        <strong>Forward dynamics</strong>: given the current state and the applied torques{" "}
                        <InlineMath math='(\theta, \dot\theta, \tau)'/>, solve for the resulting acceleration{" "}
                        <InlineMath math='\ddot\theta = M^{-1}(\theta)\big(\tau - h(\theta, \dot\theta)\big)'/>. This is
                        the basis of <strong>simulation</strong>.
                    </li>
                </ul>}
                ko={<ul className="list-disc pl-6 space-y-1">
                    <li>
                        <strong>Inverse dynamics</strong>: 원하는 운동{" "}
                        <InlineMath math='(\theta, \dot\theta, \ddot\theta)'/>이 주어졌을 때 필요한 토크{" "}
                        <InlineMath math='\tau'/>를 계산한다. 제어기가 모터에 내릴 토크 명령을 구할 때 쓴다.
                    </li>
                    <li>
                        <strong>Forward dynamics</strong>: 현재 상태와 가해진 토크{" "}
                        <InlineMath math='(\theta, \dot\theta, \tau)'/>가 주어졌을 때 생기는 가속도{" "}
                        <InlineMath math='\ddot\theta = M^{-1}(\theta)\big(\tau - h(\theta, \dot\theta)\big)'/>를 구한다.
                        이것이 <strong>시뮬레이션</strong>의 기초다.
                    </li>
                </ul>}
            />
            <T
                en={<p>
                    There are two standard routes to these equations. The <strong>Lagrangian</strong> formulation is
                    energy-based: choose <strong>generalized coordinates</strong> <InlineMath math='q'/> (for a fully
                    actuated open chain, simply the joint values <InlineMath math='\theta'/>), form the Lagrangian from
                    kinetic minus potential energy, and differentiate:
                </p>}
                ko={<p>
                    이 방정식을 유도하는 표준적인 방법은 두 가지다. <strong>Lagrangian</strong> 정식화는 에너지에서 출발한다.{" "}
                    <strong>generalized coordinates</strong> <InlineMath math='q'/>를 고르고 (모든 관절이 구동되는 Open Chain에서는
                    관절 값 <InlineMath math='\theta'/>를 그대로 쓴다), 운동 에너지에서 위치 에너지를 뺀 Lagrangian을 만들어
                    미분한다:
                </p>}
            />
            <BlockMath math={`\\mathcal{L}(q, \\dot q) = \\mathcal{K}(q, \\dot q) - \\mathcal{P}(q), \\qquad
\\tau = \\frac{d}{dt}\\frac{\\partial \\mathcal{L}}{\\partial \\dot q} - \\frac{\\partial \\mathcal{L}}{\\partial q}`}/>
            <T
                en={<p>
                    Start with a one-dimensional example. A particle of mass <InlineMath math='m'/> moves on
                    a vertical line with height <InlineMath math='x'/>, pushed up by a force <InlineMath math='f'/>{" "}
                    under gravity <InlineMath math='g'/>:
                </p>}
                ko={<p>
                    1차원 예제는 다음과 같다. 질량이 <InlineMath math='m'/>인 질점이 수직선 위를 움직인다. 높이는{" "}
                    <InlineMath math='x'/>, 중력 가속도는 <InlineMath math='g'/>이고, 힘{" "}
                    <InlineMath math='f'/>가 질점을 위로 민다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\mathcal{L} = \\tfrac12 m\\dot x^2 - mgx
\\;\\;\\Longrightarrow\\;\\;
f = \\frac{d}{dt}\\frac{\\partial \\mathcal{L}}{\\partial \\dot x} - \\frac{\\partial \\mathcal{L}}{\\partial x}
= m\\ddot x + mg`}/>
            </div>
            <T
                en={<p>
                    which is Newton's <InlineMath math='f - mg = m\ddot x'/>. The{" "}
                    <strong>Newton&ndash;Euler</strong> formulation instead applies rigid-body force balances
                    recursively along the chain and stays efficient for any number of joints. We work the Lagrangian
                    route by hand on a 2R arm first.
                </p>}
                ko={<p>
                    Newton의 <InlineMath math='f - mg = m\ddot x'/> 그대로다.{" "}
                    <strong>Newton&ndash;Euler</strong> 정식화는 강체의 힘 평형식을 체인을 따라 재귀적으로 적용하며, 관절
                    수가 늘어도 효율적이다. 먼저 2R 팔을 Lagrangian 방식으로 유도한다.
                </p>}
            />

            <T en={<h2>Lagrangian Dynamics of a 2R Arm</h2>} ko={<h2>2R 팔의 Lagrangian Dynamics</h2>}/>
            <T
                en={<p>
                    Take the planar 2R arm with point masses <InlineMath math='m_1, m_2'/> at the ends of links of
                    length <InlineMath math='L_1, L_2'/>, gravity <InlineMath math='g'/> acting in{" "}
                    <InlineMath math='-\hat y'/>. The derivation is five short steps.
                </p>}
                ko={<p>
                    길이 <InlineMath math='L_1, L_2'/>인 링크 끝에 점질량 <InlineMath math='m_1, m_2'/>가 달리고, 중력{" "}
                    <InlineMath math='g'/>가 <InlineMath math='-\hat y'/> 방향으로 작용하는 평면 2R 팔을
                    생각한다. 유도는 다섯 단계다.
                </p>}
            />
            <ol className="list-decimal pl-6 space-y-1">
                <li>
                    <T
                        en={<span>Write the mass positions from the joint angles:</span>}
                        ko={<span>질량의 위치를 관절 각으로 쓴다:</span>}
                    />
                    <div className="overflow-x-auto">
                        <BlockMath math={`\\begin{bmatrix} x_1 \\\\ y_1 \\end{bmatrix} =
\\begin{bmatrix} L_1\\cos\\theta_1 \\\\ L_1\\sin\\theta_1 \\end{bmatrix}, \\qquad
\\begin{bmatrix} x_2 \\\\ y_2 \\end{bmatrix} =
\\begin{bmatrix} L_1\\cos\\theta_1 + L_2\\cos(\\theta_1{+}\\theta_2) \\\\ L_1\\sin\\theta_1 + L_2\\sin(\\theta_1{+}\\theta_2) \\end{bmatrix}`}/>
                    </div>
                </li>
                <li>
                    <T
                        en={<span>Differentiate in time for the velocities (chain rule through{" "}
                            <InlineMath math='\theta_1(t), \theta_2(t)'/>):</span>}
                        ko={<span>시간으로 미분해 속도를 구한다 (<InlineMath math='\theta_1(t), \theta_2(t)'/>에
                            chain rule 적용):</span>}
                    />
                    <div className="overflow-x-auto">
                        <BlockMath math={`\\begin{gathered} \\dot x_2 = -L_1\\dot\\theta_1\\sin\\theta_1 - L_2(\\dot\\theta_1{+}\\dot\\theta_2)\\sin(\\theta_1{+}\\theta_2), \\\\[6pt] \\dot y_2 = L_1\\dot\\theta_1\\cos\\theta_1 + L_2(\\dot\\theta_1{+}\\dot\\theta_2)\\cos(\\theta_1{+}\\theta_2) \\end{gathered}`}/>
                    </div>
                </li>
                <li>
                    <T
                        en={<span>Kinetic energy <InlineMath math='\mathcal{K}_i = \tfrac12 m_i(\dot x_i^2 + \dot y_i^2)'/>.
                            Squaring and adding, the cross terms collect into a{" "}
                            <InlineMath math='\cos\theta_2'/>:</span>}
                        ko={<span>운동 에너지 <InlineMath math='\mathcal{K}_i = \tfrac12 m_i(\dot x_i^2 + \dot y_i^2)'/>를
                            구한다. 제곱해 더하면 교차항이 <InlineMath math='\cos\theta_2'/>로 모인다:</span>}
                    />
                    <div className="overflow-x-auto">
                        <BlockMath math={`\\begin{gathered} \\mathcal{K}_1 = \\tfrac12 m_1 L_1^2\\dot\\theta_1^2, \\\\[6pt] \\mathcal{K}_2 = \\tfrac12 m_2\\Big( (L_1^2 + 2L_1L_2\\cos\\theta_2 + L_2^2)\\dot\\theta_1^2
+ 2(L_2^2 + L_1L_2\\cos\\theta_2)\\dot\\theta_1\\dot\\theta_2 + L_2^2\\dot\\theta_2^2 \\Big) \\end{gathered}`}/>
                    </div>
                </li>
                <li>
                    <T
                        en={<span>Potential energy is just <InlineMath math='m g y'/> for each mass:</span>}
                        ko={<span>위치 에너지는 각 질량에 대해 <InlineMath math='m g y'/>다:</span>}
                    />
                    <BlockMath math={`\\mathcal{P}_1 = m_1 g L_1\\sin\\theta_1, \\qquad
\\mathcal{P}_2 = m_2 g\\big(L_1\\sin\\theta_1 + L_2\\sin(\\theta_1{+}\\theta_2)\\big)`}/>
                </li>
                <li>
                    <T
                        en={<span>Apply{" "}
                            <InlineMath math='\tau_i = \tfrac{d}{dt}\,\partial\mathcal{L}/\partial\dot\theta_i - \partial\mathcal{L}/\partial\theta_i'/>{" "}
                            for <InlineMath math='i = 1, 2'/>. The time derivative of{" "}
                            <InlineMath math='\partial\mathcal{L}/\partial\dot\theta_i'/> produces the{" "}
                            <InlineMath math='\ddot\theta'/> terms plus <InlineMath math='\dot\theta'/>-squared terms
                            (from differentiating <InlineMath math='\cos\theta_2'/> in time), and{" "}
                            <InlineMath math='\partial\mathcal{L}/\partial\theta_i'/> contributes the rest:</span>}
                        ko={<span><InlineMath math='i = 1, 2'/>에 대해{" "}
                            <InlineMath math='\tau_i = \tfrac{d}{dt}\,\partial\mathcal{L}/\partial\dot\theta_i - \partial\mathcal{L}/\partial\theta_i'/>를
                            적용한다. <InlineMath math='\partial\mathcal{L}/\partial\dot\theta_i'/>의 시간 미분이{" "}
                            <InlineMath math='\ddot\theta'/> 항과 (<InlineMath math='\cos\theta_2'/>를 시간 미분하며
                            나오는) <InlineMath math='\dot\theta'/> 제곱 항이 나오고, 나머지 항은{" "}
                            <InlineMath math='\partial\mathcal{L}/\partial\theta_i'/>에서 나온다:</span>}
                    />
                    <div className="overflow-x-auto">
                        <BlockMath math={`\\begin{aligned}
\\tau_1 &= \\big(m_1L_1^2 + m_2(L_1^2 + 2L_1L_2\\cos\\theta_2 + L_2^2)\\big)\\ddot\\theta_1
+ m_2(L_1L_2\\cos\\theta_2 + L_2^2)\\ddot\\theta_2\\\\
&\\quad - m_2L_1L_2\\sin\\theta_2\\,(2\\dot\\theta_1\\dot\\theta_2 + \\dot\\theta_2^2)
+ (m_1{+}m_2)L_1g\\cos\\theta_1 + m_2gL_2\\cos(\\theta_1{+}\\theta_2)\\\\[4pt]
\\tau_2 &= m_2(L_1L_2\\cos\\theta_2 + L_2^2)\\ddot\\theta_1 + m_2L_2^2\\ddot\\theta_2
+ m_2L_1L_2\\dot\\theta_1^2\\sin\\theta_2 + m_2gL_2\\cos(\\theta_1{+}\\theta_2)
\\end{aligned}`}/>
                    </div>
                </li>
            </ol>
            <T
                en={<p>
                    Gathering terms into <InlineMath math='\tau = M(\theta)\ddot\theta + c(\theta,\dot\theta) + g(\theta)'/>:
                </p>}
                ko={<p>
                    항을 <InlineMath math='\tau = M(\theta)\ddot\theta + c(\theta,\dot\theta) + g(\theta)'/> 꼴로 정리하면:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`M(\\theta) = \\begin{bmatrix} m_1 L_1^2 + m_2\\big(L_1^2 + 2 L_1 L_2 \\cos\\theta_2 + L_2^2\\big) & m_2\\big(L_1 L_2 \\cos\\theta_2 + L_2^2\\big) \\\\[4pt] m_2\\big(L_1 L_2 \\cos\\theta_2 + L_2^2\\big) & m_2 L_2^2 \\end{bmatrix}`}/>
            </div>
            <div className="overflow-x-auto">
                <BlockMath math={`\\begin{gathered} c(\\theta, \\dot\\theta) = \\begin{bmatrix} -m_2 L_1 L_2 \\sin\\theta_2\\,\\big(2\\dot\\theta_1\\dot\\theta_2 + \\dot\\theta_2^2\\big) \\\\[4pt] m_2 L_1 L_2\\,\\dot\\theta_1^2 \\sin\\theta_2 \\end{bmatrix}, \\\\[6pt] g(\\theta) = \\begin{bmatrix} (m_1 + m_2) L_1 g \\cos\\theta_1 + m_2 g L_2 \\cos(\\theta_1 + \\theta_2) \\\\[4pt] m_2 g L_2 \\cos(\\theta_1 + \\theta_2) \\end{bmatrix} \\end{gathered}`}/>
            </div>
            <T
                en={<p>
                    The structure matters more than the algebra. The equations are <strong>linear in{" "}
                    <InlineMath math='\ddot\theta'/></strong>, <strong>quadratic in{" "}
                    <InlineMath math='\dot\theta'/></strong>, and <strong>trigonometric in{" "}
                    <InlineMath math='\theta'/></strong>. The <InlineMath math='\dot\theta_i^2'/> terms are{" "}
                    <strong>centripetal</strong>: they pull each mass toward the joint it circles, keeping it on its
                    circular path. The <InlineMath math='\dot\theta_i\dot\theta_j'/> cross terms are{" "}
                    <strong>Coriolis</strong>: when joint 2 folds while joint 1 spins, <InlineMath math='m_2'/> moves
                    closer to joint 1, its inertia about joint 1 drops, and joint 1 must brake to keep{" "}
                    <InlineMath math='\dot\theta_1'/> constant. A spinning skater who pulls in their arms speeds up for
                    the same reason. So <InlineMath math='\ddot\theta = 0'/> does not mean the masses stop accelerating.
                </p>}
                ko={<p>
                    이 방정식은 <strong><InlineMath math='\ddot\theta'/>에 대해
                    선형</strong>, <strong><InlineMath math='\dot\theta'/>에 대해 이차</strong>,{" "}
                    <strong><InlineMath math='\theta'/>에 대해서는 삼각함수</strong>다.{" "}
                    <InlineMath math='\dot\theta_i^2'/> 항은 <strong>centripetal</strong> 항이다. 각 질량이 원 궤도를 돌도록
                    회전축인 관절 쪽으로 당기는 힘에 해당한다. <InlineMath math='\dot\theta_i\dot\theta_j'/> 교차항은{" "}
                    <strong>Coriolis</strong> 항이다. 관절 1이 도는 동안 관절 2가 접히면{" "}
                    <InlineMath math='m_2'/>가 관절 1에 가까워져 관절 1에 대한 관성이 줄어든다. 이때{" "}
                    <InlineMath math='\dot\theta_1'/>을 일정하게 유지하려면 관절 1에 제동 토크를 걸어야 한다. 회전하던
                    스케이터가 팔을 오므리면 빨라지는 것과 같은 원리다. 따라서{" "}
                    <InlineMath math='\ddot\theta = 0'/>이어도 질량의 가속도는 0이 아닐 수 있다.
                </p>}
            />
            <T
                en={<p>
                    The off-diagonal entry{" "}
                    <InlineMath math='M_{12} = m_2(L_1 L_2 \cos\theta_2 + L_2^2)'/> is generally nonzero: the joints
                    are <strong>inertially coupled</strong>, so an acceleration commanded at joint 1 exerts a reaction
                    torque at joint 2, and vice versa. The figure below integrates these equations in real
                    time, and the preset buttons set up three scenarios. Try{" "}
                    <strong>&#9314; push joint 1 only</strong>: with gravity compensated and{" "}
                    <InlineMath math='\tau_2 = 0'/>, joint 2 still accelerates. That is{" "}
                    <InlineMath math='M_{12}'/> at work, and the readout shows{" "}
                    <InlineMath math='\ddot\theta_2 \ne 0'/> live.
                </p>}
                ko={<p>
                    off-diagonal 성분{" "}
                    <InlineMath math='M_{12} = m_2(L_1 L_2 \cos\theta_2 + L_2^2)'/>는 일반적으로 0이 아니다. 관절들이{" "}
                    <strong>inertial coupling</strong>으로 연결되어 있어서, 관절 1을 가속하면 관절 2에 반작용 토크가 생기고 그
                    반대도 마찬가지다. 아래 그림은 이 방정식을 실시간으로 적분한다. 프리셋 버튼으로 세 가지 상황을 볼 수
                    있다. <strong>&#9314; 관절 1만 밀기</strong>를 실행하면 coupling의 효과를 볼 수 있다. 중력을 보상했고{" "}
                    <InlineMath math='\tau_2 = 0'/>인데도 관절 2가 가속한다. <InlineMath math='M_{12}'/> 때문이며,
                    그림 아래 수치에서 <InlineMath math='\ddot\theta_2 \ne 0'/>을 확인할 수 있다.
                </p>}
            />
            <TwoRDynamics/>
            <T
                en={<p>
                    The same procedure works for any <InlineMath math='n'/>. For rigid links the kinetic energy is always a
                    quadratic form <InlineMath math='\mathcal{K} = \tfrac12\dot\theta^{\mathsf T}M(\theta)\dot\theta'/>{" "}
                    (shown in the Newton&ndash;Euler section below). Applying the Euler&ndash;Lagrange equation to it gives
                    the general form in three steps:
                </p>}
                ko={<p>
                    같은 절차가 임의의 <InlineMath math='n'/>에 통한다. 강체 링크라면 운동 에너지는 항상 quadratic form{" "}
                    <InlineMath math='\mathcal{K} = \tfrac12\dot\theta^{\mathsf T}M(\theta)\dot\theta'/>이다 (아래
                    Newton&ndash;Euler 절에서 직접 보인다). 여기에 Euler&ndash;Lagrange 방정식을 적용하면 세 단계 만에
                    일반형이 나온다:
                </p>}
            />
            <ol className="list-decimal pl-6 space-y-1">
                <li>
                    <T
                        en={<span>Differentiate the kinetic energy in <InlineMath math='\dot\theta_i'/>, then in time.
                            The chain rule through <InlineMath math='m_{ij}(\theta(t))'/> produces velocity
                            products:</span>}
                        ko={<span>운동 에너지를 <InlineMath math='\dot\theta_i'/>로, 그다음 시간으로 미분한다.{" "}
                            <InlineMath math='m_{ij}(\theta(t))'/>에 chain rule을 쓰면 속도 곱 항이 생긴다:</span>}
                    />
                    <div className="overflow-x-auto">
                        <BlockMath math={`\\frac{d}{dt}\\frac{\\partial \\mathcal{L}}{\\partial \\dot\\theta_i}
= \\frac{d}{dt}\\sum_j m_{ij}\\dot\\theta_j
= \\sum_j m_{ij}\\ddot\\theta_j + \\sum_{j,k}\\frac{\\partial m_{ij}}{\\partial \\theta_k}\\dot\\theta_j\\dot\\theta_k`}/>
                    </div>
                </li>
                <li>
                    <T
                        en={<span>Differentiate in <InlineMath math='\theta_i'/>:</span>}
                        ko={<span><InlineMath math='\theta_i'/>로 미분한다:</span>}
                    />
                    <div className="overflow-x-auto">
                        <BlockMath math={`\\frac{\\partial \\mathcal{L}}{\\partial \\theta_i}
= \\frac12\\sum_{j,k}\\frac{\\partial m_{jk}}{\\partial \\theta_i}\\dot\\theta_j\\dot\\theta_k
- \\frac{\\partial \\mathcal{P}}{\\partial \\theta_i}`}/>
                    </div>
                </li>
                <li>
                    <T
                        en={<span>Subtract, and symmetrize the velocity-product coefficients over{" "}
                            <InlineMath math='j \leftrightarrow k'/> (both orders of{" "}
                            <InlineMath math='\dot\theta_j\dot\theta_k'/> appear in the sum). The symmetrized
                            coefficients are the <strong>Christoffel symbols</strong> of{" "}
                            <InlineMath math='M(\theta)'/>:</span>}
                        ko={<span>두 식을 빼고, 속도 곱의 계수를 <InlineMath math='j \leftrightarrow k'/>에 대해 대칭화한다
                            (합 안에 <InlineMath math='\dot\theta_j\dot\theta_k'/>의 두 순서가 모두 있다). 대칭화된
                            계수가 <InlineMath math='M(\theta)'/>의 <strong>Christoffel symbol</strong>이다:</span>}
                    />
                    <div className="overflow-x-auto">
                        <BlockMath math={`\\tau_i = \\sum_j m_{ij}(\\theta)\\ddot\\theta_j
+ \\sum_{j,k}\\Gamma_{ijk}(\\theta)\\dot\\theta_j\\dot\\theta_k + \\frac{\\partial \\mathcal{P}}{\\partial \\theta_i},
\\qquad
\\Gamma_{ijk} = \\frac12\\left(\\frac{\\partial m_{ij}}{\\partial \\theta_k}
+ \\frac{\\partial m_{ik}}{\\partial \\theta_j} - \\frac{\\partial m_{jk}}{\\partial \\theta_i}\\right)`}/>
                    </div>
                </li>
            </ol>
            <T
                en={<p>
                    So the entire Coriolis/centripetal vector <InlineMath math='c(\theta, \dot\theta)'/> is generated
                    by derivatives of the mass matrix alone, and gravity is just{" "}
                    <InlineMath math='g(\theta) = \partial\mathcal{P}/\partial\theta'/>.
                </p>}
                ko={<p>
                    즉 Coriolis/centripetal 벡터 <InlineMath math='c(\theta, \dot\theta)'/> 전체가 mass matrix의 미분만으로
                    정해지고, 중력 항은 <InlineMath math='g(\theta) = \partial\mathcal{P}/\partial\theta'/>다.
                </p>}
            />
            <T
                en={<p>
                    The mass matrix has a physical interpretation. For a point mass, <InlineMath math='f = m\ddot x'/>{" "}
                    means acceleration is always parallel to force. With a matrix <InlineMath math='M(\theta)'/> that
                    is no longer true: the effective mass differs by direction, so{" "}
                    <InlineMath math='\ddot\theta'/> is generally not parallel to <InlineMath math='\tau'/>. The two are
                    parallel only when <InlineMath math='\tau'/> points along an eigenvector
                    of <InlineMath math='M(\theta)'/>. Mapping a unit ball of torques through{" "}
                    <InlineMath math='M^{-1}'/> gives an ellipsoid whose principal axes are those eigenvectors.
                </p>}
                ko={<p>
                    Mass matrix의 물리적 의미는 다음과 같다. 점질량에서는 <InlineMath math='f = m\ddot x'/>이므로 가속도가 항상 힘과 평행하다. 행렬 <InlineMath math='M(\theta)'/>에서는 그렇지 않다. Effective
                    mass가 방향마다 달라서 <InlineMath math='\ddot\theta'/>는 일반적으로{" "}
                    <InlineMath math='\tau'/>와 평행하지 않다. 둘이 평행한 것은 <InlineMath math='\tau'/>가{" "}
                    <InlineMath math='M(\theta)'/>의 eigenvector 방향일 때뿐이다. 토크 공간의 단위 공을{" "}
                    <InlineMath math='M^{-1}'/>로 보내면 이 eigenvector들을 principal axis로 하는 ellipsoid가 된다.
                </p>}
            />
            <T
                en={<p>
                    The effect is easiest to picture at the <strong>end-effector</strong>. Kinetic energy cannot
                    depend on the coordinates used, so with <InlineMath math='V = J(\theta)\dot\theta'/> (and{" "}
                    <InlineMath math='J'/> invertible),
                </p>}
                ko={<p>
                    이 효과는 <strong>end-effector</strong>에서 가장 쉽게 이해할 수 있다. 운동 에너지는 어떤 좌표로 쓰든
                    같아야 하므로, <InlineMath math='V = J(\theta)\dot\theta'/>이고 <InlineMath math='J'/>가 invertible이면
                    다음이 성립한다.
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\tfrac12\\dot\\theta^{\\mathsf T}M\\dot\\theta
= \\tfrac12 (J^{-1}V)^{\\mathsf T}M(J^{-1}V)
= \\tfrac12 V^{\\mathsf T}\\underbrace{J^{-\\mathsf T}MJ^{-1}}_{\\Lambda(\\theta)}V`}/>
            </div>
            <T
                en={<p>
                    <InlineMath math='\Lambda(\theta) = J^{-\mathsf T}M(\theta)J^{-1}'/> is the effective
                    end-effector mass. In the figure below, drag the handle to push the tip with a fixed
                    1 N in different directions, and read off the acceleration and the effective mass.
                    Unless <InlineMath math='\Lambda = cI'/> the effective mass depends on the direction, and
                    near a straightened (singular) posture the acceleration ellipse collapses toward a line. This
                    configuration-dependent effective mass is a problem for haptic devices, which is one reason
                    their links are made light.
                </p>}
                ko={<p>
                    <InlineMath math='\Lambda(\theta) = J^{-\mathsf T}M(\theta)J^{-1}'/>는 effective
                    end-effector mass다. 아래 그림에서 핸들을 끌어 끝점을 여러 방향으로 1 N씩 밀어 보고, 가속도와
                    effective mass를 비교할 수 있다. <InlineMath math='\Lambda = cI'/>가 아닌
                    한 effective mass는 방향마다 다르다. 팔을 곧게 편 singular 자세 근처에서는 가속도 타원이
                    선으로 납작해진다. 이렇게 configuration에 따라 바뀌는 effective mass는 햅틱 장치에서 문제가 되며, 링크를
                    가볍게 만드는 이유 중 하나다.
                </p>}
            />
            <MassMatrixEllipse/>

            <T en={<h2>Dynamics of a Single Rigid Body</h2>} ko={<h2>단일 강체의 Dynamics</h2>}/>
            <T
                en={<p>
                    Newton&ndash;Euler builds on the dynamics of one rigid body, so we derive that first. Model the body
                    as point masses <InlineMath math='m_i'/> rigidly connected at positions{" "}
                    <InlineMath math='r_i'/> in a body frame <InlineMath math='\{b\}'/> whose origin is the{" "}
                    <strong>center of mass</strong>, the unique point where{" "}
                    <InlineMath math='\sum_i m_i r_i = 0'/>. Let the body move with body twist{" "}
                    <InlineMath math='\mathcal{V}_b = (\omega_b, v_b)'/>.
                </p>}
                ko={<p>
                    Newton&ndash;Euler 정식화는 강체 하나의 dynamics에서 출발하므로 그것부터 유도한다. 강체를
                    서로 고정된 점질량 <InlineMath math='m_i'/>들의 모임으로 모델링하고, body frame{" "}
                    <InlineMath math='\{b\}'/>에서 본 위치를 <InlineMath math='r_i'/>라 한다.{" "}
                    <InlineMath math='\{b\}'/>의 원점은 <strong>center of mass</strong>, 즉{" "}
                    <InlineMath math='\sum_i m_i r_i = 0'/>이 되는 유일한 점에 둔다. 강체가 body twist{" "}
                    <InlineMath math='\mathcal{V}_b = (\omega_b, v_b)'/>로 움직인다고 한다.
                </p>}
            />
            <ol className="list-decimal pl-6 space-y-1">
                <li>
                    <T
                        en={<span>Each point's velocity and acceleration follow from the twist (differentiate{" "}
                            <InlineMath math='\dot p_i = v_b + \omega_b \times p_i'/> once more and substitute{" "}
                            <InlineMath math='r_i'/> for <InlineMath math='p_i'/>):</span>}
                        ko={<span>각 점의 속도/가속도는 twist에서 나온다 (<InlineMath math='\dot p_i = v_b + \omega_b \times p_i'/>를
                            한 번 더 미분하고 <InlineMath math='p_i'/>에 <InlineMath math='r_i'/>를 대입):</span>}
                    />
                    <BlockMath math={`\\ddot p_i = \\dot v_b + [\\dot\\omega_b]r_i + [\\omega_b]v_b + [\\omega_b]^2 r_i`}/>
                </li>
                <li>
                    <T
                        en={<span>Total force: sum <InlineMath math='f_i = m_i\ddot p_i'/>. Every term containing{" "}
                            <InlineMath math='\sum_i m_i r_i'/> vanishes by the center-of-mass choice, leaving only:</span>}
                        ko={<span>총 힘: <InlineMath math='f_i = m_i\ddot p_i'/>를 모두 더한다. 원점이
                            center of mass이므로 <InlineMath math='\sum_i m_i r_i'/>가 든 항은 전부 사라지고 다음만
                            남는다:</span>}
                    />
                    <BlockMath math={`f_b = m(\\dot v_b + [\\omega_b]v_b)`}/>
                    <T
                        en={<span>The <InlineMath math='[\omega_b]v_b'/> term exists because a constant{" "}
                            <InlineMath math='v_b'/> in a rotating frame is a changing velocity in an inertial
                            frame.</span>}
                        ko={<span><InlineMath math='[\omega_b]v_b'/> 항이 있는 이유는, 회전하는 frame에서 일정한{" "}
                            <InlineMath math='v_b'/>라도 관성 frame에서 보면 변하는 속도이기 때문이다.</span>}
                    />
                </li>
                <li>
                    <T
                        en={<span>Total moment: sum <InlineMath math='r_i \times f_i'/>. The{" "}
                            <InlineMath math='\sum m_i r_i'/> terms drop again, and the remaining sums define the{" "}
                            <strong>rotational inertia matrix</strong>{" "}
                            <InlineMath math='\mathcal{I}_b = -\sum_i m_i [r_i]^2'/>:</span>}
                        ko={<span>총 모멘트: <InlineMath math='r_i \times f_i'/>를 모두 더한다.{" "}
                            <InlineMath math='\sum m_i r_i'/> 항은 이번에도 사라지고, 남는 합이{" "}
                            <strong>rotational inertia matrix</strong>{" "}
                            <InlineMath math='\mathcal{I}_b = -\sum_i m_i [r_i]^2'/>을 정의한다:</span>}
                    />
                    <BlockMath math={`m_b = \\mathcal{I}_b\\dot\\omega_b + [\\omega_b]\\mathcal{I}_b\\omega_b`}/>
                    <T
                        en={<span>This is <strong>Euler's equation</strong> for a rotating body: one term linear in
                            angular acceleration, one quadratic in angular velocity, the same pattern as the arm
                            equations.</span>}
                        ko={<span>이것이 회전 강체의 <strong>Euler 방정식</strong>이다. 각가속도에 선형인 항 하나와
                            각속도에 이차인 항 하나로 되어 있어 팔의 방정식과 구조가 같다.</span>}
                    />
                </li>
            </ol>
            <T
                en={<p>
                    <InlineMath math='\mathcal{I}_b'/> is symmetric positive definite with rotational kinetic energy{" "}
                    <InlineMath math='\tfrac12\omega_b^{\mathsf T}\mathcal{I}_b\omega_b'/>, and unlike{" "}
                    <InlineMath math='M(\theta)'/> it is constant. Its eigenvectors are the{" "}
                    <strong>principal axes</strong> and its eigenvalues the principal moments of inertia; aligning{" "}
                    <InlineMath math='\{b\}'/> with them diagonalizes <InlineMath math='\mathcal{I}_b'/>. Two rules
                    give the inertia in any other frame: a rotated frame <InlineMath math='\{c\}'/> gives{" "}
                    <InlineMath math='\mathcal{I}_c = R_{bc}^{\mathsf T}\mathcal{I}_b R_{bc}'/> (kinetic energy is
                    frame-independent), and a frame displaced to a point <InlineMath math='q'/> obeys{" "}
                    <strong>Steiner's theorem</strong>{" "}
                    <InlineMath math='\mathcal{I}_q = \mathcal{I}_b + m(q^{\mathsf T}q I - qq^{\mathsf T})'/>. Its
                    scalar version is the familiar parallel-axis theorem{" "}
                    <InlineMath math='I_d = I_{\mathrm{cm}} + md^2'/>.
                </p>}
                ko={<p>
                    <InlineMath math='\mathcal{I}_b'/>는 대칭 positive definite이고 회전 운동 에너지는{" "}
                    <InlineMath math='\tfrac12\omega_b^{\mathsf T}\mathcal{I}_b\omega_b'/>이다.{" "}
                    <InlineMath math='M(\theta)'/>와 달리 상수다. eigenvector가 <strong>principal axis</strong>, eigenvalue가 principal
                    moment of inertia이고, <InlineMath math='\{b\}'/>를 principal axis에 맞추면{" "}
                    <InlineMath math='\mathcal{I}_b'/>가 대각행렬이 된다. 다른 frame에서의 값은 두 변환 규칙으로 구한다. 회전된
                    frame <InlineMath math='\{c\}'/>에서는{" "}
                    <InlineMath math='\mathcal{I}_c = R_{bc}^{\mathsf T}\mathcal{I}_b R_{bc}'/> (운동 에너지가 frame과
                    무관하므로), 점 <InlineMath math='q'/>로 옮긴 frame에서는 <strong>Steiner's theorem</strong>{" "}
                    <InlineMath math='\mathcal{I}_q = \mathcal{I}_b + m(q^{\mathsf T}q I - qq^{\mathsf T})'/>이다.
                    Steiner's theorem을 한 축에 대해 스칼라로 쓴 것이 익숙한 parallel-axis theorem{" "}
                    <InlineMath math='I_d = I_{\mathrm{cm}} + md^2'/>다.
                </p>}
            />
            <T
                en={<p>
                    Now combine the two equations into one 6-vector equation. Stack{" "}
                    <InlineMath math='\mathcal{F}_b = (m_b, f_b)'/> and use the{" "}
                    <strong>spatial inertia matrix</strong>{" "}
                    <InlineMath math='\mathcal{G}_b = \operatorname{diag}(\mathcal{I}_b, mI)'/>, in terms of which the kinetic
                    energy is{" "}
                    <InlineMath math='\tfrac12\mathcal{V}_b^{\mathsf T}\mathcal{G}_b\mathcal{V}_b'/>. The two
                    velocity-product terms combine once we have a cross product for twists. For twists{" "}
                    <InlineMath math='\mathcal{V}_1, \mathcal{V}_2'/>, computing{" "}
                    <InlineMath math='[\mathcal{V}_1][\mathcal{V}_2] - [\mathcal{V}_2][\mathcal{V}_1]'/> (matrix form)
                    yields another twist, the <strong>Lie bracket</strong>, written with the operator
                </p>}
                ko={<p>
                    이제 두 방정식을 6차원 벡터 방정식 하나로 묶는다. <InlineMath math='\mathcal{F}_b = (m_b, f_b)'/>로 쌓고{" "}
                    <strong>spatial inertia matrix</strong>{" "}
                    <InlineMath math='\mathcal{G}_b = \operatorname{diag}(\mathcal{I}_b, mI)'/>를 쓰면 운동 에너지도{" "}
                    <InlineMath math='\tfrac12\mathcal{V}_b^{\mathsf T}\mathcal{G}_b\mathcal{V}_b'/>로 쓸 수 있다. 두 속도
                    곱 항은 외적을 twist로 확장한 연산을 쓰면 하나로 합쳐진다. Twist{" "}
                    <InlineMath math='\mathcal{V}_1, \mathcal{V}_2'/>에 대해 행렬꼴{" "}
                    <InlineMath math='[\mathcal{V}_1][\mathcal{V}_2] - [\mathcal{V}_2][\mathcal{V}_1]'/>을 계산하면 또
                    다른 twist가 나온다. 이것이 <strong>Lie bracket</strong>이며, 다음 행렬을 곱하는 연산으로 쓸 수 있다.
                </p>}
            />
            <BlockMath math={`[\\mathrm{ad}_{\\mathcal{V}}] = \\begin{bmatrix} [\\omega] & 0 \\\\ [v] & [\\omega] \\end{bmatrix} \\in \\mathbb{R}^{6\\times 6}`}/>
            <T
                en={<p>
                    With it, the rigid-body dynamics becomes a single equation, a six-dimensional analogue of Euler's
                    equation:
                </p>}
                ko={<p>
                    이를 쓰면 강체 dynamics는 Euler 방정식을 6차원으로 확장한 꼴의 식 하나로 정리된다:
                </p>}
            />
            <BlockMath math={`\\mathcal{F}_b = \\mathcal{G}_b\\dot{\\mathcal{V}}_b - [\\mathrm{ad}_{\\mathcal{V}_b}]^{\\mathsf T}\\mathcal{G}_b\\mathcal{V}_b`}/>
            <T
                en={<p>
                    The form does not depend on the frame. Since kinetic energy is frame-independent,{" "}
                    <InlineMath math='\mathcal{G}_a = [\mathrm{Ad}_{T_{ba}}]^{\mathsf T}\mathcal{G}_b[\mathrm{Ad}_{T_{ba}}]'/>{" "}
                    (a generalization of Steiner's theorem), and the same equation holds with every subscript{" "}
                    <InlineMath math='b'/> replaced by <InlineMath math='a'/>.
                </p>}
                ko={<p>
                    이 형태는 frame을 바꿔도 유지된다. 운동 에너지가 frame과 무관하므로{" "}
                    <InlineMath math='\mathcal{G}_a = [\mathrm{Ad}_{T_{ba}}]^{\mathsf T}\mathcal{G}_b[\mathrm{Ad}_{T_{ba}}]'/>{" "}
                    (Steiner's theorem의 일반화)이고, 아래첨자 <InlineMath math='b'/>를 <InlineMath math='a'/>로 바꾼 같은
                    방정식이 성립한다.
                </p>}
            />

            <T en={<h2>Newton–Euler Inverse Dynamics</h2>} ko={<h2>Newton–Euler Inverse Dynamics</h2>}/>
            <T
                en={<p>
                    Forming <InlineMath math='M(\theta)'/> and <InlineMath math='h(\theta,\dot\theta)'/> symbolically,
                    as we did for the 2R arm, becomes impractical for a six- or seven-joint arm. The{" "}
                    <strong>Newton&ndash;Euler</strong> algorithm needs no symbolic expressions. It computes the
                    inverse dynamics in <InlineMath math='O(n)'/> time with two recursive sweeps. The notation, all in link
                    frame <InlineMath math='\{i\}'/> placed at link <InlineMath math='i'/>'s center of mass:{" "}
                    <InlineMath math='\mathcal{A}_i'/> is joint <InlineMath math='i'/>'s screw axis,{" "}
                    <InlineMath math='\mathcal{V}_i'/> the link twist, <InlineMath math='\mathcal{G}_i'/> the spatial
                    inertia, and <InlineMath math='\mathcal{F}_i'/> the wrench transmitted through joint{" "}
                    <InlineMath math='i'/> to link <InlineMath math='i'/>.
                </p>}
                ko={<p>
                    2R 팔에서처럼 <InlineMath math='M(\theta)'/>와 <InlineMath math='h(\theta,\dot\theta)'/>를 기호식으로
                    유도하는 방법은 관절이 6~7개인 팔에서는 현실적이지 않다. <strong>Newton&ndash;Euler</strong>{" "}
                    알고리즘은 기호식 없이 재귀 계산을 두 번 돌려 <InlineMath math='O(n)'/> 시간에 inverse dynamics를
                    구한다. 기호는 모두 링크 <InlineMath math='i'/>의 center of mass에 놓인 링크 frame{" "}
                    <InlineMath math='\{i\}'/> 기준으로 정의한다. <InlineMath math='\mathcal{A}_i'/>는 관절{" "}
                    <InlineMath math='i'/>의 screw axis, <InlineMath math='\mathcal{V}_i'/>는 링크 twist,{" "}
                    <InlineMath math='\mathcal{G}_i'/>는 spatial inertia,{" "}
                    <InlineMath math='\mathcal{F}_i'/>는 관절 <InlineMath math='i'/>를 통해 링크{" "}
                    <InlineMath math='i'/>로 전달되는 wrench다.
                </p>}
            />
            <ol className="list-decimal pl-6 space-y-1">
                <li>
                    <T
                        en={<span><strong>Twist recursion (base &rarr; tip)</strong>: link <InlineMath math='i'/>{" "}
                            inherits its parent's twist, re-expressed in <InlineMath math='\{i\}'/>, plus its own
                            joint's contribution:</span>}
                        ko={<span><strong>Twist 재귀 (base &rarr; tip)</strong>: 링크 <InlineMath math='i'/>의 twist는
                            부모 링크의 twist를 <InlineMath math='\{i\}'/>에서 다시 표현하고 자기 관절의 기여를 더한 것이다:</span>}
                    />
                    <BlockMath math={`\\mathcal{V}_i = [\\mathrm{Ad}_{T_{i,i-1}}]\\mathcal{V}_{i-1} + \\mathcal{A}_i\\dot\\theta_i`}/>
                </li>
                <li>
                    <T
                        en={<span><strong>Acceleration recursion</strong>: differentiate step 1 in time. The derivative
                            of <InlineMath math='[\mathrm{Ad}_{T_{i,i-1}}]'/> is nonzero because the frames are moving, and
                            it works out to a Lie-bracket term. That leaves three contributions: the parent's
                            acceleration, a velocity product, and the joint's acceleration:</span>}
                        ko={<span><strong>가속도 재귀</strong>: 1단계를 시간 미분한다.{" "}
                            <InlineMath math='[\mathrm{Ad}_{T_{i,i-1}}]'/>는 frame이 움직이므로 상수가 아니고, 그 미분은
                            Lie bracket 항으로 정리된다. 결과는 부모 링크의 가속도, 속도 곱, 관절 가속도 세 항의
                            합이다:</span>}
                    />
                    <BlockMath math={`\\dot{\\mathcal{V}}_i = [\\mathrm{Ad}_{T_{i,i-1}}]\\dot{\\mathcal{V}}_{i-1}
+ [\\mathrm{ad}_{\\mathcal{V}_i}]\\mathcal{A}_i\\dot\\theta_i + \\mathcal{A}_i\\ddot\\theta_i`}/>
                </li>
                <li>
                    <T
                        en={<span><strong>Wrench recursion (tip &rarr; base)</strong>: the single-rigid-body equation
                            says what total wrench link <InlineMath math='i'/> needs; that total is supplied by joint{" "}
                            <InlineMath math='i'/> minus what link <InlineMath math='i'/> passes on to link{" "}
                            <InlineMath math='i{+}1'/>. Solve for the one unknown{" "}
                            <InlineMath math='\mathcal{F}_i'/>:</span>}
                        ko={<span><strong>Wrench 재귀 (tip &rarr; base)</strong>: 링크{" "}
                            <InlineMath math='i'/>에 필요한 총 wrench는 단일 강체 방정식으로 구한다. 이 값은 관절{" "}
                            <InlineMath math='i'/>가 공급하는 wrench에서 링크 <InlineMath math='i{+}1'/>로 넘겨주는
                            wrench를 뺀 것과 같다. 미지수 <InlineMath math='\mathcal{F}_i'/>에 대해 풀면:</span>}
                    />
                    <div className="overflow-x-auto">
                        <BlockMath math={`\\mathcal{F}_i = [\\mathrm{Ad}_{T_{i+1,i}}]^{\\mathsf T}\\mathcal{F}_{i+1}
+ \\mathcal{G}_i\\dot{\\mathcal{V}}_i - [\\mathrm{ad}_{\\mathcal{V}_i}]^{\\mathsf T}\\mathcal{G}_i\\mathcal{V}_i`}/>
                    </div>
                </li>
                <li>
                    <T
                        en={<span><strong>Project onto the joint</strong>: the joint structure passively supports five of the
                            six wrench components; the actuator supplies only the component along the screw
                            axis:</span>}
                        ko={<span><strong>관절 축으로 projection</strong>: wrench의 여섯 성분 중 다섯은 관절 구조가 받쳐 주고,
                            actuator는 screw axis 방향 성분만 공급하면 된다:</span>}
                    />
                    <BlockMath math={`\\tau_i = \\mathcal{F}_i^{\\mathsf T}\\mathcal{A}_i`}/>
                </li>
            </ol>
            <T
                en={<p>
                    Gravity enters through the initialization. Set the base acceleration to{" "}
                    <InlineMath math='\dot{\mathcal{V}}_0 = (0, -g)'/>, where <InlineMath math='g'/> is the gravity
                    vector. This treats the base as accelerating upward, and the weight of every link is then included
                    automatically. The backward pass starts from the end-effector wrench{" "}
                    <InlineMath math='\mathcal{F}_{n+1} = \mathcal{F}_{\mathrm{tip}}'/>. The figure below steps through
                    both passes with numbers for a planar 3R arm:
                </p>}
                ko={<p>
                    중력은 초기값으로 넣는다. 중력 가속도 벡터를 <InlineMath math='g'/>라 할 때 base 가속도를{" "}
                    <InlineMath math='\dot{\mathcal{V}}_0 = (0, -g)'/>로 둔다. base가 위로 가속한다고 보는 셈이며,
                    이렇게 하면 모든 링크의 무게가 자동으로 반영된다. backward iteration은 end-effector wrench{" "}
                    <InlineMath math='\mathcal{F}_{n+1} = \mathcal{F}_{\mathrm{tip}}'/>에서 시작한다. 아래 그림은 평면
                    3R 팔에서 forward iteration과 backward iteration을 실제 수치로 보여준다:
                </p>}
            />
            <NewtonEulerPasses/>
            <T
                en={<p>
                    The recursion also proves the quadratic form of the kinetic energy used in the Lagrangian section. Each
                    link's twist is a linear function of the joint rates,{" "}
                    <InlineMath math='\mathcal{V}_i = J_{ib}(\theta)\dot\theta'/> with{" "}
                    <InlineMath math='J_{ib}'/> the body Jacobian of the sub-chain (zero-padded to{" "}
                    <InlineMath math='n'/> columns). Summing the link kinetic energies:
                </p>}
                ko={<p>
                    Lagrangian 절에서 미뤄 둔 운동 에너지의 quadratic form도 이 재귀로 증명할 수 있다. 각 링크의 twist는 관절
                    속도의 선형 함수 <InlineMath math='\mathcal{V}_i = J_{ib}(\theta)\dot\theta'/>다. 여기서{" "}
                    <InlineMath math='J_{ib}'/>는 링크 <InlineMath math='i'/>까지의 부분 체인에 대한 body Jacobian이며,
                    나머지 열을 0으로 채워 <InlineMath math='n'/>열로 맞춘 것이다. 링크의 운동 에너지를 모두 더하면:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\mathcal{K} = \\frac12\\sum_{i=1}^{n}\\mathcal{V}_i^{\\mathsf T}\\mathcal{G}_i\\mathcal{V}_i
= \\frac12\\dot\\theta^{\\mathsf T}\\Big(\\sum_{i=1}^{n}J_{ib}^{\\mathsf T}(\\theta)\\,\\mathcal{G}_i\\,J_{ib}(\\theta)\\Big)\\dot\\theta
\\;\\;\\Longrightarrow\\;\\;
M(\\theta) = \\sum_{i=1}^{n}J_{ib}^{\\mathsf T}(\\theta)\\,\\mathcal{G}_i\\,J_{ib}(\\theta)`}/>
            </div>
            <T
                en={<p>
                    So the kinetic energy is <InlineMath math='\tfrac12\dot\theta^{\mathsf T}M\dot\theta'/>, and{" "}
                    <InlineMath math='M(\theta)'/> is the sum of the link spatial inertias, each mapped to joint space by
                    its own Jacobian. Stacking all
                    the recursions into block-matrix form also yields closed-form expressions for{" "}
                    <InlineMath math='M(\theta)'/>, <InlineMath math='c(\theta,\dot\theta)'/>, and{" "}
                    <InlineMath math='g(\theta)'/>, useful for analysis even though the recursive algorithm is what
                    runs in practice.
                </p>}
                ko={<p>
                    따라서 운동 에너지는 <InlineMath math='\tfrac12\dot\theta^{\mathsf T}M\dot\theta'/>이고,{" "}
                    <InlineMath math='M(\theta)'/>는 각 링크의 spatial inertia를 Jacobian으로 joint space에 옮겨 더한
                    것이다. 재귀식 전체를 블록 행렬로 쌓으면{" "}
                    <InlineMath math='M(\theta)'/>, <InlineMath math='c(\theta,\dot\theta)'/>,{" "}
                    <InlineMath math='g(\theta)'/>의 closed form도 얻는다. 실제 계산에는 재귀 알고리즘을 쓰지만,
                    분석에는 closed form이 유용하다.
                </p>}
            />

            <T en={<h2>Forward Dynamics and Simulation</h2>} ko={<h2>Forward Dynamics와 시뮬레이션</h2>}/>
            <T
                en={<p>
                    To <strong>simulate</strong> a robot we run the equations the other way. At each instant solve
                </p>}
                ko={<p>
                    로봇을 <strong>시뮬레이션</strong>하려면 운동 방정식을 반대 방향으로 푼다. 매 순간 다음 식을{" "}
                    <InlineMath math='\ddot\theta'/>에 대해 푼다.
                </p>}
            />
            <BlockMath math={`M(\\theta)\\,\\ddot\\theta = \\tau - h(\\theta,\\dot\\theta) - J^{\\mathsf T}(\\theta)\\mathcal{F}_{\\mathrm{tip}}`}/>
            <T
                en={<p>
                    for <InlineMath math='\ddot\theta'/>. Both <InlineMath math='h'/> and <InlineMath math='M'/> come
                    from the inverse-dynamics routine, called with <InlineMath math='\mathcal{F}_{\mathrm{tip}} = 0'/>.
                    With <InlineMath math='\ddot\theta = 0'/> it returns{" "}
                    <InlineMath math='h(\theta,\dot\theta)'/>, and calling it <InlineMath math='n'/> times with{" "}
                    <InlineMath math='\dot\theta = 0'/>, <InlineMath math='g = 0'/>,{" "}
                    <InlineMath math='\ddot\theta = e_j'/> returns the columns of <InlineMath math='M(\theta)'/> one by
                    one. Then integrate <InlineMath math='(\theta, \dot\theta)'/> forward one time step and repeat,
                    with an explicit Euler, semi-implicit Euler, or Runge&ndash;Kutta integrator. The live simulation
                    above runs the same loop with semi-implicit Euler, using the closed-form 2R equations. With <InlineMath math='\tau = 0'/> and gravity on, that 2R
                    arm is a <strong>double pendulum</strong>: energy-conserving in principle, yet{" "}
                    <strong>chaotic</strong>. Two nearly identical initial states end up on completely different
                    trajectories within a few swings.
                </p>}
                ko={<p>
                    <InlineMath math='h'/>와 <InlineMath math='M'/>은 모두 inverse dynamics 루틴을{" "}
                    <InlineMath math='\mathcal{F}_{\mathrm{tip}} = 0'/>으로 두고 불러서 얻는다.{" "}
                    <InlineMath math='\ddot\theta = 0'/>으로 부르면{" "}
                    <InlineMath math='h(\theta,\dot\theta)'/>가 나오고, <InlineMath math='\dot\theta = 0'/>,{" "}
                    <InlineMath math='g = 0'/>, <InlineMath math='\ddot\theta = e_j'/>로 <InlineMath math='n'/>번
                    부르면 <InlineMath math='M(\theta)'/>의 열이 하나씩 나온다. 그다음{" "}
                    <InlineMath math='(\theta, \dot\theta)'/>를 한 시간 스텝만큼 적분하고 이를 반복한다. 적분기로는 explicit
                    Euler, semi-implicit Euler, Runge&ndash;Kutta 등을 쓴다. 위의 실시간 시뮬레이션도 같은 루프를 돌리며,
                    2R 팔의 closed form 식과 semi-implicit Euler를 쓴다. <InlineMath math='\tau = 0'/>이고 중력이 켜져
                    있으면 이 2R 팔은 <strong>double pendulum</strong>이다. 이론상 에너지는 보존되지만{" "}
                    <strong>chaotic</strong>이어서, 거의 같은 두 초기 상태도 몇 번 흔들리고 나면 전혀 다른 trajectory로
                    갈라진다.
                </p>}
            />
            <T
                en={<p>
                    Setting <InlineMath math='\tau = g(\theta)'/> at every step is <strong>gravity compensation</strong>:
                    the applied torque cancels the gravity term, so the arm floats as if weightless and responds only to
                    the torques you add on top. Two notes about the numerics:
                </p>}
                ko={<p>
                    매 스텝에서 <InlineMath math='\tau = g(\theta)'/>로 두는 것이 <strong>gravity compensation</strong>이다. 가한
                    토크가 중력 항을 상쇄하므로 팔은 무중력 상태처럼 뜨고, 추가로 가한 토크에만 반응한다. 수치 계산에서
                    유의할 점은 두 가지다:
                </p>}
            />
            <T
                en={<ul className="list-disc pl-6 space-y-1">
                    <li>
                        <strong>Energy drift</strong>: plain Euler integration slowly adds or removes energy, so an
                        ideal double pendulum will visibly swing with a growing or shrinking amplitude. Smaller steps, or symplectic / RK4
                        integrators, keep the energy much closer to constant. Watch the reported <InlineMath math='E'/> in the figure to
                        see how well it holds.
                    </li>
                    <li>
                        <strong>Frame-rate independence</strong>: physics is integrated on a fixed small sub-step,
                        decoupled from the display frame rate, so the motion looks the same whether the browser renders
                        at 30 or 120 fps.
                    </li>
                </ul>}
                ko={<ul className="list-disc pl-6 space-y-1">
                    <li>
                        <strong>Energy drift</strong>: 단순 Euler 적분에서는 에너지가 서서히 늘거나 줄어, 이상적인 double
                        pendulum인데도 흔들림이 눈에 띄게 커지거나 작아진다. 스텝을 줄이거나 symplectic / RK4 적분기를 쓰면
                        에너지가 훨씬 잘 유지된다. 그림에 표시된 <InlineMath math='E'/>가 얼마나 일정한지로 이를 확인할 수 있다.
                    </li>
                    <li>
                        <strong>Frame-rate independence</strong>: 물리 계산은 화면 frame rate와 무관하게 고정된 작은 시간 간격으로
                        적분한다. 그래서 브라우저가 30 fps로 그리든 120 fps로 그리든 운동은 똑같이 보인다.
                    </li>
                </ul>}
            />

            <T en={<h2>Task Space and Constrained Dynamics</h2>} ko={<h2>Task Space와 Constrained Dynamics</h2>}/>
            <T
                en={<p>
                    Sometimes it is more natural to write the dynamics in <strong>end-effector</strong> coordinates. For a
                    six-joint arm with invertible <InlineMath math='J(\theta)'/>, the joint-space equations transform
                    into task space in three steps:
                </p>}
                ko={<p>
                    관절보다 <strong>end-effector</strong> 좌표로 dynamics를 쓰는 편이 자연스러울 때가 있다. 6관절 팔에서{" "}
                    <InlineMath math='J(\theta)'/>가 invertible이면, joint space의 방정식을 세 단계로 task space 방정식으로 바꿀
                    수 있다:
                </p>}
            />
            <ol className="list-decimal pl-6 space-y-1">
                <li>
                    <T
                        en={<span>Invert the velocity map <InlineMath math='\mathcal{V} = J\dot\theta'/> and its time
                            derivative:</span>}
                        ko={<span>속도 관계식 <InlineMath math='\mathcal{V} = J\dot\theta'/>와 그 시간 미분을
                            거꾸로 푼다:</span>}
                    />
                    <BlockMath math={`\\dot\\theta = J^{-1}\\mathcal{V}, \\qquad
\\ddot\\theta = J^{-1}\\dot{\\mathcal{V}} - J^{-1}\\dot J J^{-1}\\mathcal{V}`}/>
                </li>
                <li>
                    <T
                        en={<span>Substitute into{" "}
                            <InlineMath math='\tau = M\ddot\theta + h'/> and premultiply by{" "}
                            <InlineMath math='J^{-\mathsf T}'/>, recognizing{" "}
                            <InlineMath math='J^{-\mathsf T}\tau'/> as the end-effector wrench{" "}
                            <InlineMath math='\mathcal{F}'/> (the same duality as statics):</span>}
                        ko={<span><InlineMath math='\tau = M\ddot\theta + h'/>에 대입하고{" "}
                            <InlineMath math='J^{-\mathsf T}'/>를 앞에 곱한다.{" "}
                            <InlineMath math='J^{-\mathsf T}\tau'/>는 end-effector wrench{" "}
                            <InlineMath math='\mathcal{F}'/>다 (statics와 같은 duality):</span>}
                    />
                    <div className="overflow-x-auto">
                        <BlockMath math={`\\mathcal{F} = \\underbrace{J^{-\\mathsf T}MJ^{-1}}_{\\Lambda(\\theta)}\\dot{\\mathcal{V}}
+ \\underbrace{J^{-\\mathsf T}h(\\theta, J^{-1}\\mathcal{V}) - \\Lambda(\\theta)\\dot J J^{-1}\\mathcal{V}}_{\\eta(\\theta,\\mathcal{V})}`}/>
                    </div>
                </li>
                <li>
                    <T
                        en={<span>The result <InlineMath math='\mathcal{F} = \Lambda(\theta)\dot{\mathcal{V}} + \eta(\theta,\mathcal{V})'/>{" "}
                            is the equation of motion of the end-effector itself, with the same{" "}
                            <InlineMath math='\Lambda'/> is the effective mass of the end-effector introduced above. Both{" "}
                            <InlineMath math='\Lambda'/> and <InlineMath math='\eta'/> still depend on{" "}
                            <InlineMath math='\theta'/>, not just on the end-effector pose, so the effective mass differs
                            between IK branches.</span>}
                        ko={<span>결과{" "}
                            <InlineMath math='\mathcal{F} = \Lambda(\theta)\dot{\mathcal{V}} + \eta(\theta,\mathcal{V})'/>는
                            end-effector 자체의 운동 방정식이고, <InlineMath math='\Lambda'/>는 앞에서 본,
                            effective end-effector mass다. <InlineMath math='\Lambda'/>와{" "}
                            <InlineMath math='\eta'/>는 end-effector pose만으로 정해지지 않고 여전히{" "}
                            <InlineMath math='\theta'/>에 의존한다. 같은 pose라도 IK 해가 다르면
                            effective mass가 다르다.</span>}
                    />
                </li>
            </ol>
            <T
                en={<p>
                    Now suppose the robot is <strong>constrained</strong>: writing with a pen, holding a door handle.
                    Model this as <InlineMath math='k'/> Pfaffian constraints <InlineMath math='A(\theta)\dot\theta = 0'/>{" "}
                    whose constraint forces do no work. The derivation has three steps:
                </p>}
                ko={<p>
                    로봇이 <strong>constraint</strong>를 받는 경우도 있다. 펜으로 종이에 쓰거나 문 손잡이를 잡고
                    있는 경우가 그 예다. 이를 <InlineMath math='k'/>개의 Pfaffian constraint{" "}
                    <InlineMath math='A(\theta)\dot\theta = 0'/>으로 모델링하고, constraint force는 일을 하지 않는다고 가정한다.
                    유도는 세 단계다:
                </p>}
            />
            <ol className="list-decimal pl-6 space-y-1">
                <li>
                    <T
                        en={<span>Workless constraint forces satisfy{" "}
                            <InlineMath math='\tau_{\mathrm{con}}^{\mathsf T}\dot\theta = 0'/> for every allowed{" "}
                            <InlineMath math='\dot\theta'/>, so they lie in the column space of{" "}
                            <InlineMath math='A^{\mathsf T}'/>:{" "}
                            <InlineMath math='\tau_{\mathrm{con}} = A^{\mathsf T}(\theta)\lambda'/>. The equations of
                            motion gain that term:</span>}
                        ko={<span>일을 하지 않는 constraint force는 허용되는 모든 <InlineMath math='\dot\theta'/>에 대해{" "}
                            <InlineMath math='\tau_{\mathrm{con}}^{\mathsf T}\dot\theta = 0'/>이어야 하므로{" "}
                            <InlineMath math='A^{\mathsf T}'/>의 column space에 속한다. 즉{" "}
                            <InlineMath math='\tau_{\mathrm{con}} = A^{\mathsf T}(\theta)\lambda'/>이고, 운동
                            방정식에 이 항이 추가된다:</span>}
                    />
                    <BlockMath math={`\\tau = M(\\theta)\\ddot\\theta + h(\\theta,\\dot\\theta) + A^{\\mathsf T}(\\theta)\\lambda,
\\qquad A(\\theta)\\dot\\theta = 0`}/>
                </li>
                <li>
                    <T
                        en={<span>Differentiate the constraint in time ({" "}
                            <InlineMath math='\dot A\dot\theta + A\ddot\theta = 0'/>), solve the dynamics for{" "}
                            <InlineMath math='\ddot\theta'/>, substitute, and solve for the multipliers:</span>}
                        ko={<span>제약을 시간 미분하고 (<InlineMath math='\dot A\dot\theta + A\ddot\theta = 0'/>),
                            운동 방정식을 <InlineMath math='\ddot\theta'/>에 대해 풀어 대입한 뒤,
                            Lagrange multiplier <InlineMath math='\lambda'/>에 대해 푼다:</span>}
                    />
                    <BlockMath math={`\\lambda = (AM^{-1}A^{\\mathsf T})^{-1}\\big(AM^{-1}(\\tau - h) - A\\ddot\\theta\\big)`}/>
                </li>
                <li>
                    <T
                        en={<span>Substituting back eliminates <InlineMath math='\lambda'/> and leaves a{" "}
                            <strong>projected</strong> equation of motion:</span>}
                        ko={<span>다시 대입하면 <InlineMath math='\lambda'/>가 사라지고{" "}
                            <strong>projection</strong>을 거친 운동 방정식이 남는다:</span>}
                    />
                    <BlockMath math={`P\\tau = P\\big(M\\ddot\\theta + h\\big), \\qquad
P = I - A^{\\mathsf T}(AM^{-1}A^{\\mathsf T})^{-1}AM^{-1}`}/>
                </li>
            </ol>
            <T
                en={<p>
                    The rank-<InlineMath math='(n-k)'/> projection <InlineMath math='P(\theta)'/> keeps the torque
                    components that do work on the robot and discards the components that only push against the
                    constraints. The robot ends up with <InlineMath math='n-k'/> motion freedoms and{" "}
                    <InlineMath math='k'/> force freedoms: it can add any <InlineMath math='A^{\mathsf T}\lambda'/>{" "}
                    (press the pen harder) without changing its motion. Hybrid motion&ndash;force control builds on this.
                </p>}
                ko={<p>
                    Rank <InlineMath math='(n-k)'/>인 projection <InlineMath math='P(\theta)'/>는 로봇에 일을 하는
                    토크 성분만 남기고, 제약을 미는 데만 쓰이는 성분을 버린다. 로봇에는{" "}
                    <InlineMath math='n-k'/>개의 motion freedom과 <InlineMath math='k'/>개의 wrench freedom이 남는다. 운동을
                    바꾸지 않으면서 임의의 <InlineMath math='A^{\mathsf T}\lambda'/>를 더할 수 있다. 펜을 더 세게 누르는
                    경우가 그렇다. Hybrid motion&ndash;force control은 이 성질을 이용한다.
                </p>}
            />

            <T en={<h2>Motors, Gearing, and Friction</h2>} ko={<h2>모터, 기어, 마찰</h2>}/>
            <T
                en={<p>
                    So far the "actuator" was an abstraction that delivers any commanded <InlineMath math='\tau'/>.
                    Real joints are usually <strong>geared DC motors</strong>, and their physics changes the dynamics
                    the controller has to deal with. A DC motor produces torque proportional to current,{" "}
                    <InlineMath math='\tau = k_t I'/>. Balancing electrical power in against mechanical power out plus
                    losses gives its voltage equation in two steps:
                </p>}
                ko={<p>
                    지금까지 "actuator"는 명령한 <InlineMath math='\tau'/>를 그대로 내는 이상적인 장치로 다뤘다. 실제
                    관절은 대개 <strong>기어 달린 DC 모터</strong>로 구동되며, 제어기가 다루는 dynamics도 그 특성에 따라
                    달라진다. DC
                    모터는 전류에 비례하는 토크 <InlineMath math='\tau = k_t I'/>를 낸다. 입력되는 electrical power는 mechanical power와
                    손실의 합과 같다. 여기서 전압 방정식이 두 단계로 나온다:
                </p>}
            />
            <ol className="list-decimal pl-6 space-y-1">
                <li>
                    <T
                        en={<span>Power balance: input <InlineMath math='IV'/> equals mechanical power{" "}
                            <InlineMath math='\tau w = k_t I w'/>, heating <InlineMath math='I^2R'/>, and inductive
                            storage:</span>}
                        ko={<span>power의 균형을 쓴다. 입력 <InlineMath math='IV'/>가 mechanical power{" "}
                            <InlineMath math='\tau w = k_t I w'/>, 발열 <InlineMath math='I^2R'/>, inductance에 저장되는
                            power로 나뉜다:</span>}
                    />
                    <BlockMath math={`IV = k_t I w + I^2 R + LI\\frac{dI}{dt}`}/>
                </li>
                <li>
                    <T
                        en={<span>Divide by <InlineMath math='I'/>, and drop the inductance term (zero at constant
                            current). The <InlineMath math='k_t w'/> term is the <strong>back-emf</strong>, the voltage
                            the spinning motor generates against the supply:</span>}
                        ko={<span><InlineMath math='I'/>로 나누고 inductance 항을 버린다 (전류가 일정하면 0이다).{" "}
                            <InlineMath math='k_t w'/> 항은 <strong>back-emf</strong>로, 회전하는 모터가 입력 전압과
                            반대 방향으로 만드는 전압이다:</span>}
                    />
                    <BlockMath math={`V = k_t w + IR
\\;\\;\\Longrightarrow\\;\\;
w = \\frac{V}{k_t} - \\frac{R}{k_t^2}\\,\\tau`}/>
                </li>
            </ol>
            <T
                en={<p>
                    At fixed <InlineMath math='V_{\max}'/> this <strong>speed&ndash;torque curve</strong> is a straight line{" "}
                    from the no-load speed <InlineMath math='w_0 = V_{\max}/k_t'/> down to the stall torque{" "}
                    <InlineMath math='\tau_{\mathrm{stall}} = k_t V_{\max}/R'/>; current and thermal limits bound
                    the usable region. Motor torque is typically far too small for a robot joint, so a{" "}
                    <strong>gearhead</strong> with ratio <InlineMath math='G'/> trades speed for torque:
                </p>}
                ko={<p>
                    <InlineMath math='V_{\max}'/>를 고정하면 이 식은 no-load 속도{" "}
                    <InlineMath math='w_0 = V_{\max}/k_t'/>에서 stall 토크{" "}
                    <InlineMath math='\tau_{\mathrm{stall}} = k_t V_{\max}/R'/>까지 내려가는 직선{" "}
                    <strong>speed&ndash;torque curve</strong>이고, 사용 가능한 영역은 전류 한계와 열 한계로 더 좁아진다. 모터
                    토크는 로봇 관절에 쓰기에는 대개 너무 작다. 그래서 gear ratio <InlineMath math='G'/>의{" "}
                    <strong>gearhead</strong>를 달아 속도를 줄이고 토크를 키운다:
                </p>}
            />
            <BlockMath math={`w_{\\mathrm{gear}} = \\frac{w_{\\mathrm{motor}}}{G}, \\qquad
\\tau_{\\mathrm{gear}} = \\eta\\, G\\,\\tau_{\\mathrm{motor}} \\;\\;(\\eta \\le 1)`}/>
            <T
                en={<p>
                    Gearing also changes the dynamics. The rotor spins <InlineMath math='G'/> times faster than the
                    joint, so its kinetic energy is
                </p>}
                ko={<p>
                    기어는 dynamics도 바꾼다. Rotor는 관절보다 <InlineMath math='G'/>배 빨리 돌므로 운동 에너지는 다음과
                    같다.
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\mathcal{K} = \\tfrac12 I_{\\mathrm{rotor}}(G\\dot\\theta)^2
= \\tfrac12\\,\\underbrace{G^2 I_{\\mathrm{rotor}}}_{\\text{apparent inertia}}\\,\\dot\\theta^2`}/>
            </div>
            <T
                en={<p>
                    Seen from the joint, the rotor inertia is multiplied by <InlineMath math='G^2'/>: this{" "}
                    <strong>apparent (reflected) inertia</strong> can rival or exceed the whole link's inertia once{" "}
                    <InlineMath math='G'/> reaches typical values of 100 or more. This has an upside. For a joint
                    dominated by its own <InlineMath math='G^2 I_{\mathrm{rotor}}'/>, the configuration-dependence and
                    coupling of <InlineMath math='M(\theta)'/> matter little, which simplifies control at the cost of
                    speed, efficiency, and back-drivability. There is also an optimal gear ratio: the maximum
                    joint acceleration <InlineMath math='\alpha(G) = G\tau_{\max}/(I_{\mathrm{link}} + G^2 I_{\mathrm{rotor}})'/>{" "}
                    grows linearly in the numerator but quadratically in the denominator, and peaks at the
                    inertia-matched gear ratio <InlineMath math='G^* = \sqrt{I_{\mathrm{link}}/I_{\mathrm{rotor}}}'/>.
                    Sweep <InlineMath math='G'/> below to see the operating region, the reflected inertia, and the
                    acceleration change together:
                </p>}
                ko={<p>
                    관절에서 보면 rotor 관성이 <InlineMath math='G^2'/>배가 된다. 이{" "}
                    <strong>apparent (reflected) inertia</strong>는 <InlineMath math='G'/>가 흔히 쓰는 값인 100 이상이면 링크
                    전체의 관성과 비슷하거나 더 커질 수 있다. 장점도 있다.{" "}
                    <InlineMath math='G^2 I_{\mathrm{rotor}}'/>가 지배적인 관절에서는{" "}
                    <InlineMath math='M(\theta)'/>의 configuration 의존성과 관절 간 coupling의 영향이 작아 제어가 단순해진다.
                    대신 속도, 효율, back-drivability가 나빠진다. 최적 gear ratio도 존재한다. 최대 관절 가속도{" "}
                    <InlineMath math='\alpha(G) = G\tau_{\max}/(I_{\mathrm{link}} + G^2 I_{\mathrm{rotor}})'/>는
                    분자가 <InlineMath math='G'/>에 선형, 분모가 이차로 커진다. 그래서 inertia matching gear ratio{" "}
                    <InlineMath math='G^* = \sqrt{I_{\mathrm{link}}/I_{\mathrm{rotor}}}'/>에서 최대가 된다. 아래에서{" "}
                    <InlineMath math='G'/>를 바꾸며 작동 영역, apparent inertia, 최대 가속도가 어떻게 변하는지 볼 수 있다:
                </p>}
            />
            <GearedMotor/>
            <T
                en={<p>
                    A few remaining details. The rotor's inertia belongs to a different link than its
                    stator, and with gearing the Newton&ndash;Euler recursion can be extended to account for the fast
                    rotor twists. <strong>Friction</strong> at gears and bearings adds torque terms that the rigid-body
                    model omits: a velocity-independent Coulomb term, a viscous term proportional to{" "}
                    <InlineMath math='\dot\theta'/>, static friction exceeding kinetic, and load- and
                    temperature-dependence; heavily geared joints can lose a large fraction of their torque to it.
                    Joint and link <strong>flexibility</strong> add vibration modes beyond our rigid model. Finally,
                    everything the dynamics algorithms need about each link (mass, center-of-mass frame, and the six
                    entries of the symmetric rotational inertia matrix) is what a URDF's{" "}
                    <InlineMath math='\texttt{inertial}'/> element stores, alongside the joint origins and axes we
                    already used for kinematics in Chapter 4.
                </p>}
                ko={<p>
                    남은 세부 사항을 정리한다. Rotor의 관성은 stator와 다른 링크에 속한다. 기어가 있으면 빠르게 도는 rotor의
                    twist까지 계산하도록 Newton&ndash;Euler 재귀를 확장할 수 있다. 기어와 베어링의 <strong>마찰</strong>은
                    강체 모델에 없는 토크 항을 만든다. 속도와 무관한 Coulomb 항, <InlineMath math='\dot\theta'/>에
                    비례하는 viscous 항이 있고, static friction은 kinetic friction보다 크며, 하중과 온도에 따라서도 달라진다. gear ratio가 큰
                    관절은 토크의 상당 부분을 마찰로 잃기도 한다. 관절과 링크의 <strong>flexibility</strong>는 강체 모델에
                    없는 vibration mode를 더한다. 끝으로, dynamics 알고리즘이 링크마다 필요로 하는 값은 질량, center of mass frame,
                    대칭 rotational inertia matrix의 여섯 성분이다. 이 값들은 URDF의 <InlineMath math='\texttt{inertial}'/> 요소에
                    들어 있다. 관절의 origin과 axis는 4장 kinematics에서 이미 사용했다.
                </p>}
            />
        </>
    )
}

export default Chapter8
