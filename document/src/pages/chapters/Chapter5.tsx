import {BlockMath, InlineMath} from "../../components/math/Tex";
import JacobianColumns from "../../components/pages/chapter5/JacobianColumns";
import ManipulabilityEllipse from "../../components/pages/chapter5/ManipulabilityEllipse";
import VelocityMapping from "../../components/pages/chapter5/VelocityMapping";
import {T} from "../../libs/i18n";

const Chapter5 = () => {
    return (
        <>
            <T en={<h2>Manipulator Jacobian</h2>} ko={<h2>Manipulator Jacobian</h2>}/>
            <T
                en={<p>
                    Forward kinematics answers <em>where</em> the end-effector is for a given set of joint
                    positions. Velocity kinematics answers the related question: given the joint <em>velocities</em>{" "}
                    <InlineMath math='\dot\theta'/>, how fast and in what direction does the end-effector move? Writing
                    the forward kinematics as <InlineMath math='x = f(\theta)'/> and differentiating by the chain rule,
                </p>}
                ko={<p>
                    Forward Kinematics는 관절 위치가 주어졌을 때 end-effector가 <em>어디</em>에 있는지 구한다. Velocity Kinematics는
                    관절 <em>속도</em> <InlineMath math='\dot\theta'/>가 주어졌을 때 end-effector가
                    얼마나 빠르게, 어느 방향으로 움직이는지 구한다. Forward Kinematics를 <InlineMath math='x = f(\theta)'/>로 쓰고
                    chain rule로 미분하면 다음과 같다
                </p>}
            />
            <BlockMath math={`\\dot{x} = \\frac{\\partial f(\\theta)}{\\partial \\theta}\\,\\dot\\theta = J(\\theta)\\,\\dot\\theta`}/>
            <T
                en={<p>
                    The matrix <InlineMath math='J(\theta)'/> is the <strong>Jacobian</strong>. It is the linear map
                    from joint velocities to end-effector velocity, and because the trigonometric terms depend on the
                    configuration, it changes as the robot moves. For the 2R planar chain, differentiate the forward
                    kinematics <InlineMath math='x_1 = L_1\cos\theta_1 + L_2\cos(\theta_1{+}\theta_2)'/>,{" "}
                    <InlineMath math='x_2 = L_1\sin\theta_1 + L_2\sin(\theta_1{+}\theta_2)'/> term by term and collect
                    the <InlineMath math='\dot\theta'/>'s:
                </p>}
                ko={<p>
                    행렬 <InlineMath math='J(\theta)'/>가 <strong>Jacobian</strong>이다. 관절 속도를 end-effector
                    속도로 보내는 linear map이다. 삼각 함수 항이 configuration에 의존하므로 로봇이 움직이면 Jacobian도 변한다.
                    2R 평면 체인이라면 Forward Kinematics{" "}
                    <InlineMath math='x_1 = L_1\cos\theta_1 + L_2\cos(\theta_1{+}\theta_2)'/>,{" "}
                    <InlineMath math='x_2 = L_1\sin\theta_1 + L_2\sin(\theta_1{+}\theta_2)'/>를 항별로 미분해{" "}
                    <InlineMath math='\dot\theta'/>로 묶으면 된다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\begin{bmatrix} \dot x_1 \\ \dot x_2 \end{bmatrix} =
\underbrace{\begin{bmatrix}
-L_1\sin\theta_1 - L_2\sin(\theta_1{+}\theta_2) & -L_2\sin(\theta_1{+}\theta_2) \\
\;\;\,L_1\cos\theta_1 + L_2\cos(\theta_1{+}\theta_2) & L_2\cos(\theta_1{+}\theta_2)
\end{bmatrix}}_{J(\theta) \,=\, [J_1(\theta)\;\; J_2(\theta)]}
\begin{bmatrix} \dot\theta_1 \\ \dot\theta_2 \end{bmatrix}'/>
            </div>
            <T
                en={<p>
                    The tip velocity is then <InlineMath math='v_\text{tip} = J_1(\theta)\dot\theta_1 + J_2(\theta)\dot\theta_2'/>.
                    Each column <InlineMath math='J_i(\theta)'/> has a direct physical meaning: it is the tip velocity
                    produced when joint <InlineMath math='i'/> turns at unit speed and the others are held still. Drag
                    the sliders below. The two arrows are <InlineMath math='J_1'/> and <InlineMath math='J_2'/>.
                    When they line up (at <InlineMath math='\theta_2 = 0'/> or <InlineMath math='\pm\pi'/>) the tip can
                    move only perpendicular to the arm and not along it, <InlineMath math='\det J = L_1 L_2 \sin\theta_2'/> is
                    zero, and the arm is at a <strong>singularity</strong>.
                </p>}
                ko={<p>
                    따라서 tip 속도는 <InlineMath math='v_\text{tip} = J_1(\theta)\dot\theta_1 + J_2(\theta)\dot\theta_2'/>이다.
                    각 열 <InlineMath math='J_i(\theta)'/>에는 물리적 의미가 있다. 관절 <InlineMath math='i'/>만
                    단위 속도로 회전하고 나머지는 멈춰 있을 때의 tip 속도다. 아래 그림의
                    두 화살표가 <InlineMath math='J_1'/>과 <InlineMath math='J_2'/>다. 둘이 나란해지면
                    (<InlineMath math='\theta_2 = 0'/> 또는 <InlineMath math='\pm\pi'/>) tip은 팔에 수직인 방향으로만 움직일 수
                    있고 팔이 뻗은 방향으로는 움직이지 못한다. 이때 <InlineMath math='\det J = L_1 L_2 \sin\theta_2'/>가 0이 되며,
                    이런 자세를 <strong>Singularity</strong>라 한다.
                </p>}
            />
            <JacobianColumns/>
            <T
                en={<p>
                    In the next figure, drag on the left to choose how fast each joint spins. On the
                    right, the tip shows the resulting velocity <InlineMath math='J\dot\theta'/>.
                    Pressing <strong>▶</strong> drives the arm with your chosen{" "}
                    <InlineMath math='\dot\theta'/>, and the tip leaves a trail along the arrow. The dashed
                    parallelogram at the tip is the set of all tip velocities reachable with{" "}
                    <InlineMath math='|\dot\theta_i| \le 1'/>. The dashed ellipse is the image of the
                    "equal-effort" circle, the <strong>manipulability ellipse</strong> discussed
                    below. As you straighten the elbow (<InlineMath math='\theta_2 \to 0'/>), the reachable
                    tip velocities collapse onto a line. This is a singularity.
                </p>}
                ko={<p>
                    다음 그림의 왼쪽에서 각 관절을 얼마나 빨리 돌릴지 드래그로 고르면 오른쪽 tip에 그
                    결과 속도 <InlineMath math='J\dot\theta'/>가 나타난다. <strong>▶</strong>를
                    누르면 고른 <InlineMath math='\dot\theta'/>로 팔이 움직이고, tip의 자취가 화살표를
                    따라간다. tip에 그려진 점선 평행사변형은 <InlineMath math='|\dot\theta_i| \le 1'/>일 때 tip이 낼
                    수 있는 속도 전체다. 점선 타원은 iso-effort 원을 Jacobian으로 보낸 것으로, 아래에서 다룰{" "}
                    <strong>manipulability ellipse</strong>다. 팔꿈치를 펴면(<InlineMath math='\theta_2 \to 0'/>)
                    tip이 낼 수 있는 속도가 직선 하나로 줄어든다. 이것이 singularity다.
                </p>}
            />
            <VelocityMapping/>
            <T
                en={<p>
                    In the general spatial case the tip velocity is the six-dimensional twist{" "}
                    <InlineMath math='\mathcal{V}'/>, and the same idea holds: column <InlineMath math='i'/> of the
                    Jacobian is the screw axis of joint <InlineMath math='i'/>, expressed for the <em>current</em>{" "}
                    configuration rather than the zero configuration used by the product-of-exponentials formula.
                </p>}
                ko={<p>
                    일반적인 공간 로봇에서는 tip 속도가 6차원 twist <InlineMath math='\mathcal{V}'/>가 되고, 열의 의미도
                    비슷하다. Jacobian의 <InlineMath math='i'/>번째 열은 관절 <InlineMath math='i'/>의 screw axis다.
                    다만 Product of Exponentials(PoE) 공식은 zero position의 축을 쓰지만, Jacobian은 <em>현재</em> configuration의
                    축을 쓴다.
                </p>}
            />

            <T en={<h2>Space and Body Jacobian</h2>} ko={<h2>Space Jacobian과 Body Jacobian</h2>}/>
            <T
                en={<p>
                    Just as a twist can be written in the fixed frame (<InlineMath math='\mathcal{V}_s'/>) or the
                    end-effector frame (<InlineMath math='\mathcal{V}_b'/>), there are two Jacobians, and both
                    follow from the PoE formula. Differentiate{" "}
                    <InlineMath math='T = e^{[\mathcal{S}_1]\theta_1}\cdots e^{[\mathcal{S}_n]\theta_n}M'/> with
                    the product rule (each factor contributes{" "}
                    <InlineMath math='[\mathcal{S}_i]\dot\theta_i\,e^{[\mathcal{S}_i]\theta_i}'/>) and multiply
                    by <InlineMath math='T^{-1}'/> on the right. The trailing factors cancel in each term:
                </p>}
                ko={<p>
                    twist를 fixed frame(<InlineMath math='\mathcal{V}_s'/>)으로도, end-effector frame(<InlineMath
                    math='\mathcal{V}_b'/>)으로도 쓸 수 있듯이 Jacobian도 두 가지다. 둘 다 PoE 공식에서 유도한다.{" "}
                    <InlineMath math='T = e^{[\mathcal{S}_1]\theta_1}\cdots e^{[\mathcal{S}_n]\theta_n}M'/>을
                    product rule로 미분하면 각 인자에서{" "}
                    <InlineMath math='[\mathcal{S}_i]\dot\theta_i\,e^{[\mathcal{S}_i]\theta_i}'/>가 나온다.
                    오른쪽에 <InlineMath math='T^{-1}'/>을 곱하면 항마다 뒤쪽 인자들이 소거된다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='[\mathcal{V}_s] = \dot TT^{-1}
= [\mathcal{S}_1]\dot\theta_1
+ e^{[\mathcal{S}_1]\theta_1}[\mathcal{S}_2]e^{-[\mathcal{S}_1]\theta_1}\dot\theta_2
+ e^{[\mathcal{S}_1]\theta_1}e^{[\mathcal{S}_2]\theta_2}[\mathcal{S}_3]e^{-[\mathcal{S}_2]\theta_2}e^{-[\mathcal{S}_1]\theta_1}\dot\theta_3 + \cdots'/>
            </div>
            <T
                en={<p>
                    Each term is a conjugation <InlineMath math='T[\mathcal{S}]T^{-1}'/>, which is the adjoint
                    map from Chapter 3. So <InlineMath math='\mathcal{V}_s'/> is a sum of columns times joint
                    rates, <InlineMath math='\mathcal{V}_s = J_s(\theta)\dot\theta'/>, with
                </p>}
                ko={<p>
                    각 항은 conjugation <InlineMath math='T[\mathcal{S}]T^{-1}'/> 꼴이고, 이것은 3장의 adjoint map이다.
                    따라서 <InlineMath math='\mathcal{V}_s'/>는 열 벡터에 관절 속도를 곱해 더한 값,{" "}
                    <InlineMath math='\mathcal{V}_s = J_s(\theta)\dot\theta'/>가 되고, 각 열은 다음과 같다
                </p>}
            />
            <BlockMath math={`J_{si}(\\theta) = \\big[\\mathrm{Ad}_{e^{[\\mathcal{S}_1]\\theta_1}\\cdots e^{[\\mathcal{S}_{i-1}]\\theta_{i-1}}}\\big]\\,\\mathcal{S}_i, \\qquad J_{s1} = \\mathcal{S}_1`}/>
            <T
                en={<p>
                    Physically, <InlineMath math='J_{si}'/> is the screw axis of joint{" "}
                    <InlineMath math='i'/> after the first <InlineMath math='i-1'/> joints have carried it to
                    the current configuration. Joints <em>beyond</em> <InlineMath math='i'/> cannot move axis{" "}
                    <InlineMath math='i'/>, so they do not appear. The procedure is the same as reading
                    off the <InlineMath math='\mathcal{S}_i'/> in Chapter 4, but at an arbitrary{" "}
                    <InlineMath math='\theta'/> instead of <InlineMath math='\theta = 0'/>. As an example, take
                    the spatial RRRP chain (all revolute axes vertical, prismatic last):
                </p>}
                ko={<p>
                    물리적으로 <InlineMath math='J_{si}'/>는 관절 <InlineMath math='i'/>의 screw axis를 앞의{" "}
                    <InlineMath math='i-1'/>개 관절이 현재 configuration까지 옮겨 놓은 것이다.{" "}
                    <InlineMath math='i'/> <em>뒤의</em> 관절들은 축 <InlineMath math='i'/>를 움직일 수 없으므로
                    식에 나타나지 않는다. 4장에서 <InlineMath math='\mathcal{S}_i'/>를 읽던 방법을{" "}
                    <InlineMath math='\theta = 0'/> 대신 임의의 <InlineMath math='\theta'/>에서 쓰면 된다.
                    공간 RRRP 체인(회전 축은 모두 수직, 마지막은 prismatic)을 예로 들면 다음과 같다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='J_s(\theta) = \begin{bmatrix}
0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 1 & 1 & 1 & 0 \\
0 & L_1 s_1 & L_1 s_1 + L_2 s_{12} & 0 \\
0 & -L_1 c_1 & -L_1 c_1 - L_2 c_{12} & 0 \\
0 & 0 & 0 & 1
\end{bmatrix}'/>
            </div>
            <T
                en={<p>
                    Each column is the twist produced when only that joint moves at unit speed. Column 1: rotation about the base's
                    vertical axis through the origin, so <InlineMath math='\omega = (0,0,1)'/>,{" "}
                    <InlineMath math='v = 0'/>. Columns 2 and 3: the same vertical rotation, but the axes have been moved by the earlier joints to{" "}
                    <InlineMath math='q_2 = (L_1c_1, L_1s_1, 0)'/> and{" "}
                    <InlineMath math='q_3 = (L_1c_1 + L_2c_{12}, L_1s_1 + L_2s_{12}, 0)'/>, which gives the{" "}
                    <InlineMath math='v = -\omega\times q'/> entries. Column 4: the
                    prismatic joint moves the tip straight up, a pure translation{" "}
                    <InlineMath math='(0, 0, 0, 0, 0, 1)'/>. The <strong>body Jacobian</strong>{" "}
                    <InlineMath math='J_b(\theta)'/> comes from the same computation on{" "}
                    <InlineMath math='[\mathcal{V}_b] = T^{-1}\dot T'/> with the body-form PoE. This time the factors{" "}
                    <em>after</em> joint <InlineMath math='i'/> remain:
                </p>}
                ko={<p>
                    각 열은 그 관절만 단위 속도로 움직일 때의 twist다. 1열은 원점을 지나는 수직축 둘레의
                    회전이므로 <InlineMath math='\omega = (0,0,1)'/>,{" "}
                    <InlineMath math='v = 0'/>이다. 2열과 3열도 수직축 둘레의 회전이지만, 앞의 관절들이 축을 각각{" "}
                    <InlineMath math='q_2 = (L_1c_1, L_1s_1, 0)'/>와{" "}
                    <InlineMath math='q_3 = (L_1c_1 + L_2c_{12}, L_1s_1 + L_2s_{12}, 0)'/>으로 옮겨 놓았다. 그래서{" "}
                    <InlineMath math='v = -\omega\times q'/> 성분이 생긴다. 4열의 prismatic 관절은 tip을
                    위로 밀기만 하므로 순수 병진 <InlineMath math='(0, 0, 0, 0, 0, 1)'/>이다. <strong>Body Jacobian</strong>{" "}
                    <InlineMath math='J_b(\theta)'/>는 body-form PoE로{" "}
                    <InlineMath math='[\mathcal{V}_b] = T^{-1}\dot T'/>를 계산하면 나온다. 이번에는 관절{" "}
                    <InlineMath math='i'/> <em>뒤의</em> 인자들이 남는다:
                </p>}
            />
            <BlockMath math={`J_{bi}(\\theta) = \\big[\\mathrm{Ad}_{e^{-[\\mathcal{B}_n]\\theta_n}\\cdots e^{-[\\mathcal{B}_{i+1}]\\theta_{i+1}}}\\big]\\,\\mathcal{B}_i, \\qquad J_{bn} = \\mathcal{B}_n`}/>
            <T
                en={<p>
                    This is the screw axis of joint <InlineMath math='i'/> seen from the <em>displaced
                    end-effector frame</em>, unaffected by the joints closer to the base. The two Jacobians are related by
                    the adjoint map:
                </p>}
                ko={<p>
                    즉 <em>움직인 end-effector frame</em>에서 본 관절 <InlineMath math='i'/>의 screw axis며,
                    base에 더 가까운 관절들의 영향을 받지 않는다. 두 Jacobian은 adjoint map으로
                    변환된다:
                </p>}
            />
            <BlockMath math={`J_b(\\theta) = \\big[\\mathrm{Ad}_{T_{bs}}\\big] J_s(\\theta), \\qquad J_s(\\theta) = \\big[\\mathrm{Ad}_{T_{sb}}\\big] J_b(\\theta)`}/>
            <T
                en={<p>
                    Since the adjoint map is always invertible, <InlineMath math='J_s(\theta)'/> and{" "}
                    <InlineMath math='J_b(\theta)'/> always have the <strong>same rank</strong>. Whether a configuration is singular does not depend on the frame used to describe it.
                </p>}
                ko={<p>
                    adjoint map은 항상 invertible하므로, <InlineMath math='J_s(\theta)'/>와{" "}
                    <InlineMath math='J_b(\theta)'/>는 항상 <strong>같은 rank</strong>를 갖는다. 따라서 어떤 configuration이 singularity인지는
                    어느 frame으로 기술하든 달라지지 않는다.
                </p>}
            />
            <T
                en={<p>
                    Two more points. First, the task may be described by a minimal coordinate
                    vector <InlineMath math='q'/> instead of a twist: <InlineMath math='(x, y, \theta)'/> for a planar task, or
                    exponential coordinates <InlineMath math='r = \hat\omega\theta'/> followed by position in space.
                    The corresponding <strong>analytic Jacobian</strong>{" "}
                    <InlineMath math='J_a'/> in <InlineMath math='\dot q = J_a(\theta)\dot\theta'/> is the
                    geometric Jacobian after a change of coordinates, e.g.
                </p>}
                ko={<p>
                    두 가지를 덧붙인다. 첫째, task를 twist 대신 최소 좌표 벡터{" "}
                    <InlineMath math='q'/>로 기술할 수도 있다. 평면이면 <InlineMath math='(x, y, \theta)'/>, 공간이면
                    exponential coordinates <InlineMath math='r = \hat\omega\theta'/>와 위치를 차례로 쌓은 벡터다. 이때{" "}
                    <InlineMath math='\dot q = J_a(\theta)\dot\theta'/>의 <strong>analytic Jacobian</strong>{" "}
                    <InlineMath math='J_a'/>는 geometric Jacobian에 좌표 변환을 곱한 것이다. 예컨대
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='J_a(\theta) = \begin{bmatrix} A^{-1}(r) & 0 \\ 0 & R_{sb}(\theta) \end{bmatrix} J_b(\theta),
\qquad \omega_b = A(r)\,\dot r'/>
            </div>
            <T
                en={<p>
                    Second, consider the inverse problem of finding the <InlineMath math='\dot\theta'/> that produces a
                    desired twist <InlineMath math='\mathcal{V}'/>. If{" "}
                    <InlineMath math='n = 6'/> and <InlineMath math='J'/> is full rank,{" "}
                    <InlineMath math='\dot\theta = J^{-1}\mathcal{V}'/>. With <InlineMath math='n < 6'/> some
                    twists cannot be produced. With <InlineMath math='n > 6'/> the robot is{" "}
                    <strong>redundant</strong>, and the six constraints leave <InlineMath math='n - 6'/> freedoms of{" "}
                    <em>internal motion</em>. For example, with your palm fixed on a table your elbow can still swing.
                    Chapter 6 covers this problem in detail.
                </p>}
                ko={<p>
                    둘째, 원하는 twist <InlineMath math='\mathcal{V}'/>를 내는{" "}
                    <InlineMath math='\dot\theta'/>를 구하는 역문제가 있다. <InlineMath math='n = 6'/>이고{" "}
                    <InlineMath math='J'/>가 full rank면{" "}
                    <InlineMath math='\dot\theta = J^{-1}\mathcal{V}'/>다. <InlineMath math='n < 6'/>이면 낼 수 없는
                    twist가 있다. <InlineMath math='n > 6'/>이면{" "}
                    <strong>redundant</strong> 로봇이고, 제약 여섯 개를 빼고도 <InlineMath math='n - 6'/> DoF의{" "}
                    <em>내부 운동</em>이 남는다. 손바닥을 탁자에 붙인 채로도 팔꿈치를 움직일 수 있는 것이 그 예다.
                    이 문제는 6장에서 자세히 다룬다.
                </p>}
            />

            <T en={<h2>Statics of Open Chains</h2>} ko={<h2>Open Chain의 Statics</h2>}/>
            <T
                en={<p>
                    The Jacobian also appears in statics. By conservation of power, at static equilibrium the power
                    delivered by the joint torques equals the power the end-effector exerts on its environment,{" "}
                    <InlineMath math='\tau^{\mathsf T}\dot\theta = \mathcal{F}^{\mathsf T}\mathcal{V}'/>. Substituting{" "}
                    <InlineMath math='\mathcal{V} = J(\theta)\dot\theta'/> and requiring this for all{" "}
                    <InlineMath math='\dot\theta'/> gives
                </p>}
                ko={<p>
                    Jacobian은 statics에도 쓰인다. power 보존에 따라, static equilibrium에서 관절 토크가 전달하는 power는
                    end-effector가 환경에 가하는 power와 같다. 즉{" "}
                    <InlineMath math='\tau^{\mathsf T}\dot\theta = \mathcal{F}^{\mathsf T}\mathcal{V}'/>다. 여기에{" "}
                    <InlineMath math='\mathcal{V} = J(\theta)\dot\theta'/>를 대입하면, 모든{" "}
                    <InlineMath math='\dot\theta'/>에 대해 성립해야 하므로 다음 식이 나온다
                </p>}
            />
            <BlockMath math={`\\tau = J^{\\mathsf T}(\\theta)\\,\\mathcal{F}`}/>
            <T
                en={<p>
                    The Jacobian maps joint velocities to a twist, and its transpose maps an end-effector wrench{" "}
                    <InlineMath math='\mathcal{F}'/> to the joint torques needed to produce it. A wrench in the
                    null space of <InlineMath math='J^{\mathsf T}'/> requires no joint torque, because the structure
                    carries it. A heavy suitcase is easier to carry with the arm hanging straight down than with a bent
                    elbow for this reason. With the elbow straight the arm is at a singularity, and the load passes
                    through the joints without needing torque.
                </p>}
                ko={<p>
                    Jacobian은 관절 속도를 twist로 보내고, 그 전치는 end-effector wrench{" "}
                    <InlineMath math='\mathcal{F}'/>를 그 wrench를 내는 데 필요한 관절 토크로 보낸다.{" "}
                    <InlineMath math='J^{\mathsf T}'/>의 null space에 있는 wrench는 구조물이 떠받치므로 관절 토크가
                    필요 없다. 무거운 여행 가방을 들 때 팔꿈치를 굽히는 것보다 팔을 곧게 늘어뜨리는 편이 쉬운 것도 이
                    때문이다. 팔꿈치를 편 자세는 singularity이고, 하중이 토크 없이 관절을 통해 전달된다.
                </p>}
            />
            <T
                en={<p>
                    The joint count matters here too. If <InlineMath math='n = 6'/> and{" "}
                    <InlineMath math='J^{\mathsf T}'/> is invertible, any wrench can be produced:{" "}
                    <InlineMath math='\mathcal{F} = J^{-\mathsf T}\tau'/>. If <InlineMath math='n < 6'/>, the
                    robot can <em>actively</em> generate wrenches only in an <InlineMath math='n'/>-dimensional
                    subspace, yet it <em>resists</em> wrenches in the remaining <InlineMath math='6-n'/> directions
                    without joint torque. A motorized door (<InlineMath math='n = 1'/>) can only push its knob along the
                    circle of motion, but resists any other wrench without effort. If{" "}
                    <InlineMath math='n > 6'/>, internal motions remain possible even when the end-effector is
                    embedded in concrete. Statics alone is then not enough, and dynamics must be considered.
                </p>}
                ko={<p>
                    여기서도 관절 수에 따라 상황이 달라진다. <InlineMath math='n = 6'/>이고{" "}
                    <InlineMath math='J^{\mathsf T}'/>가 invertible이면 어떤 wrench든 만들 수 있다:{" "}
                    <InlineMath math='\mathcal{F} = J^{-\mathsf T}\tau'/>. <InlineMath math='n < 6'/>이면
                    로봇이 <em>능동적으로</em> 낼 수 있는 wrench는 <InlineMath math='n'/>차원 부분공간에 한정된다.
                    나머지 <InlineMath math='6-n'/>개 방향의 wrench는 관절 토크 없이 <em>버틴다</em>. 모터 달린 문(<InlineMath
                    math='n = 1'/>)은 손잡이를 운동 원호 방향으로만 밀 수 있지만, 다른 방향의 wrench는
                    힘들이지 않고 견딘다. <InlineMath math='n > 6'/>이면 end-effector를 콘크리트에
                    박아도 내부 운동이 남는다. 이때는 statics만으로 부족하고 dynamics까지 고려해야 한다.
                </p>}
            />

            <T en={<h2>Singularities</h2>} ko={<h2>Singularity</h2>}/>
            <T
                en={<p>
                    A <strong>kinematic singularity</strong> is a configuration where <InlineMath math='J(\theta)'/>{" "}
                    loses rank, so the end-effector loses the ability to move instantaneously in one or more directions.
                    For a spatial 6R arm, the following geometric conditions, among others, make the rank drop:
                </p>}
                ko={<p>
                    <strong>Kinematic Singularity</strong>는 <InlineMath math='J(\theta)'/>의 rank가 떨어지는 configuration이다.
                    이때 end-effector가 순간적으로 움직일 수 없는 방향이 하나 이상 생긴다. 공간 6R 팔에서는 예를 들어
                    다음과 같은 경우에 rank가 떨어진다:
                </p>}
            />
            <T
                en={<ul className="list-disc pl-6 space-y-1">
                    <li>two revolute joint axes become <strong>collinear</strong>;</li>
                    <li>three revolute axes become <strong>parallel and coplanar</strong>;</li>
                    <li>four revolute axes <strong>intersect at a common point</strong>;</li>
                    <li>six revolute axes all <strong>intersect a common line</strong>.</li>
                </ul>}
                ko={<ul className="list-disc pl-6 space-y-1">
                    <li>두 Revolute Joint 축이 <strong>collinear</strong>가 된다.</li>
                    <li>세 회전 축이 <strong>parallel하면서 coplanar</strong>하다.</li>
                    <li>네 회전 축이 <strong>한 점에서 만난다</strong>.</li>
                    <li>여섯 회전 축이 모두 <strong>한 직선과 만난다</strong>.</li>
                </ul>}
            />
            <T
                en={<p>
                    In every case the Jacobian columns become linearly dependent. Take the collinear case
                    as an example. With <InlineMath math='\omega_{s1} = \omega_{s2}'/> and both{" "}
                    <InlineMath math='q_1, q_2'/> on the shared axis,{" "}
                    <InlineMath math='\omega_{s1}\times(q_1 - q_2) = 0'/>, so
                </p>}
                ko={<p>
                    모든 경우에 Jacobian의 열들이 linearly dependent해진다. collinear인 경우의 증명은 다음과 같다.{" "}
                    <InlineMath math='\omega_{s1} = \omega_{s2}'/>이고 <InlineMath math='q_1, q_2'/>가 모두
                    같은 축 위에 있으므로 <InlineMath math='\omega_{s1}\times(q_1 - q_2) = 0'/>이다. 따라서
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='J_{s1} = \begin{bmatrix} \omega_{s1} \\ -\omega_{s1}\times q_1 \end{bmatrix}
= \begin{bmatrix} \omega_{s2} \\ -\omega_{s2}\times q_2 \end{bmatrix} = J_{s2}
\quad\Longrightarrow\quad \operatorname{rank} J_s < 6'/>
            </div>
            <T
                en={<p>
                    Singularities also do not depend on where the base and end-effector frames are placed.
                    Relocating the base (<InlineMath math="T' = PT"/>) cancels out of <InlineMath math='T^{-1}\dot T'/>,
                    relocating the end-effector frame (<InlineMath math="T' = TQ"/>) cancels out of{" "}
                    <InlineMath math='\dot TT^{-1}'/>, and <InlineMath math='J_s'/> and <InlineMath math='J_b'/> have
                    the same rank.
                </p>}
                ko={<p>
                    Singularity는 base frame과 end-effector frame을 어디에 두는지와도 무관하다. base
                    이동(<InlineMath math="T' = PT"/>)은 <InlineMath math='T^{-1}\dot T'/>에서 소거되고, end-effector frame
                    이동(<InlineMath math="T' = TQ"/>)은 <InlineMath math='\dot TT^{-1}'/>에서 소거된다. 그리고{" "}
                    <InlineMath math='J_s'/>와 <InlineMath math='J_b'/>의 rank는 같다.
                </p>}
            />

            <T en={<h2>Manipulability and Force Ellipsoids</h2>} ko={<h2>Manipulability Ellipsoid와 Force Ellipsoid</h2>}/>
            <T
                en={<p>
                    We would like to measure how close a posture is to a singularity and in which directions the arm
                    moves easily. Map the unit sphere of "iso-effort" joint velocities <InlineMath math='\|\dot\theta\| = 1'/>{" "}
                    through the Jacobian. Substituting <InlineMath math='\dot\theta = J^{-1}\dot q'/>,
                </p>}
                ko={<p>
                    어떤 자세가 Singularity에 얼마나 가까운지, 팔이 어느 방향으로 잘 움직이는지는 다음과 같이 잰다.
                    Iso-effort 관절 속도의 단위 구 <InlineMath math='\|\dot\theta\| = 1'/>을 Jacobian으로
                    보낸다. <InlineMath math='\dot\theta = J^{-1}\dot q'/>를 대입하면 다음과 같다
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='1 = \dot\theta^{\mathsf T}\dot\theta
= \dot q^{\mathsf T}\,(JJ^{\mathsf T})^{-1}\dot q
= \dot q^{\mathsf T}A^{-1}\dot q,
\qquad A = JJ^{\mathsf T}'/>
            </div>
            <T
                en={<p>
                    This is the equation of an ellipsoid: the <strong>manipulability ellipsoid</strong>. Its
                    principal axes are the eigenvectors of <InlineMath math='A'/>, its semi-axis lengths the{" "}
                    <InlineMath math='\sqrt{\lambda_i}'/> (the singular values <InlineMath math='\ell_i'/> of{" "}
                    <InlineMath math='J'/>), and its volume is proportional to{" "}
                    <InlineMath math='\sqrt{\det A}'/>. If the ellipse is round, the tip moves equally well in all
                    directions. If it is thin, the arm is nearly singular. At a singularity it collapses to a line
                    segment.
                </p>}
                ko={<p>
                    이것은 ellipsoid의 방정식이며, 이 ellipsoid를 <strong>Manipulability Ellipsoid</strong>라 한다. principal axis는{" "}
                    <InlineMath math='A'/>의 eigenvector, 반축 길이는 <InlineMath math='\sqrt{\lambda_i}'/>{" "}
                    (<InlineMath math='J'/>의 singular value <InlineMath math='\ell_i'/>), 부피는{" "}
                    <InlineMath math='\sqrt{\det A}'/>에 비례한다. 타원이 둥글면 tip이 모든 방향으로 똑같이 잘
                    움직인다. 타원이 가늘면 singularity에 가깝고, singularity에서는 선분이 된다.
                </p>}
            />
            <T
                en={<p>
                    Three scalar measures are in common use: the axis ratio{" "}
                    <InlineMath math='\mu_1 = \sqrt{\lambda_\text{max}/\lambda_\text{min}} \ge 1'/> (isotropy;
                    1 is best), its square <InlineMath math='\mu_2'/> (the <em>condition number</em> of{" "}
                    <InlineMath math='A'/>), and the volume measure{" "}
                    <InlineMath math='\mu_3 = \sqrt{\det A}'/> (bigger is better).
                </p>}
                ko={<p>
                    이를 숫자 하나로 요약하는 지표로는 보통 세 가지를 쓴다. 긴 축 ÷ 짧은 축 비율{" "}
                    <InlineMath math='\mu_1 = \sqrt{\lambda_\text{max}/\lambda_\text{min}} \ge 1'/> (1에 가까울수록 모든 방향이 고르게 쉽다), 그 제곱 <InlineMath math='\mu_2'/> (<InlineMath math='A'/>의{" "}
                    <em>condition number</em>), 그리고 ellipsoid 부피에 비례하는 지표{" "}
                    <InlineMath math='\mu_3 = \sqrt{\det A}'/> (클수록 좋다).
                </p>}
            />
            <T
                en={<p>
                    Move the sliders and watch the ellipse change shape. The ratio{" "}
                    <InlineMath math='\ell_\text{max}/\ell_\text{min}'/> indicates how close the arm is to a singularity and
                    goes to infinity as <InlineMath math='\theta_2 \to 0'/>. Now turn on the <strong>force
                    ellipsoid</strong>. Its semi-axis lengths are the <em>reciprocals</em> of the manipulability ones, so
                    the arm pushes weakly in directions where it moves fast, and vice versa. At a singularity the
                    manipulability ellipse shrinks to a segment while the force ellipse grows without bound in the
                    orthogonal direction.
                </p>}
                ko={<p>
                    슬라이더를 움직이면 타원의 모양이 변한다. 비율{" "}
                    <InlineMath math='\ell_\text{max}/\ell_\text{min}'/>은 Singularity에 얼마나 가까운지 나타내며,{" "}
                    <InlineMath math='\theta_2 \to 0'/>이면 무한대로 커진다. <strong>Force Ellipsoid</strong>도
                    표시할 수 있다. 반축 길이가 Manipulability Ellipsoid의 <em>역수</em>이므로, 빠르게 움직이는 방향으로는 미는 힘이 약하고 느린 방향으로는 강하다.
                    Singularity에서 Manipulability ellipse는 선분이 되고, Force ellipse는 그와 직교하는 방향으로 한없이 커진다.
                </p>}
            />
            <ManipulabilityEllipse/>
            <T
                en={<p>
                    This relation can be derived. From <InlineMath math='\tau = J^{\mathsf T}\mathcal{F}'/>, the unit
                    torque sphere <InlineMath math='\|\tau\| = 1'/> maps to the force ellipsoid{" "}
                    <InlineMath math='f^{\mathsf T}B^{-1}f = 1'/> with{" "}
                    <InlineMath math='B = (JJ^{\mathsf T})^{-1} = A^{-1}'/>. It has the same eigenvectors as{" "}
                    <InlineMath math='A'/> and reciprocal semi-axes <InlineMath math='1/\sqrt{\lambda_i}'/>. The
                    product of the two ellipsoid volumes is therefore <em>constant</em> over all postures.
                    A posture with larger velocity manipulability has less force capability, and vice
                    versa. The suitcase example in the statics section is a case of this trade-off.
                </p>}
                ko={<p>
                    이 관계는 식으로 유도할 수 있다. <InlineMath math='\tau = J^{\mathsf T}\mathcal{F}'/>에 따라 단위 토크 구{" "}
                    <InlineMath math='\|\tau\| = 1'/>은 force ellipsoid{" "}
                    <InlineMath math='f^{\mathsf T}B^{-1}f = 1'/>로 옮겨지고,{" "}
                    <InlineMath math='B = (JJ^{\mathsf T})^{-1} = A^{-1}'/>이다.{" "}
                    <InlineMath math='A'/>와 eigenvector는 같고 반축은 역수 <InlineMath math='1/\sqrt{\lambda_i}'/>다.
                    따라서 두 ellipsoid 부피의 곱은 어떤 자세에서도 <em>일정</em>하다. 속도 manipulability가 큰 자세에서는 낼 수 있는 힘이 작고,
                    그 반대도 마찬가지다. statics 절의 여행 가방도 이런 trade-off의 예다.
                </p>}
            />
        </>
    )
}

export default Chapter5
