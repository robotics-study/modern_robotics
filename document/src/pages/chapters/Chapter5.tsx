import {BlockMath, InlineMath} from "../../components/math/Tex";
import {Example, Proof, Theorem} from "../../components/math/Statement";
import Terms, {Term} from "../../components/math/Terms";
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
            <Terms>
                <Term math='x'
                      en={<>coordinates of the end-effector</>}
                      ko={<>end-effector의 좌표</>}/>
                <Term math='f'
                      en={<>forward kinematics</>}
                      ko={<>forward kinematics</>}/>
                <Term math='J(\theta)'
                      en={<>new term: Jacobian, the matrix of partial derivatives <InlineMath math='\partial f/\partial\theta'/></>}
                      ko={<>새로 추가된 항. Jacobian. 편미분 행렬 <InlineMath math='\partial f/\partial\theta'/></>}/>
            </Terms>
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
            <Terms>
                <Term math='x_1, x_2'
                      en={<>position of the tip</>}
                      ko={<>tip의 위치</>}/>
                <Term math='L_1, L_2'
                      en={<>link lengths</>}
                      ko={<>링크 길이</>}/>
                <Term math='\theta_1, \theta_2'
                      en={<>joint angles, <InlineMath math='\theta_2'/> measured from link 1</>}
                      ko={<>관절각. <InlineMath math='\theta_2'/>는 링크 1을 기준으로 잰다</>}/>
                <Term math='J_i(\theta)'
                      en={<>new term: column <InlineMath math='i'/> of the Jacobian</>}
                      ko={<>새로 추가된 항. Jacobian의 <InlineMath math='i'/>번째 열</>}/>
            </Terms>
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
                    The determinant is worth computing once. Column operations do not change it, so subtract the second
                    column from the first, which leaves <InlineMath math='L_1(-\sin\theta_1, \cos\theta_1)'/>. Then{" "}
                    <InlineMath math='\det J = L_1L_2\big(-\sin\theta_1\cos(\theta_1{+}\theta_2) + \cos\theta_1\sin(\theta_1{+}\theta_2)\big) = L_1L_2\sin\theta_2'/>.
                    It does not contain <InlineMath math='\theta_1'/>, because turning the whole arm about its base
                    cannot change how freely the tip moves.
                </p>}
                ko={<p>
                    행렬식은 다음과 같이 계산한다. 한 열에서 다른 열을 빼도 행렬식은 변하지 않으므로, 첫째 열에서 둘째
                    열을 빼서 <InlineMath math='L_1(-\sin\theta_1, \cos\theta_1)'/>로 만든다. 그러면{" "}
                    <InlineMath math='\det J = L_1L_2\big(-\sin\theta_1\cos(\theta_1{+}\theta_2) + \cos\theta_1\sin(\theta_1{+}\theta_2)\big) = L_1L_2\sin\theta_2'/>다.{" "}
                    <InlineMath math='\theta_1'/>은 들어 있지 않다. 팔 전체를 base 둘레로 돌려도 tip이 얼마나 자유롭게
                    움직이는지는 달라지지 않기 때문이다.
                </p>}
            />
            <T
                en={<p>
                    In the next figure, drag on the left to choose how fast each joint spins. On the
                    right, the tip shows the resulting velocity <InlineMath math='J\dot\theta'/>.
                    Pressing <strong>▶</strong> drives the arm with your chosen{" "}
                    <InlineMath math='\dot\theta'/>, and the tip leaves a trail along the arrow. The dashed
                    parallelogram at the tip is the set of all tip velocities reachable with{" "}
                    <InlineMath math='|\dot\theta_i| \le 1'/>. The dashed ellipse is the image of
                    the "iso-effort" circle, the <strong>manipulability ellipse</strong> discussed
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
            <Terms>
                <Term math='[\mathcal{V}_s]'
                      en={<>matrix form of the spatial twist</>}
                      ko={<>spatial twist의 행렬 표현</>}/>
                <Term math='\mathcal{S}_i, \dot\theta_i'
                      en={<>screw axis and rate of joint <InlineMath math='i'/></>}
                      ko={<>관절 <InlineMath math='i'/>의 screw axis와 관절 속도</>}/>
            </Terms>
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
            <Terms>
                <Term math='J_{si}'
                      en={<>new term: column <InlineMath math='i'/> of the space Jacobian <InlineMath math='J_s'/></>}
                      ko={<>새로 추가된 항. space Jacobian <InlineMath math='J_s'/>의 <InlineMath math='i'/>번째 열</>}/>
                <Term math='\mathcal{S}_i'
                      en={<>screw axis of joint <InlineMath math='i'/> at the home position, in the space frame</>}
                      ko={<>home position에서 space frame으로 표현한 관절 <InlineMath math='i'/>의 screw axis</>}/>
                <Term math='[\mathrm{Ad}_T]'
                      en={<>adjoint map of <InlineMath math='T'/>, with <InlineMath math='[\,[\mathrm{Ad}_T]\mathcal{S}\,] = T[\mathcal{S}]T^{-1}'/></>}
                      ko={<><InlineMath math='T'/>의 adjoint map. <InlineMath math='[\,[\mathrm{Ad}_T]\mathcal{S}\,] = T[\mathcal{S}]T^{-1}'/></>}/>
                <Term math='\theta_i'
                      en={<>value of joint <InlineMath math='i'/></>}
                      ko={<>관절 <InlineMath math='i'/>의 값</>}/>
            </Terms>
            <Proof title={<T en={<>columns of the space Jacobian</>} ko={<>space Jacobian의 열</>}/>}>
                <T
                    en={<p>
                        Two facts are used. From the series,{" "}
                        <InlineMath math='\frac{d}{dt}e^{[\mathcal{S}]\theta} = [\mathcal{S}]\,e^{[\mathcal{S}]\theta}\,\dot\theta'/>{" "}
                        for constant <InlineMath math='\mathcal{S}'/>, and <InlineMath math='[\mathcal{S}]'/> commutes with
                        its own exponential. Write <InlineMath math='E_i = e^{[\mathcal{S}_i]\theta_i}'/> and{" "}
                        <InlineMath math='P_{i-1} = E_1\cdots E_{i-1}'/>, with <InlineMath math='P_0 = I'/>. In the
                        derivative of <InlineMath math='T = E_1\cdots E_nM'/>, the term in which factor{" "}
                        <InlineMath math='i'/> is differentiated is
                    </p>}
                    ko={<p>
                        두 가지 사실을 쓴다. 상수 <InlineMath math='\mathcal{S}'/>에 대해 급수를 미분하면{" "}
                        <InlineMath math='\frac{d}{dt}e^{[\mathcal{S}]\theta} = [\mathcal{S}]\,e^{[\mathcal{S}]\theta}\,\dot\theta'/>이고,{" "}
                        <InlineMath math='[\mathcal{S}]'/>는 자신의 exponential과 교환된다.{" "}
                        <InlineMath math='E_i = e^{[\mathcal{S}_i]\theta_i}'/>,{" "}
                        <InlineMath math='P_{i-1} = E_1\cdots E_{i-1}'/>로 쓰고 <InlineMath math='P_0 = I'/>라 한다.{" "}
                        <InlineMath math='T = E_1\cdots E_nM'/>의 미분에서 <InlineMath math='i'/>번째 인자를 미분한 항은
                        다음과 같다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='P_{i-1}\,[\mathcal{S}_i]\,E_iE_{i+1}\cdots E_nM\;\dot\theta_i = P_{i-1}[\mathcal{S}_i]P_{i-1}^{-1}\,\underbrace{P_{i-1}E_i\cdots E_nM}_{T}\;\dot\theta_i'/>
                </div>
                <Terms>
                    <Term math='E_i'
                          en={<>new term: exponential factor of joint <InlineMath math='i'/></>}
                          ko={<>새로 추가된 항. 관절 <InlineMath math='i'/>의 exponential 인자</>}/>
                    <Term math='P_{i-1}'
                          en={<>new term: product of the factors before joint <InlineMath math='i'/></>}
                          ko={<>새로 추가된 항. 관절 <InlineMath math='i'/> 앞에 있는 인자들의 곱</>}/>
                </Terms>
                <T
                    en={<p>
                        The inserted <InlineMath math='P_{i-1}^{-1}P_{i-1}'/> is the identity. Multiplying by{" "}
                        <InlineMath math='T^{-1}'/> on the right leaves{" "}
                        <InlineMath math='P_{i-1}[\mathcal{S}_i]P_{i-1}^{-1}\dot\theta_i'/>, which is the matrix form of{" "}
                        <InlineMath math='[\mathrm{Ad}_{P_{i-1}}]\mathcal{S}_i\,\dot\theta_i'/>. Summing over{" "}
                        <InlineMath math='i'/> gives <InlineMath math='\mathcal{V}_s = \sum_i J_{si}\dot\theta_i'/>.
                    </p>}
                    ko={<p>
                        사이에 넣은 <InlineMath math='P_{i-1}^{-1}P_{i-1}'/>은 단위행렬이다. 오른쪽에{" "}
                        <InlineMath math='T^{-1}'/>을 곱하면{" "}
                        <InlineMath math='P_{i-1}[\mathcal{S}_i]P_{i-1}^{-1}\dot\theta_i'/>가 남고, 이것은{" "}
                        <InlineMath math='[\mathrm{Ad}_{P_{i-1}}]\mathcal{S}_i\,\dot\theta_i'/>의 행렬 표현이다. 모든{" "}
                        <InlineMath math='i'/>에 대해 더하면{" "}
                        <InlineMath math='\mathcal{V}_s = \sum_i J_{si}\dot\theta_i'/>가 된다.
                    </p>}
                />
            </Proof>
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
            <Terms>
                <Term math='s_1, c_1'
                      en={<><InlineMath math='\sin\theta_1'/> and <InlineMath math='\cos\theta_1'/></>}
                      ko={<><InlineMath math='\sin\theta_1'/>과 <InlineMath math='\cos\theta_1'/></>}/>
                <Term math='s_{12}, c_{12}'
                      en={<><InlineMath math='\sin(\theta_1 + \theta_2)'/> and <InlineMath math='\cos(\theta_1 + \theta_2)'/></>}
                      ko={<><InlineMath math='\sin(\theta_1 + \theta_2)'/>와 <InlineMath math='\cos(\theta_1 + \theta_2)'/></>}/>
                <Term math='L_1, L_2'
                      en={<>link lengths</>}
                      ko={<>링크 길이</>}/>
            </Terms>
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
            <Terms>
                <Term math='J_{bi}'
                      en={<>new term: column <InlineMath math='i'/> of the body Jacobian <InlineMath math='J_b'/></>}
                      ko={<>새로 추가된 항. body Jacobian <InlineMath math='J_b'/>의 <InlineMath math='i'/>번째 열</>}/>
                <Term math='\mathcal{B}_i'
                      en={<>screw axis of joint <InlineMath math='i'/> at the home position, in the end-effector frame</>}
                      ko={<>home position에서 end-effector frame으로 표현한 관절 <InlineMath math='i'/>의 screw axis</>}/>
            </Terms>
            <Proof title={<T en={<>columns of the body Jacobian</>} ko={<>body Jacobian의 열</>}/>}>
                <T
                    en={<p>
                        Now <InlineMath math='T = MF_1\cdots F_n'/> with{" "}
                        <InlineMath math='F_i = e^{[\mathcal{B}_i]\theta_i}'/>. Let{" "}
                        <InlineMath math='Q_i = F_{i+1}\cdots F_n'/>, with <InlineMath math='Q_n = I'/>. The term with
                        factor <InlineMath math='i'/> differentiated is{" "}
                        <InlineMath math='MF_1\cdots F_i[\mathcal{B}_i]Q_i\,\dot\theta_i = T\,Q_i^{-1}[\mathcal{B}_i]Q_i\,\dot\theta_i'/>.
                        Multiplying by <InlineMath math='T^{-1}'/> on the left leaves{" "}
                        <InlineMath math='Q_i^{-1}[\mathcal{B}_i]Q_i'/>, the matrix form of{" "}
                        <InlineMath math='[\mathrm{Ad}_{Q_i^{-1}}]\mathcal{B}_i'/>, and{" "}
                        <InlineMath math='Q_i^{-1} = e^{-[\mathcal{B}_n]\theta_n}\cdots e^{-[\mathcal{B}_{i+1}]\theta_{i+1}}'/>.
                    </p>}
                    ko={<p>
                        이번에는 <InlineMath math='T = MF_1\cdots F_n'/>,{" "}
                        <InlineMath math='F_i = e^{[\mathcal{B}_i]\theta_i}'/>이다.{" "}
                        <InlineMath math='Q_i = F_{i+1}\cdots F_n'/>, <InlineMath math='Q_n = I'/>라 한다.{" "}
                        <InlineMath math='i'/>번째 인자를 미분한 항은{" "}
                        <InlineMath math='MF_1\cdots F_i[\mathcal{B}_i]Q_i\,\dot\theta_i = T\,Q_i^{-1}[\mathcal{B}_i]Q_i\,\dot\theta_i'/>다.
                        왼쪽에 <InlineMath math='T^{-1}'/>을 곱하면 <InlineMath math='Q_i^{-1}[\mathcal{B}_i]Q_i'/>가
                        남는다. 이것은 <InlineMath math='[\mathrm{Ad}_{Q_i^{-1}}]\mathcal{B}_i'/>의 행렬 표현이고,{" "}
                        <InlineMath math='Q_i^{-1} = e^{-[\mathcal{B}_n]\theta_n}\cdots e^{-[\mathcal{B}_{i+1}]\theta_{i+1}}'/>이다.
                    </p>}
                />
            </Proof>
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
            <Terms>
                <Term math='T_{sb}, T_{bs}'
                      en={<>pose of the end-effector frame in the space frame, and its inverse</>}
                      ko={<>space frame에서 본 end-effector frame의 자세와 그 역</>}/>
                <Term math='J_s, J_b'
                      en={<>space and body Jacobian, both <InlineMath math='6\times n'/></>}
                      ko={<>space Jacobian과 body Jacobian. 모두 <InlineMath math='6\times n'/> 행렬</>}/>
            </Terms>
            <Proof>
                <T
                    en={<p>
                        For every <InlineMath math='\dot\theta'/>,{" "}
                        <InlineMath math='J_b\dot\theta = \mathcal{V}_b = [\mathrm{Ad}_{T_{bs}}]\mathcal{V}_s = [\mathrm{Ad}_{T_{bs}}]J_s\dot\theta'/>,
                        where the middle step is the change of frame of a twist from Chapter 3. Two matrices that agree on
                        every vector are equal. The second relation follows from{" "}
                        <InlineMath math='[\mathrm{Ad}_{T_{bs}}]^{-1} = [\mathrm{Ad}_{T_{sb}}]'/>. The determinant of{" "}
                        <InlineMath math='[\mathrm{Ad}_T]'/> is <InlineMath math='\det R\cdot\det R = 1'/>, because the
                        matrix is block triangular, so it is invertible.
                    </p>}
                    ko={<p>
                        모든 <InlineMath math='\dot\theta'/>에 대해{" "}
                        <InlineMath math='J_b\dot\theta = \mathcal{V}_b = [\mathrm{Ad}_{T_{bs}}]\mathcal{V}_s = [\mathrm{Ad}_{T_{bs}}]J_s\dot\theta'/>다.
                        가운데 등식은 3장에서 본 twist의 frame 변환이다. 모든 벡터에 대해 같은 값을 주는 두 행렬은 같다.
                        둘째 관계식은 <InlineMath math='[\mathrm{Ad}_{T_{bs}}]^{-1} = [\mathrm{Ad}_{T_{sb}}]'/>에서 나온다.{" "}
                        <InlineMath math='[\mathrm{Ad}_T]'/>는 블록 삼각 행렬이므로 행렬식이{" "}
                        <InlineMath math='\det R\cdot\det R = 1'/>이고, 따라서 invertible이다.
                    </p>}
                />
            </Proof>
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
            <Example title={<T en={<>both Jacobians of the planar 3R arm</>} ko={<>평면 3R 팔의 두 Jacobian</>}/>}>
                <T
                    en={<p>
                        Continue the example of Chapter 4: <InlineMath math='L = (2.5, 2, 1.5)'/>,{" "}
                        <InlineMath math='\theta = (30^\circ, 60^\circ, -90^\circ)'/>. The joints are at{" "}
                        <InlineMath math='q_1 = (0, 0)'/>, <InlineMath math='q_2 = (2.165, 1.25)'/>,{" "}
                        <InlineMath math='q_3 = (2.165, 3.25)'/>, and the tip is at <InlineMath math='p = (3.665, 3.25)'/>{" "}
                        with heading <InlineMath math='0^\circ'/>. Only the rows <InlineMath math='\omega_z'/>,{" "}
                        <InlineMath math='v_x'/>, <InlineMath math='v_y'/> are nonzero. For the space Jacobian{" "}
                        <InlineMath math='v_i = -\omega_i\times q_i = (q_{iy}, -q_{ix})'/>. For the body Jacobian the frame
                        is at <InlineMath math='p'/> with the same orientation as <InlineMath math='\{s\}'/>, so{" "}
                        <InlineMath math='q_i'/> is replaced by <InlineMath math='q_i - p'/>:
                    </p>}
                    ko={<p>
                        4장의 예제 <InlineMath math='L = (2.5, 2, 1.5)'/>,{" "}
                        <InlineMath math='\theta = (30^\circ, 60^\circ, -90^\circ)'/>를 이어서 쓴다. 관절은{" "}
                        <InlineMath math='q_1 = (0, 0)'/>, <InlineMath math='q_2 = (2.165, 1.25)'/>,{" "}
                        <InlineMath math='q_3 = (2.165, 3.25)'/>에 있고, tip은 <InlineMath math='p = (3.665, 3.25)'/>에
                        있으며 방향은 <InlineMath math='0^\circ'/>다. 0이 아닌 행은 <InlineMath math='\omega_z'/>,{" "}
                        <InlineMath math='v_x'/>, <InlineMath math='v_y'/>뿐이다. space Jacobian에서는{" "}
                        <InlineMath math='v_i = -\omega_i\times q_i = (q_{iy}, -q_{ix})'/>다. body Jacobian에서는 frame이{" "}
                        <InlineMath math='p'/>에 있고 방향이 <InlineMath math='\{s\}'/>와 같으므로 <InlineMath math='q_i'/>{" "}
                        대신 <InlineMath math='q_i - p'/>를 쓴다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='J_s = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 1.25 & 3.25 \\ 0 & -2.165 & -2.165 \end{bmatrix}, \qquad J_b = \begin{bmatrix} 1 & 1 & 1 \\ -3.25 & -2 & 0 \\ 3.665 & 1.5 & 1.5 \end{bmatrix} \qquad \text{rows } (\omega_z, v_x, v_y)'/>
                </div>
                <Terms>
                    <Term math='\omega_z'
                          en={<>angular velocity about the axis normal to the plane</>}
                          ko={<>평면에 수직인 축 둘레의 각속도</>}/>
                    <Term math='v_x, v_y'
                          en={<>linear part of the twist, in <InlineMath math='\{s\}'/> for <InlineMath math='J_s'/> and in <InlineMath math='\{b\}'/> for <InlineMath math='J_b'/></>}
                          ko={<>twist의 선속도 부분. <InlineMath math='J_s'/>에서는 <InlineMath math='\{s\}'/>, <InlineMath math='J_b'/>에서는 <InlineMath math='\{b\}'/>로 표현한다</>}/>
                </Terms>
                <T
                    en={<p>
                        With <InlineMath math='\dot\theta = (1, -1, 0.5)'/> rad/s the twists are{" "}
                        <InlineMath math='\mathcal{V}_s = (0.5;\ 0.375, 1.083)'/> and{" "}
                        <InlineMath math='\mathcal{V}_b = (0.5;\ -1.25, 2.915)'/>. The linear parts differ because they
                        belong to different points of the body. <InlineMath math='v_b'/> is the velocity of the tip.{" "}
                        <InlineMath math='v_s'/> is the velocity of the body point that coincides with the origin of{" "}
                        <InlineMath math='\{s\}'/>, and{" "}
                        <InlineMath math='v_s + \omega\times p = (0.375 - 0.5\cdot 3.25,\ 1.083 + 0.5\cdot 3.665) = (-1.25, 2.915)'/>{" "}
                        recovers <InlineMath math='v_b'/>.
                    </p>}
                    ko={<p>
                        <InlineMath math='\dot\theta = (1, -1, 0.5)'/> rad/s이면 twist는{" "}
                        <InlineMath math='\mathcal{V}_s = (0.5;\ 0.375, 1.083)'/>,{" "}
                        <InlineMath math='\mathcal{V}_b = (0.5;\ -1.25, 2.915)'/>다. 선속도 부분이 다른 것은 서로 다른 점의
                        속도이기 때문이다. <InlineMath math='v_b'/>는 tip의 속도다. <InlineMath math='v_s'/>는{" "}
                        <InlineMath math='\{s\}'/>의 원점과 겹쳐 있는 물체 점의 속도이고,{" "}
                        <InlineMath math='v_s + \omega\times p = (0.375 - 0.5\cdot 3.25,\ 1.083 + 0.5\cdot 3.665) = (-1.25, 2.915)'/>로{" "}
                        <InlineMath math='v_b'/>와 맞는다.
                    </p>}
                />
                <T
                    en={<p>
                        The lower two rows of <InlineMath math='J_b'/> are the ordinary Jacobian{" "}
                        <InlineMath math='\partial(x, y)/\partial\theta'/> here only because the heading is{" "}
                        <InlineMath math='0^\circ'/>. In general <InlineMath math='\dot p = R_{sb}v_b'/>, and the rows have
                        to be rotated by <InlineMath math='R_{sb}'/> first.
                    </p>}
                    ko={<p>
                        여기서 <InlineMath math='J_b'/>의 아래 두 행이 좌표로 미분한 Jacobian{" "}
                        <InlineMath math='\partial(x, y)/\partial\theta'/>와 같은 것은 방향이{" "}
                        <InlineMath math='0^\circ'/>이기 때문이다. 일반적으로는{" "}
                        <InlineMath math='\dot p = R_{sb}v_b'/>이므로 먼저 <InlineMath math='R_{sb}'/>로 회전시켜야 한다.
                    </p>}
                />
            </Example>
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
            <Terms>
                <Term math='J_a'
                      en={<>new term: analytic Jacobian, mapping <InlineMath math='\dot\theta'/> to the rates of the chosen coordinates</>}
                      ko={<>새로 추가된 항. analytic Jacobian. <InlineMath math='\dot\theta'/>를 선택한 좌표의 변화율로 보낸다</>}/>
                <Term math='r'
                      en={<>exponential coordinates <InlineMath math='\hat\omega\theta'/> of the orientation <InlineMath math='R_{sb}'/></>}
                      ko={<>방향 <InlineMath math='R_{sb}'/>의 exponential coordinates <InlineMath math='\hat\omega\theta'/></>}/>
                <Term math='A(r)'
                      en={<>new term: matrix relating <InlineMath math='\dot r'/> to the body angular velocity</>}
                      ko={<>새로 추가된 항. <InlineMath math='\dot r'/>을 body 각속도로 바꾸는 행렬</>}/>
                <Term math='\omega_b'
                      en={<>angular velocity in the body frame, the upper half of <InlineMath math='\mathcal{V}_b'/></>}
                      ko={<>body frame에서 본 각속도. <InlineMath math='\mathcal{V}_b'/>의 위쪽 절반</>}/>
            </Terms>
            <Theorem title={<T en={<>the matrix A(r)</>} ko={<>행렬 A(r)</>}/>}>
                <div className="overflow-x-auto">
                    <BlockMath math='A(r) = I - \frac{1 - \cos\|r\|}{\|r\|^2}[r] + \frac{\|r\| - \sin\|r\|}{\|r\|^3}[r]^2, \qquad \det A(r) = \frac{2(1 - \cos\|r\|)}{\|r\|^2}'/>
                </div>
                <Terms>
                    <Term math='[r]'
                          en={<>skew-symmetric matrix of <InlineMath math='r'/></>}
                          ko={<><InlineMath math='r'/>의 skew-symmetric 행렬</>}/>
                    <Term math='\|r\|'
                          en={<>rotation angle</>}
                          ko={<>회전각</>}/>
                </Terms>
            </Theorem>
            <Proof>
                <T
                    en={<p>
                        Scale the rotation by <InlineMath math='\sigma \in [0, 1]'/>:{" "}
                        <InlineMath math='R(\sigma) = e^{[r]\sigma}'/>, so{" "}
                        <InlineMath math='\partial R/\partial\sigma = R[r]'/>. Let{" "}
                        <InlineMath math='[w(\sigma)] = R^{\mathsf T}\dot R'/> be the body angular velocity caused by the
                        time variation of <InlineMath math='r'/>. Differentiating with respect to{" "}
                        <InlineMath math='\sigma'/> and using{" "}
                        <InlineMath math='\partial\dot R/\partial\sigma = \dot R[r] + R[\dot r]'/>,
                    </p>}
                    ko={<p>
                        회전을 <InlineMath math='\sigma \in [0, 1]'/>로 나누어{" "}
                        <InlineMath math='R(\sigma) = e^{[r]\sigma}'/>라 하면{" "}
                        <InlineMath math='\partial R/\partial\sigma = R[r]'/>이다. <InlineMath math='r'/>이 시간에 따라
                        변해서 생기는 body 각속도를 <InlineMath math='[w(\sigma)] = R^{\mathsf T}\dot R'/>로 둔다.{" "}
                        <InlineMath math='\sigma'/>로 미분하고{" "}
                        <InlineMath math='\partial\dot R/\partial\sigma = \dot R[r] + R[\dot r]'/>을 쓰면
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='\begin{gathered} \frac{\partial[w]}{\partial\sigma} = [w][r] - [r][w] + [\dot r] = [\dot r - r\times w], \qquad w(0) = 0 \\[8pt] \Longrightarrow\quad w(1) = \int_0^1 e^{-[r]\sigma}\,d\sigma\;\dot r \end{gathered}'/>
                </div>
                <Terms>
                    <Term math='\sigma'
                          en={<>new term: fraction of the rotation, between 0 and 1</>}
                          ko={<>새로 추가된 항. 회전을 나눈 비율. 0과 1 사이의 값</>}/>
                    <Term math='w(\sigma)'
                          en={<>new term: body angular velocity of <InlineMath math='R(\sigma)'/>, equal to <InlineMath math='\omega_b'/> at <InlineMath math='\sigma = 1'/></>}
                          ko={<>새로 추가된 항. <InlineMath math='R(\sigma)'/>의 body 각속도. <InlineMath math='\sigma = 1'/>이면 <InlineMath math='\omega_b'/>다</>}/>
                </Terms>
                <T
                    en={<p>
                        The last step solves a linear equation with constant coefficient matrix <InlineMath math='-[r]'/>.
                        Inserting Rodrigues' formula,{" "}
                        <InlineMath math='e^{-[r]\sigma} = I - \frac{\sin(\|r\|\sigma)}{\|r\|}[r] + \frac{1-\cos(\|r\|\sigma)}{\|r\|^2}[r]^2'/>,
                        and integrating term by term gives <InlineMath math='A(r)'/>. The eigenvalues of{" "}
                        <InlineMath math='[r]'/> are <InlineMath math='0'/> and <InlineMath math='\pm i\|r\|'/>, so those of{" "}
                        <InlineMath math='A'/> are <InlineMath math='1'/> and{" "}
                        <InlineMath math='(1 - e^{\mp i\|r\|})/(\pm i\|r\|)'/>, and their product is the stated determinant.
                    </p>}
                    ko={<p>
                        마지막 단계는 계수 행렬이 상수 <InlineMath math='-[r]'/>인 선형 미분방정식을 푼 것이다. Rodrigues'
                        formula{" "}
                        <InlineMath math='e^{-[r]\sigma} = I - \frac{\sin(\|r\|\sigma)}{\|r\|}[r] + \frac{1-\cos(\|r\|\sigma)}{\|r\|^2}[r]^2'/>을
                        대입해 항별로 적분하면 <InlineMath math='A(r)'/>이 나온다. <InlineMath math='[r]'/>의 eigenvalue는{" "}
                        <InlineMath math='0'/>, <InlineMath math='\pm i\|r\|'/>이므로 <InlineMath math='A'/>의 eigenvalue는{" "}
                        <InlineMath math='1'/>과 <InlineMath math='(1 - e^{\mp i\|r\|})/(\pm i\|r\|)'/>이고, 이들의 곱이
                        위의 행렬식이다.
                    </p>}
                />
            </Proof>
            <T
                en={<p>
                    <InlineMath math='A(r)'/> is singular at <InlineMath math='\|r\| = 2\pi'/>. The coordinates{" "}
                    <InlineMath math='r'/> fail there although the arm itself has no difficulty. A singularity of{" "}
                    <InlineMath math='J_a'/> that is not one of <InlineMath math='J_b'/> is a singularity of the
                    representation in the sense of Chapter 2. For this reason the geometric Jacobians{" "}
                    <InlineMath math='J_s'/> and <InlineMath math='J_b'/> are preferred in computation.
                </p>}
                ko={<p>
                    <InlineMath math='A(r)'/>은 <InlineMath math='\|r\| = 2\pi'/>에서 singular다. 팔에는 아무 문제가
                    없는데 좌표 <InlineMath math='r'/>이 역할을 하지 못하는 것이다. <InlineMath math='J_b'/>에는 없고{" "}
                    <InlineMath math='J_a'/>에만 있는 singularity는 2장에서 말한 singularity of the representation이다.
                    그래서 계산에는 주로 geometric Jacobian인 <InlineMath math='J_s'/>와 <InlineMath math='J_b'/>를
                    쓴다.
                </p>}
            />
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
            <T
                en={<p>
                    The rank–nullity theorem summarizes the cases. With{" "}
                    <InlineMath math='\rho = \operatorname{rank}J(\theta)'/>, the twists the arm can produce form a{" "}
                    <InlineMath math='\rho'/>-dimensional subspace, the range of <InlineMath math='J'/>, and the joint
                    velocities that leave the end-effector at rest form the null space, of dimension{" "}
                    <InlineMath math='n - \rho'/>.
                </p>}
                ko={<p>
                    이 경우들은 rank–nullity theorem으로 정리된다.{" "}
                    <InlineMath math='\rho = \operatorname{rank}J(\theta)'/>라 하면 팔이 낼 수 있는 twist는{" "}
                    <InlineMath math='J'/>의 range인 <InlineMath math='\rho'/>차원 부분공간을 이루고, end-effector를
                    움직이지 않는 관절 속도는 <InlineMath math='n - \rho'/>차원의 null space를 이룬다.
                </p>}
            />
            <Example title={<T en={<>an internal motion</>} ko={<>internal motion</>}/>}>
                <T
                    en={<p>
                        Ask the 3R arm of the previous example to hold only the position of its tip. The{" "}
                        <InlineMath math='2\times 3'/> Jacobian consists of the rows <InlineMath math='v_x'/> and{" "}
                        <InlineMath math='v_y'/> of <InlineMath math='J_b'/>, and a null vector{" "}
                        <InlineMath math='n = (1, n_2, n_3)'/> satisfies
                    </p>}
                    ko={<p>
                        앞 예제의 3R 팔이 tip의 위치만 유지하면 된다고 한다. <InlineMath math='2\times 3'/> Jacobian은{" "}
                        <InlineMath math='J_b'/>의 <InlineMath math='v_x'/>, <InlineMath math='v_y'/> 행이고, null vector{" "}
                        <InlineMath math='n = (1, n_2, n_3)'/>은 다음을 만족한다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='\begin{aligned} -3.25 - 2n_2 &= 0 \\ 3.665 + 1.5n_2 + 1.5n_3 &= 0 \end{aligned} \qquad\Longrightarrow\qquad n = (1,\ -1.625,\ -0.818)'/>
                </div>
                <Terms>
                    <Term math='n'
                          en={<>new term: joint velocity with <InlineMath math='Jn = 0'/>, scaled so that its first entry is 1</>}
                          ko={<>새로 추가된 항. <InlineMath math='Jn = 0'/>인 관절 속도. 첫째 성분이 1이 되게 맞춘다</>}/>
                </Terms>
                <T
                    en={<p>
                        Moving the joints in this ratio leaves the tip at rest while the hand turns at{" "}
                        <InlineMath math='1 - 1.625 - 0.818 = -1.443'/> rad/s. The ratio holds only at this instant. As the
                        arm moves, <InlineMath math='J'/> changes and <InlineMath math='n'/> has to be recomputed.
                    </p>}
                    ko={<p>
                        관절을 이 비율로 움직이면 tip은 멈춰 있고 손은 <InlineMath math='1 - 1.625 - 0.818 = -1.443'/>{" "}
                        rad/s로 돈다. 이 비율은 이 순간에만 맞는다. 팔이 움직이면 <InlineMath math='J'/>가 변하므로{" "}
                        <InlineMath math='n'/>을 다시 계산해야 한다.
                    </p>}
                />
            </Example>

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
            <Terms>
                <Term math='\tau'
                      en={<>new term: joint torques (forces for prismatic joints)</>}
                      ko={<>새로 추가된 항. 관절 토크. prismatic 관절이면 힘</>}/>
                <Term math='\mathcal{F}'
                      en={<>new term: wrench <InlineMath math='(m, f)'/> that the end-effector applies to the environment</>}
                      ko={<>새로 추가된 항. end-effector가 환경에 가하는 wrench <InlineMath math='(m, f)'/></>}/>
                <Term math='J(\theta)'
                      en={<><InlineMath math='J_s'/> or <InlineMath math='J_b'/>, in the same frame as <InlineMath math='\mathcal{F}'/></>}
                      ko={<><InlineMath math='\mathcal{F}'/>와 같은 frame에서 표현한 <InlineMath math='J_s'/> 또는 <InlineMath math='J_b'/></>}/>
            </Terms>
            <T
                en={<p>
                    The assumptions deserve to be listed. The arm is at rest or moves so slowly that no power goes into
                    kinetic energy. Friction in the joints is neglected. The weight of the links is not included, so{" "}
                    <InlineMath math='\tau'/> is only the part of the torque that balances{" "}
                    <InlineMath math='\mathcal{F}'/>. With gravity, the actuators must supply{" "}
                    <InlineMath math='\tau = g(\theta) + J^{\mathsf T}(\theta)\mathcal{F}'/>, where{" "}
                    <InlineMath math='g(\theta)'/> is the gravity vector of Chapter 8. The argument uses <em>every</em>{" "}
                    <InlineMath math='\dot\theta'/>. Since{" "}
                    <InlineMath math='(\tau - J^{\mathsf T}\mathcal{F})^{\mathsf T}\dot\theta = 0'/> holds for all of
                    them, choosing <InlineMath math='\dot\theta = \tau - J^{\mathsf T}\mathcal{F}'/> shows that this
                    vector has zero length.
                </p>}
                ko={<p>
                    이 식에는 몇 가지 가정이 있다. 팔은 멈춰 있거나, 운동 에너지로 들어가는 power를 무시할 만큼 느리게
                    움직인다. 관절 마찰은 무시한다. 링크의 무게도 넣지 않았으므로 <InlineMath math='\tau'/>는 전체 토크
                    중 <InlineMath math='\mathcal{F}'/>와 평형을 이루는 부분이다. 중력까지 고려하면 actuator는{" "}
                    <InlineMath math='\tau = g(\theta) + J^{\mathsf T}(\theta)\mathcal{F}'/>를 내야 하고,{" "}
                    <InlineMath math='g(\theta)'/>는 8장의 중력 벡터다. 유도에는 <em>모든</em>{" "}
                    <InlineMath math='\dot\theta'/>에 대해 성립한다는 조건을 썼다.{" "}
                    <InlineMath math='(\tau - J^{\mathsf T}\mathcal{F})^{\mathsf T}\dot\theta = 0'/>이 항상 성립하므로{" "}
                    <InlineMath math='\dot\theta = \tau - J^{\mathsf T}\mathcal{F}'/>를 넣으면 이 벡터의 크기가 0이다.
                </p>}
            />
            <Example title={<T en={<>torques of a 2R arm</>} ko={<>2R 팔의 토크</>}/>}>
                <T
                    en={<p>
                        Take <InlineMath math='L = (2.5, 2)'/> and <InlineMath math='\theta = (30^\circ, 60^\circ)'/>. The
                        elbow is at <InlineMath math='(2.165, 1.25)'/> and the tip directly above it at{" "}
                        <InlineMath math='(2.165, 3.25)'/>. Force only is of interest, so the <InlineMath math='2\times 2'/>{" "}
                        Jacobian of the tip position is used:
                    </p>}
                    ko={<p>
                        <InlineMath math='L = (2.5, 2)'/>, <InlineMath math='\theta = (30^\circ, 60^\circ)'/>라 한다.
                        팔꿈치는 <InlineMath math='(2.165, 1.25)'/>에, tip은 그 바로 위 <InlineMath math='(2.165, 3.25)'/>에
                        있다. 힘만 고려하므로 tip 위치의 <InlineMath math='2\times 2'/> Jacobian을 쓴다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='\begin{gathered} J = \begin{bmatrix} -3.25 & -2 \\ 2.165 & 0 \end{bmatrix} \\[8pt] f = \begin{bmatrix} 0 \\ -10 \end{bmatrix} \Rightarrow \tau = J^{\mathsf T}f = \begin{bmatrix} -21.65 \\ 0 \end{bmatrix}, \qquad f = \begin{bmatrix} 10 \\ 0 \end{bmatrix} \Rightarrow \tau = \begin{bmatrix} -32.5 \\ -20 \end{bmatrix} \end{gathered}'/>
                </div>
                <Terms>
                    <Term math='f'
                          en={<>force applied by the tip to the environment, in newtons</>}
                          ko={<>tip이 환경에 가하는 힘. 단위 N</>}/>
                    <Term math='\tau'
                          en={<>joint torques in N·m, with lengths in metres</>}
                          ko={<>관절 토크. 길이를 m로 재면 단위는 N·m</>}/>
                </Terms>
                <T
                    en={<p>
                        Each entry is a force times a moment arm. Pushing down with 10 N needs no torque at joint 2, because
                        the line of action passes through the elbow, and <InlineMath math='10 \cdot 2.165'/> N·m at joint 1.
                        Pushing sideways has moment arms 3.25 and 2 about the two joints.
                    </p>}
                    ko={<p>
                        각 성분은 힘에 모멘트 팔을 곱한 값이다. 10 N으로 아래로 밀 때는 힘의 작용선이 팔꿈치를 지나므로 관절
                        2에 토크가 필요 없고, 관절 1에는 <InlineMath math='10 \cdot 2.165'/> N·m가 필요하다. 옆으로 밀 때의
                        모멘트 팔은 두 관절에 대해 각각 3.25와 2다.
                    </p>}
                />
            </Example>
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
                    The conditions are geometric because the rank does not depend on the frame. Each can be proved by
                    choosing the frame that makes the columns simple.
                </p>}
                ko={<p>
                    rank는 frame에 의존하지 않으므로 이 조건들은 기하적으로 쓸 수 있다. 열이 간단해지는 frame을 고르면
                    각각을 증명할 수 있다.
                </p>}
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
            <Terms>
                <Term math='\omega_{si}, q_i'
                      en={<>direction of joint axis <InlineMath math='i'/> and a point on it, at the current configuration</>}
                      ko={<>현재 configuration에서 관절 축 <InlineMath math='i'/>의 방향과 축 위의 한 점</>}/>
            </Terms>
            <Proof title={<T en={<>the other three conditions</>} ko={<>나머지 세 조건</>}/>}>
                <T
                    en={<ul className="list-disc pl-6 space-y-1">
                        <li>
                            <strong>Three axes parallel and coplanar.</strong> Put the origin on the first axis,{" "}
                            <InlineMath math='\hat{\mathrm{z}}'/> along the axes and <InlineMath math='\hat{\mathrm{x}}'/>{" "}
                            in their common plane. The axes pass through <InlineMath math='x = 0, a, b'/>, and the columns
                            are <InlineMath math='(0,0,1,0,0,0)'/>, <InlineMath math='(0,0,1,0,-a,0)'/>,{" "}
                            <InlineMath math='(0,0,1,0,-b,0)'/>. Then <InlineMath math='b(J_2 - J_1) - a(J_3 - J_1) = 0'/>{" "}
                            is a nontrivial combination.
                        </li>
                        <li>
                            <strong>Four axes through one point.</strong> Put the origin at that point. Every{" "}
                            <InlineMath math='v_i = -\omega_i\times 0 = 0'/>, so the four columns lie in the
                            three-dimensional subspace <InlineMath math='(\omega, 0)'/> and are dependent.
                        </li>
                        <li>
                            <strong>Six axes meeting one line.</strong> Let the line be{" "}
                            <InlineMath math='\hat{\mathrm{z}}'/> and take <InlineMath math='q_i = (0, 0, z_i)'/> at the
                            intersections. Then <InlineMath math='v_i = -\omega_i\times q_i'/> is orthogonal to{" "}
                            <InlineMath math='q_i'/>, so its <InlineMath math='z'/> component is zero for every{" "}
                            <InlineMath math='i'/>. The sixth row of <InlineMath math='J_s'/> vanishes and the rank is at
                            most 5. By statics, a pure force along the line needs no joint torque.
                        </li>
                    </ul>}
                    ko={<ul className="list-disc pl-6 space-y-1">
                        <li>
                            <strong>세 축이 parallel하고 coplanar인 경우.</strong> 원점을 첫째 축 위에 두고,{" "}
                            <InlineMath math='\hat{\mathrm{z}}'/>를 축 방향, <InlineMath math='\hat{\mathrm{x}}'/>를 세 축이
                            놓인 평면 안으로 잡는다. 축은 <InlineMath math='x = 0, a, b'/>를 지나고, 열은{" "}
                            <InlineMath math='(0,0,1,0,0,0)'/>, <InlineMath math='(0,0,1,0,-a,0)'/>,{" "}
                            <InlineMath math='(0,0,1,0,-b,0)'/>이다. <InlineMath math='b(J_2 - J_1) - a(J_3 - J_1) = 0'/>은
                            계수가 모두 0이지는 않은 결합이다.
                        </li>
                        <li>
                            <strong>네 축이 한 점을 지나는 경우.</strong> 원점을 그 점에 둔다. 모든{" "}
                            <InlineMath math='v_i = -\omega_i\times 0 = 0'/>이므로 네 열은 3차원 부분공간{" "}
                            <InlineMath math='(\omega, 0)'/> 안에 있고, 따라서 linearly dependent다.
                        </li>
                        <li>
                            <strong>여섯 축이 한 직선과 만나는 경우.</strong> 그 직선을{" "}
                            <InlineMath math='\hat{\mathrm{z}}'/>로 두고 교점을 <InlineMath math='q_i = (0, 0, z_i)'/>로
                            잡는다. <InlineMath math='v_i = -\omega_i\times q_i'/>는 <InlineMath math='q_i'/>와 직교하므로
                            모든 <InlineMath math='i'/>에서 <InlineMath math='z'/> 성분이 0이다. <InlineMath math='J_s'/>의
                            여섯째 행이 0이 되어 rank는 5 이하다. statics로 보면 이 직선 방향의 순수한 힘은 관절 토크 없이
                            버틴다.
                        </li>
                    </ul>}
                />
            </Proof>
            <Example title={<T en={<>rank computation by hand: a spherical wrist</>} ko={<>손으로 하는 rank 계산: spherical wrist</>}/>}>
                <T
                    en={<p>
                        Three revolute axes intersect at the wrist center, with the origin placed there. At zero angles they
                        point along <InlineMath math='\hat{\mathrm{z}}'/>, <InlineMath math='\hat{\mathrm{y}}'/>,{" "}
                        <InlineMath math='\hat{\mathrm{z}}'/>. The linear parts vanish, and the angular parts are the axes
                        after the preceding joints have moved them, <InlineMath math='\omega_4 = \hat{\mathrm{z}}'/>,{" "}
                        <InlineMath math='\omega_5 = \operatorname{Rot}(\hat{\mathrm{z}}, \theta_4)\hat{\mathrm{y}}'/>,{" "}
                        <InlineMath math='\omega_6 = \operatorname{Rot}(\hat{\mathrm{z}}, \theta_4)\operatorname{Rot}(\hat{\mathrm{y}}, \theta_5)\hat{\mathrm{z}}'/>:
                    </p>}
                    ko={<p>
                        revolute 축 세 개가 wrist center에서 만나고, 원점을 그곳에 둔다. 모든 각이 0일 때 축 방향은{" "}
                        <InlineMath math='\hat{\mathrm{z}}'/>, <InlineMath math='\hat{\mathrm{y}}'/>,{" "}
                        <InlineMath math='\hat{\mathrm{z}}'/>다. 선속도 부분은 0이고, 각속도 부분은 앞의 관절들이 옮겨 놓은
                        축이다. 즉 <InlineMath math='\omega_4 = \hat{\mathrm{z}}'/>,{" "}
                        <InlineMath math='\omega_5 = \operatorname{Rot}(\hat{\mathrm{z}}, \theta_4)\hat{\mathrm{y}}'/>,{" "}
                        <InlineMath math='\omega_6 = \operatorname{Rot}(\hat{\mathrm{z}}, \theta_4)\operatorname{Rot}(\hat{\mathrm{y}}, \theta_5)\hat{\mathrm{z}}'/>이다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='J_\omega = \begin{bmatrix} 0 & -s_4 & c_4s_5 \\ 0 & c_4 & s_4s_5 \\ 1 & 0 & c_5 \end{bmatrix}, \qquad \det J_\omega = -s_4^2s_5 - c_4^2s_5 = -\sin\theta_5'/>
                </div>
                <Terms>
                    <Term math='J_\omega'
                          en={<>new term: angular part of the wrist Jacobian</>}
                          ko={<>새로 추가된 항. 손목 Jacobian의 각속도 부분</>}/>
                    <Term math='s_i, c_i'
                          en={<><InlineMath math='\sin\theta_i'/> and <InlineMath math='\cos\theta_i'/></>}
                          ko={<><InlineMath math='\sin\theta_i'/>와 <InlineMath math='\cos\theta_i'/></>}/>
                </Terms>
                <T
                    en={<p>
                        The determinant is expanded along the last row. The wrist is singular exactly when{" "}
                        <InlineMath math='\theta_5 = 0'/> or <InlineMath math='\pi'/>, where the sixth axis is collinear
                        with the fourth. Then columns 1 and 3 coincide up to sign, joints 4 and 6 produce the same rotation,
                        and the instantaneous rotation about{" "}
                        <InlineMath math='\operatorname{Rot}(\hat{\mathrm{z}}, \theta_4)\hat{\mathrm{x}}'/> is lost. This
                        configuration can occur anywhere in the workspace, so it cannot be avoided by staying away from the
                        boundary.
                    </p>}
                    ko={<p>
                        행렬식은 마지막 행을 따라 전개했다. 손목은 <InlineMath math='\theta_5 = 0'/> 또는{" "}
                        <InlineMath math='\pi'/>일 때만 singular이고, 이때 여섯째 축이 넷째 축과 collinear가 된다. 그러면
                        1열과 3열이 부호를 빼면 같고, 관절 4와 관절 6이 같은 회전을 만들며,{" "}
                        <InlineMath math='\operatorname{Rot}(\hat{\mathrm{z}}, \theta_4)\hat{\mathrm{x}}'/> 둘레로는
                        순간적으로 회전할 수 없다. 이 configuration은 workspace 안 어디에서나 생길 수 있어, 경계에서 떨어져
                        있는 것만으로는 피할 수 없다.
                    </p>}
                />
            </Example>
            <T
                en={<p>
                    It is useful to separate two situations. At the <em>boundary</em> of the workspace the arm is
                    stretched out or folded back, and the lost direction points out of the reachable set. In the{" "}
                    <em>interior</em>, two or more axes line up, as in the wrist above. Interior singularities are the
                    more troublesome ones, because a path through the middle of the workspace can pass close to them.
                </p>}
                ko={<p>
                    singularity는 두 상황으로 나누어 보는 것이 좋다. workspace의 <em>경계</em>에서는 팔이 완전히
                    펴지거나 접혀 있고, 잃어버린 방향은 도달할 수 없는 쪽을 향한다. workspace <em>안쪽</em>에서는 위의
                    손목처럼 축 두 개 이상이 한 줄로 놓인다. workspace 가운데를 지나는 경로도 가까이 지나갈 수 있으므로
                    안쪽의 singularity가 더 다루기 어렵다.
                </p>}
            />
            <T
                en={<p>
                    Being near a singularity already causes trouble. Let the 2R arm with{" "}
                    <InlineMath math='L = (2.5, 2)'/> move its tip toward the base at 0.1 m/s. The required joint speeds
                    follow from <InlineMath math='\dot\theta = J^{-1}v'/>, which divides by{" "}
                    <InlineMath math='\det J = 5\sin\theta_2'/>:
                </p>}
                ko={<p>
                    singularity에 정확히 놓이지 않고 가까이만 가도 문제가 생긴다. <InlineMath math='L = (2.5, 2)'/>인 2R
                    팔의 tip을 base와 tip을 잇는 직선 방향으로 0.1 m/s로 움직인다고 한다. 필요한 관절 속도는{" "}
                    <InlineMath math='\dot\theta = J^{-1}v'/>이고, <InlineMath math='\det J = 5\sin\theta_2'/>로 나누게
                    된다.
                </p>}
            />
            <div className="overflow-x-auto">
                <table className="table-center text-sm">
                    <thead>
                        <tr className="border-b border-border text-muted">
                            <th className="px-3 py-1.5"><InlineMath math='\theta_2'/></th>
                            <th className="px-3 py-1.5"><InlineMath math='|\dot\theta_1|'/> (rad/s)</th>
                            <th className="px-3 py-1.5"><InlineMath math='|\dot\theta_2|'/> (rad/s)</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><InlineMath math='30^\circ'/></td>
                            <td className="px-3 py-1.5">0.077</td>
                            <td className="px-3 py-1.5">0.174</td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><InlineMath math='5^\circ'/></td>
                            <td className="px-3 py-1.5">0.458</td>
                            <td className="px-3 py-1.5">1.032</td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><InlineMath math='1^\circ'/></td>
                            <td className="px-3 py-1.5">2.292</td>
                            <td className="px-3 py-1.5">5.157</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <T
                en={<p>
                    The tip speed is the same in every row. A Cartesian path planned without regard to this can exceed
                    the joint speed limits close to a singularity. Chapter 6 treats the numerical side of the problem
                    and Chapter 9 the timing.
                </p>}
                ko={<p>
                    모든 행에서 tip의 속력은 같다. 이를 고려하지 않고 계획한 Cartesian 경로는 singularity 근처에서 관절
                    속도 한계를 넘을 수 있다. 수치적인 처리는 6장에서, 시간 배분은 9장에서 다룬다.
                </p>}
            />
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
            <Terms>
                <Term math='\dot q'
                      en={<>new term: task-space velocity, <InlineMath math='\dot q = J\dot\theta'/></>}
                      ko={<>새로 추가된 항. task space의 속도. <InlineMath math='\dot q = J\dot\theta'/></>}/>
                <Term math='A'
                      en={<>new term: symmetric positive definite matrix <InlineMath math='JJ^{\mathsf T}'/> away from singularities</>}
                      ko={<>새로 추가된 항. <InlineMath math='JJ^{\mathsf T}'/>. singularity가 아니면 symmetric positive definite 행렬이다</>}/>
                <Term math='\dot\theta'
                      en={<>joint velocity on the unit sphere</>}
                      ko={<>단위 구 위의 관절 속도</>}/>
            </Terms>
            <T
                en={<p>
                    The derivation assumes a square invertible <InlineMath math='J'/>. For a redundant arm,{" "}
                    <InlineMath math='J^{-1}'/> is replaced by the minimum-norm solution{" "}
                    <InlineMath math='\dot\theta = J^{\mathsf T}(JJ^{\mathsf T})^{-1}\dot q'/> of Chapter 6. Then{" "}
                    <InlineMath math='\dot\theta^{\mathsf T}\dot\theta = \dot q^{\mathsf T}(JJ^{\mathsf T})^{-1}\dot q'/>{" "}
                    again, so the same ellipsoid bounds the velocities that joint velocities of norm 1 can produce.
                </p>}
                ko={<p>
                    이 유도에서는 <InlineMath math='J'/>가 정사각이고 invertible이라고 가정했다. redundant 팔에서는{" "}
                    <InlineMath math='J^{-1}'/> 대신 6장의 최소 노름 해{" "}
                    <InlineMath math='\dot\theta = J^{\mathsf T}(JJ^{\mathsf T})^{-1}\dot q'/>를 쓴다. 그러면 이번에도{" "}
                    <InlineMath math='\dot\theta^{\mathsf T}\dot\theta = \dot q^{\mathsf T}(JJ^{\mathsf T})^{-1}\dot q'/>가
                    되므로, 같은 ellipsoid가 크기 1의 관절 속도로 낼 수 있는 속도의 경계를 나타낸다.
                </p>}
            />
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
                    <InlineMath math='\mu_3'/> is the manipulability measure of Yoshikawa
                    (<em>Manipulability of Robotic Mechanisms</em>, International Journal of Robotics Research 4(2),
                    1985). For a square Jacobian it equals <InlineMath math='|\det J|'/>, because{" "}
                    <InlineMath math='\det(JJ^{\mathsf T}) = (\det J)^2'/>.
                </p>}
                ko={<p>
                    <InlineMath math='\mu_3'/>은 Yoshikawa가 제안한 manipulability
                    measure다(<em>Manipulability of Robotic Mechanisms</em>, International Journal of Robotics Research
                    4(2), 1985). Jacobian이 정사각이면 <InlineMath math='\det(JJ^{\mathsf T}) = (\det J)^2'/>이므로{" "}
                    <InlineMath math='|\det J|'/>와 같다.
                </p>}
            />
            <Example title={<T en={<>the measures of a 2R arm</>} ko={<>2R 팔의 지표 계산</>}/>}>
                <T
                    en={<p>
                        For <InlineMath math='L = (2.5, 2)'/> and <InlineMath math='\theta = (30^\circ, 60^\circ)'/>, with
                        the Jacobian of the statics example,
                    </p>}
                    ko={<p>
                        <InlineMath math='L = (2.5, 2)'/>, <InlineMath math='\theta = (30^\circ, 60^\circ)'/>에서 statics
                        예제의 Jacobian을 쓰면
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='\begin{gathered} A = JJ^{\mathsf T} = \begin{bmatrix} 14.563 & -7.036 \\ -7.036 & 4.688 \end{bmatrix} \\[8pt] \lambda = \frac{19.25 \pm \sqrt{19.25^2 - 4\cdot 18.75}}{2} = 18.22,\ 1.029 \end{gathered}'/>
                </div>
                <Terms>
                    <Term math='\lambda'
                          en={<>eigenvalues of <InlineMath math='A'/>, from its trace 19.25 and determinant 18.75</>}
                          ko={<><InlineMath math='A'/>의 eigenvalue. trace 19.25와 행렬식 18.75에서 구한다</>}/>
                </Terms>
                <T
                    en={<p>
                        The semi-axes are <InlineMath math='\sqrt{18.22} = 4.269'/> and{" "}
                        <InlineMath math='\sqrt{1.029} = 1.014'/>. The measures are <InlineMath math='\mu_1 = 4.21'/>,{" "}
                        <InlineMath math='\mu_2 = 17.7'/> and{" "}
                        <InlineMath math='\mu_3 = \sqrt{18.75} = 4.33 = L_1L_2\sin 60^\circ'/>. The force ellipsoid has
                        semi-axes <InlineMath math='0.234'/> and <InlineMath math='0.986'/>. The dependence on the elbow
                        angle is
                    </p>}
                    ko={<p>
                        반축은 <InlineMath math='\sqrt{18.22} = 4.269'/>와 <InlineMath math='\sqrt{1.029} = 1.014'/>다.
                        지표는 <InlineMath math='\mu_1 = 4.21'/>, <InlineMath math='\mu_2 = 17.7'/>,{" "}
                        <InlineMath math='\mu_3 = \sqrt{18.75} = 4.33 = L_1L_2\sin 60^\circ'/>이고, force ellipsoid의 반축은{" "}
                        <InlineMath math='0.234'/>와 <InlineMath math='0.986'/>이다. 팔꿈치 각에 따른 값은 다음과 같다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <table className="table-center text-sm">
                        <thead>
                            <tr className="border-b border-border text-muted">
                                <th className="px-3 py-1.5"><InlineMath math='\theta_2'/></th>
                                <th className="px-3 py-1.5"><InlineMath math='\ell_{\max}'/></th>
                                <th className="px-3 py-1.5"><InlineMath math='\ell_{\min}'/></th>
                                <th className="px-3 py-1.5"><InlineMath math='\mu_1'/></th>
                                <th className="px-3 py-1.5"><InlineMath math='\mu_3'/></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><InlineMath math='90^\circ'/></td>
                                <td className="px-3 py-1.5">3.493</td>
                                <td className="px-3 py-1.5">1.431</td>
                                <td className="px-3 py-1.5">2.44</td>
                                <td className="px-3 py-1.5">5.00</td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><InlineMath math='60^\circ'/></td>
                                <td className="px-3 py-1.5">4.269</td>
                                <td className="px-3 py-1.5">1.014</td>
                                <td className="px-3 py-1.5">4.21</td>
                                <td className="px-3 py-1.5">4.33</td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><InlineMath math='30^\circ'/></td>
                                <td className="px-3 py-1.5">4.757</td>
                                <td className="px-3 py-1.5">0.526</td>
                                <td className="px-3 py-1.5">9.05</td>
                                <td className="px-3 py-1.5">2.50</td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><InlineMath math='5^\circ'/></td>
                                <td className="px-3 py-1.5">4.920</td>
                                <td className="px-3 py-1.5">0.0886</td>
                                <td className="px-3 py-1.5">55.5</td>
                                <td className="px-3 py-1.5">0.436</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <T
                    en={<p>
                        Near the singularity the long axis hardly changes. Only the short one goes to zero, and it carries
                        the information about the distance to the singularity.
                    </p>}
                    ko={<p>
                        singularity에 가까워져도 긴 축은 거의 변하지 않는다. 짧은 축만 0으로 가며, singularity까지의 거리에
                        대한 정보는 여기에 들어 있다.
                    </p>}
                />
            </Example>
            <T
                en={<p>
                    The measures rank postures differently. For a 2R arm{" "}
                    <InlineMath math='\mu_3 = L_1L_2|\sin\theta_2|'/> is largest at{" "}
                    <InlineMath math='\theta_2 = \pm 90^\circ'/> for any link lengths. The ellipse is a circle,{" "}
                    <InlineMath math='\mu_1 = 1'/>, only if the two columns of <InlineMath math='J'/> are orthogonal and
                    equally long. Orthogonality requires <InlineMath math='L_2^2 + L_1L_2\cos\theta_2 = 0'/>, so{" "}
                    <InlineMath math='\cos\theta_2 = -L_2/L_1'/>. The squared length of the first column is then{" "}
                    <InlineMath math='L_1^2 - L_2^2'/>, which equals <InlineMath math='L_2^2'/> only for{" "}
                    <InlineMath math='L_1 = \sqrt2\,L_2'/>. A 2R arm with this ratio is isotropic at{" "}
                    <InlineMath math='\theta_2 = \pm 135^\circ'/>, and no other ratio has an isotropic posture.
                </p>}
                ko={<p>
                    지표마다 좋은 자세가 다르다. 2R 팔에서 <InlineMath math='\mu_3 = L_1L_2|\sin\theta_2|'/>는 링크
                    길이와 관계없이 <InlineMath math='\theta_2 = \pm 90^\circ'/>에서 가장 크다. 타원이 원이 되어{" "}
                    <InlineMath math='\mu_1 = 1'/>이려면 <InlineMath math='J'/>의 두 열이 직교하고 길이가 같아야 한다.
                    직교 조건은 <InlineMath math='L_2^2 + L_1L_2\cos\theta_2 = 0'/>, 즉{" "}
                    <InlineMath math='\cos\theta_2 = -L_2/L_1'/>이다. 이때 첫째 열의 길이의 제곱은{" "}
                    <InlineMath math='L_1^2 - L_2^2'/>이고, 이것이 <InlineMath math='L_2^2'/>과 같으려면{" "}
                    <InlineMath math='L_1 = \sqrt2\,L_2'/>여야 한다. 이 비율의 2R 팔은{" "}
                    <InlineMath math='\theta_2 = \pm 135^\circ'/>에서 isotropic이고, 다른 비율에서는 isotropic 자세가
                    없다.
                </p>}
            />
            <T
                en={<p>
                    <strong>Units.</strong> For a spatial arm the first three rows of <InlineMath math='J'/> are in
                    rad/s per unit joint speed and the last three in m/s. Adding their squares in{" "}
                    <InlineMath math='JJ^{\mathsf T}'/> has no physical meaning, and the result changes when metres are
                    replaced by millimetres. The usual remedy is to split <InlineMath math='J_b'/> into{" "}
                    <InlineMath math='J_\omega'/> and <InlineMath math='J_v'/>, each <InlineMath math='3\times n'/>, and
                    to draw one ellipsoid for the angular velocity and one for the linear velocity.{" "}
                    <InlineMath math='J_b'/> is used so that <InlineMath math='v_b'/> is the velocity of the tip. If the
                    joints have different speed limits, the columns are first scaled by those limits, so that the unit
                    sphere represents equal use of each actuator.
                </p>}
                ko={<p>
                    <strong>단위.</strong> 공간 팔에서 <InlineMath math='J'/>의 위쪽 세 행은 각속도, 아래쪽 세 행은
                    선속도에 대한 것이라 단위가 다르다. <InlineMath math='JJ^{\mathsf T}'/>에서 이들의 제곱을 더한
                    값에는 물리적 의미가 없고, m를 mm로 바꾸면 결과도 달라진다. 보통은 <InlineMath math='J_b'/>를{" "}
                    <InlineMath math='3\times n'/> 행렬 <InlineMath math='J_\omega'/>와 <InlineMath math='J_v'/>로
                    나누어 각속도와 선속도의 ellipsoid를 따로 그린다. <InlineMath math='J_b'/>를 쓰는 것은{" "}
                    <InlineMath math='v_b'/>가 tip의 속도이기 때문이다. 관절마다 속도 한계가 다르면 먼저 각 열에
                    한계값을 곱해, 단위 구가 모든 actuator를 같은 정도로 쓰는 상태를 나타내게 한다.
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
