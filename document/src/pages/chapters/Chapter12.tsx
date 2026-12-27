import {BlockMath, InlineMath} from "../../components/math/Tex";
import CorLabeler from "../../components/pages/chapter12/CorLabeler";
import ForceClosureTwoFinger from "../../components/pages/chapter12/ForceClosureTwoFinger";
import FormClosure from "../../components/pages/chapter12/FormClosure";
import FrictionConeIncline from "../../components/pages/chapter12/FrictionConeIncline";
import MeterStickTrick from "../../components/pages/chapter12/MeterStickTrick";
import SpanExplorer from "../../components/pages/chapter12/SpanExplorer";
import TwistConeExplorer from "../../components/pages/chapter12/TwistConeExplorer";
import {T} from "../../libs/i18n";

const Chapter12 = () => {
    return (
        <>
            <T en={<h2>Overview and Mathematical Preliminaries</h2>} ko={<h2>개관과 수학적 준비</h2>}/>
            <T
                en={<p>
                    Earlier chapters covered the robot itself. This chapter is about the{" "}
                    <strong>interaction between the robot and objects</strong>: grasping, pushing, rolling,
                    throwing, catching. The robot hand is assumed to execute its motion, force, hybrid, or impedance
                    behavior perfectly (Chapter 11), so the analysis focuses on the contacts. Three ingredients are needed to
                    simulate, plan, or control a manipulation task:
                </p>}
                ko={<p>
                    지금까지는 로봇 자체의 kinematics, dynamics, 제어를 다뤘다. 이 챕터의 관심은{" "}
                    <strong>로봇과 물체 사이의 상호작용</strong>이다. 잡기, 밀기, 굴리기, 던지기, 받기처럼
                    물체를 움직이거나 붙잡는 작업이 모두 여기에 들어간다. End-effector는 11장의 방법으로 원하는 motion, force, hybrid, impedance 거동을 그대로
                    수행한다고 가정하고, 접촉에서 일어나는 일만 분석한다. Manipulation 작업을 시뮬레이션하고 계획하고
                    제어하려면 다음 세 가지가 필요하다:
                </p>}
            />
            <T
                en={<ul className="list-disc pl-6 space-y-1">
                    <li><strong>Contact kinematics</strong>: how rigid bodies can move relative to each other
                        without penetrating, and whether each contact rolls, slides, or breaks.</li>
                    <li><strong>Contact force models</strong>: which normal and friction forces a contact can
                        transmit.</li>
                    <li><strong>Rigid-body dynamics</strong> from Chapter 8, which relates the two to the motion of the object.</li>
                </ul>}
                ko={<ul className="list-disc pl-6 space-y-1">
                    <li><strong>Contact kinematics</strong>: 강체들이 서로 뚫고 들어가지 않으면서 어떻게 움직일 수
                        있는지, 그리고 각 접촉이 구르는지(R), 미끄러지는지(S), 떨어지는지(B)를 다룬다.</li>
                    <li><strong>접촉력 모델</strong>: 접촉이 어떤 normal force와 마찰력을 전달할 수 있는지를 나타낸다.</li>
                    <li><strong>강체 dynamics</strong> (8장): 위의 두 가지를 물체의 운동과 연결한다.</li>
                </ul>}
            />
            <T
                en={<p>
                    The following linear-algebra definitions are used throughout the chapter. For a set of vectors{" "}
                    <InlineMath math='A = \{a_1, \ldots, a_j\} \subset \mathbb{R}^n'/>:
                </p>}
                ko={<p>
                    시작하기 전에, 이 챕터 전체에서 쓰이는 선형대수 정의를 정리한다. 벡터 집합{" "}
                    <InlineMath math='A = \{a_1, \ldots, a_j\} \subset \mathbb{R}^n'/>에 대해:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\begin{gathered} \\mathrm{span}(A) = \\Big\\{\\sum k_i a_i \\;\\Big|\\; k_i \\in \\mathbb{R}\\Big\\},
                \\\\[6pt] \\mathrm{pos}(A) = \\Big\\{\\sum k_i a_i \\;\\Big|\\; k_i \\ge 0\\Big\\},
                \\\\[6pt] \\mathrm{conv}(A) = \\Big\\{\\sum k_i a_i \\;\\Big|\\; k_i \\ge 0,\\; \\sum k_i = 1\\Big\\} \\end{gathered}`}/>
            </div>
            <T
                en={<p>
                    It follows that <InlineMath math='\mathrm{conv}(A) \subseteq \mathrm{pos}(A) \subseteq \mathrm{span}(A)'/>.
                    Two facts are needed later. <strong>Fact 1</strong>: <InlineMath math='\mathbb{R}^n'/> can be linearly
                    spanned by <InlineMath math='n'/> vectors but no fewer. <strong>Fact 2</strong>:{" "}
                    <InlineMath math='\mathbb{R}^n'/> can be <em>positively</em> spanned by{" "}
                    <InlineMath math='n+1'/> vectors but no fewer. The reason is as follows. Given any{" "}
                    <InlineMath math='n'/> vectors, one can always find a direction <InlineMath math='c'/> with{" "}
                    <InlineMath math='a_i^{\mathrm T} c \le 0'/> for every <InlineMath math='i'/>, so no nonnegative
                    combination ever points along <InlineMath math='c'/>. With an orthogonal basis{" "}
                    <InlineMath math='a_1, \ldots, a_n'/> plus{" "}
                    <InlineMath math='a_{n+1} = -\sum a_i'/>, every direction is reachable. This fact determines the
                    minimum number of contacts a grasp needs.
                </p>}
                ko={<p>
                    정의에서 <InlineMath math='\mathrm{conv}(A) \subseteq \mathrm{pos}(A) \subseteq \mathrm{span}(A)'/>다.
                    뒤에서 쓸 사실은 두 가지다. <strong>사실 1</strong>: <InlineMath math='\mathbb{R}^n'/>을 span하려면
                    벡터가 최소 <InlineMath math='n'/>개 필요하다. <strong>사실 2</strong>:{" "}
                    <em>positively</em> span하려면 최소 <InlineMath math='n+1'/>개가 필요하다. 이유는 이렇다. 벡터가{" "}
                    <InlineMath math='n'/>개뿐이면 모든{" "}
                    <InlineMath math='i'/>에 대해 <InlineMath math='a_i^{\mathrm T} c \le 0'/>인 방향{" "}
                    <InlineMath math='c'/>를 항상 찾을 수 있다. 그러면 계수가 0 이상인 조합으로는{" "}
                    <InlineMath math='c'/> 방향을 만들 수 없다. 반면 orthogonal basis{" "}
                    <InlineMath math='a_1, \ldots, a_n'/>에 <InlineMath math='a_{n+1} = -\sum a_i'/>를 하나 더하면
                    모든 방향을 만들 수 있다. 이 사실에서 grasp에 필요한 최소 접촉 개수가 나온다.
                </p>}
            />
            <SpanExplorer/>

            <T en={<h2>Contact Kinematics</h2>} ko={<h2>Contact Kinematics</h2>}/>
            <T
                en={<p>
                    Let two rigid bodies have configurations <InlineMath math='q_1, q_2'/>, write{" "}
                    <InlineMath math='q = (q_1, q_2)'/>, and define a <strong>distance function</strong>{" "}
                    <InlineMath math='d(q)'/>: positive when separated, zero at touch, negative in penetration.
                    While <InlineMath math='d > 0'/> the bodies move freely. When{" "}
                    <InlineMath math='d = 0'/> the time derivatives tell what happens next: if{" "}
                    <InlineMath math='\dot d > 0'/> the contact is breaking, if{" "}
                    <InlineMath math='\dot d < 0'/> it is penetrating (infeasible), and if{" "}
                    <InlineMath math='\dot d = 0'/> we look at <InlineMath math='\ddot d'/>, and so on. Contact is
                    maintained only when every derivative vanishes.
                </p>}
                ko={<p>
                    두 강체의 configuration을 <InlineMath math='q_1, q_2'/>라 하고{" "}
                    <InlineMath math='q = (q_1, q_2)'/>로 묶은 뒤, <strong>distance function</strong>{" "}
                    <InlineMath math='d(q)'/>를 정의한다. 떨어져 있으면 양수, 닿으면 0, 뚫고 들어가면 음수다.{" "}
                    <InlineMath math='d > 0'/>인 동안은 자유롭게 움직인다. <InlineMath math='d = 0'/>이 되면
                    접촉이 어떻게 될지는 시간 미분으로 판단한다. <InlineMath math='\dot d > 0'/>이면 떨어지는 중,{" "}
                    <InlineMath math='\dot d < 0'/>이면 penetration(불가능), <InlineMath math='\dot d = 0'/>이면{" "}
                    <InlineMath math='\ddot d'/>를 보고, 그다음도 마찬가지다. 모든 미분이 0일 때만 접촉이
                    유지된다.
                </p>}
            />
            <T
                en={<p>
                    Differentiating, <InlineMath math='\dot d = \frac{\partial d}{\partial q}\dot q'/> and{" "}
                    <InlineMath math='\ddot d = \dot q^{\mathrm T}\frac{\partial^2 d}{\partial q^2}\dot q + \frac{\partial d}{\partial q}\ddot q'/>.
                    The gradient <InlineMath math='\partial d/\partial q'/> is the <strong>contact normal</strong>{" "}
                    information; the second derivative carries the <strong>curvature</strong> of the bodies at the
                    contact. In this chapter only the normal is assumed known, so the analysis stops at{" "}
                    <InlineMath math='\dot d'/>: a <strong>first-order analysis</strong>. The condition{" "}
                    <InlineMath math='\dot d \ge 0'/> becomes a usable formula in three steps:
                </p>}
                ko={<p>
                    미분하면 <InlineMath math='\dot d = \frac{\partial d}{\partial q}\dot q'/>,{" "}
                    <InlineMath math='\ddot d = \dot q^{\mathrm T}\frac{\partial^2 d}{\partial q^2}\dot q + \frac{\partial d}{\partial q}\ddot q'/>다.
                    기울기 <InlineMath math='\partial d/\partial q'/>가 <strong>contact normal</strong> 정보이고, 2차
                    미분은 접촉점에서 두 물체의 <strong>curvature</strong> 정보다. 이 챕터에서는 normal만 안다고
                    가정하므로 <InlineMath math='\dot d'/>까지만 분석한다. 그래서 <strong>first-order
                    analysis</strong>이라 부른다. 이제 <InlineMath math='\dot d \ge 0'/>을 계산에 쓸 수 있는
                    식으로 바꾼다:
                </p>}
            />
            <T
                en={<ol className="list-decimal pl-6 space-y-2">
                    <li>Let <InlineMath math='\hat n \in \mathbb{R}^3'/> be the unit contact normal, chosen to
                        point <em>into body A</em>, and let <InlineMath math='p_A, p_B'/> be the contact points on
                        each body (identical now, but their velocities differ). Then not penetrating means the
                        relative velocity along the normal is nonnegative:
                        <div className="overflow-x-auto">
                            <BlockMath math={`\\hat n^{\\mathrm T}(\\dot p_A - \\dot p_B) \\ge 0`}/>
                        </div></li>
                    <li>Write the point velocities with twists <InlineMath math='\mathcal{V}_A = (\omega_A, v_A)'/>,{" "}
                        <InlineMath math='\mathcal{V}_B'/> (all in the space frame):{" "}
                        <InlineMath math='\dot p_A = v_A + \omega_A \times p_A'/> and likewise for B.</li>
                    <li>Write the normal as the <strong>wrench of a unit normal force</strong>,{" "}
                        <InlineMath math='F = ([p_A]\hat n,\; \hat n) = (m, f)'/>. Substituting step 2 into step 1
                        and rearranging gives a dot product of{" "}
                        <InlineMath math='F'/> with the relative twist:
                        <div className="overflow-x-auto">
                            <BlockMath math={`F^{\\mathrm T}(\\mathcal{V}_A - \\mathcal{V}_B) \\ge 0
                            \\qquad \\text{(impenetrability)}`}/>
                        </div>
                        This analysis is purely kinematic and involves no forces yet. The wrench
                        notation <InlineMath math='F'/> is convenient because the same expression is used for contact
                        forces in later sections.</li>
                </ol>}
                ko={<ol className="list-decimal pl-6 space-y-2">
                    <li><InlineMath math='\hat n \in \mathbb{R}^3'/>을 단위 contact normal로 잡되 <em>물체 A 안쪽으로</em>{" "}
                        향하게 하고, 각 물체의 접촉점을 <InlineMath math='p_A, p_B'/>라 한다 (지금은 같은 점이지만
                        속도는 다를 수 있다). 뚫고 들어가지 않는다는 것은 normal 방향 상대 속도가 0 이상이라는
                        뜻이다:
                        <div className="overflow-x-auto">
                            <BlockMath math={`\\hat n^{\\mathrm T}(\\dot p_A - \\dot p_B) \\ge 0`}/>
                        </div></li>
                    <li>점의 속도를 twist <InlineMath math='\mathcal{V}_A = (\omega_A, v_A)'/>,{" "}
                        <InlineMath math='\mathcal{V}_B'/>로 쓴다 (이 챕터의 twist·wrench는 전부 space frame
                        기준이다): <InlineMath math='\dot p_A = v_A + \omega_A \times p_A'/>, B도 마찬가지.</li>
                    <li>Normal을 <strong>단위 normal force의 wrench</strong>{" "}
                        <InlineMath math='F = ([p_A]\hat n,\; \hat n) = (m, f)'/>로 나타낸다. 2단계를 1단계에
                        대입해 정리하면 <InlineMath math='F'/>와 상대 twist의 내적이 된다:
                        <div className="overflow-x-auto">
                            <BlockMath math={`F^{\\mathrm T}(\\mathcal{V}_A - \\mathcal{V}_B) \\ge 0
                            \\qquad \\text{(penetration 금지)}`}/>
                        </div>
                        Kinematics만 다루므로 힘은 아직 나오지 않았다. 다만 wrench 표기{" "}
                        <InlineMath math='F'/>를 미리 도입해 두면 뒤에서 접촉력을 다룰 때 같은 식을 그대로 쓸 수 있다.</li>
                </ol>}
            />
            <T
                en={<p>
                    Equality holds when contact is maintained. Twists with{" "}
                    <InlineMath math='F^{\mathrm T}(\mathcal{V}_A - \mathcal{V}_B) = 0'/> are{" "}
                    <strong>roll–slide motions</strong>, split further by whether the contact points move
                    together: <strong>rolling</strong> (label <InlineMath math='\mathsf{R}'/>, includes sticking)
                    when <InlineMath math='\dot p_A = \dot p_B'/>, <strong>sliding</strong> (label{" "}
                    <InlineMath math='\mathsf{S}'/>) otherwise, and <strong>breaking free</strong> (label{" "}
                    <InlineMath math='\mathsf{B}'/>) when the inequality is strict. With{" "}
                    <InlineMath math='n'/> contacts, each contact gets a label and the concatenation is the{" "}
                    <strong>contact mode</strong> of the system: up to <InlineMath math='3^n'/> candidate modes,
                    not all of them kinematically compatible.
                </p>}
                ko={<p>
                    등호가 성립할 때가 접촉이 유지되는 경우다.{" "}
                    <InlineMath math='F^{\mathrm T}(\mathcal{V}_A - \mathcal{V}_B) = 0'/>인 twist를{" "}
                    <strong>roll–slide 운동</strong>이라 하고, 접촉점이 같이 움직이는지로 다시 나눈다.{" "}
                    <InlineMath math='\dot p_A = \dot p_B'/>면 <strong>rolling</strong> (라벨{" "}
                    <InlineMath math='\mathsf{R}'/>, 서로 안 움직이는 sticking 포함), 아니면{" "}
                    <strong>sliding</strong> (라벨 <InlineMath math='\mathsf{S}'/>), 부등호가 엄격하면{" "}
                    <strong>breaking free</strong> (라벨 <InlineMath math='\mathsf{B}'/>)이다. 접촉이{" "}
                    <InlineMath math='n'/>개면 라벨을 이어 붙인 것이 시스템의 <strong>contact mode</strong>가 된다.
                    후보는 최대 <InlineMath math='3^n'/>개지만 전부 기하적으로 가능한 것은 아니다.
                </p>}
            />
            <T
                en={<p>
                    As an example, let two bodies touch at{" "}
                    <InlineMath math='p_A = (1, 2, 0)'/> with normal{" "}
                    <InlineMath math='\hat n = (0, 1, 0)'/> into A. Then{" "}
                    <InlineMath math='p_A \times \hat n = (2\cdot 0 - 0\cdot 1,\; 0\cdot 0 - 1\cdot 0,\; 1\cdot 1 - 2\cdot 0) = (0, 0, 1)'/>,
                    so <InlineMath math='F = (0, 0, 1, 0, 1, 0)'/> and the constraint reads{" "}
                    <InlineMath math='\omega_{Az} - \omega_{Bz} + v_{Ay} - v_{By} \ge 0'/>: one inequality that
                    cuts the twelve-dimensional twist space in half. If B is stationary and A is confined to the plane,
                    it reduces to <InlineMath math='\omega_{Az} + v_{Ay} \ge 0'/>, which you can draw. Each
                    stationary contact contributes one such homogeneous half-space{" "}
                    <InlineMath math='F_i^{\mathrm T}\mathcal{V}_A \ge 0'/>, and their intersection is a{" "}
                    <strong>polyhedral convex cone</strong> of feasible twists rooted at the origin. If moving
                    bodies provide the constraints, the half-spaces shift off the origin and the feasible set
                    becomes a general polytope.
                </p>}
                ko={<p>
                    구체적인 예제는 다음과 같다. 두 물체가 <InlineMath math='p_A = (1, 2, 0)'/>에서 닿아 있고 normal은 A 안쪽으로 <InlineMath math='\hat n = (0, 1, 0)'/>이다.{" "}
                    <InlineMath math='p_A \times \hat n = (2\cdot 0 - 0\cdot 1,\; 0\cdot 0 - 1\cdot 0,\; 1\cdot 1 - 2\cdot 0) = (0, 0, 1)'/>이므로{" "}
                    <InlineMath math='F = (0, 0, 1, 0, 1, 0)'/>이고, 제약은{" "}
                    <InlineMath math='\omega_{Az} - \omega_{Bz} + v_{Ay} - v_{By} \ge 0'/>이 된다. 12차원 twist
                    공간을 반으로 나누는 부등식이다. B가 고정이고 A가 평면에서만 움직이면{" "}
                    <InlineMath math='\omega_{Az} + v_{Ay} \ge 0'/>으로 줄어서 그림으로 그릴 수 있다. 고정된
                    접촉 하나가 homogeneous half-space <InlineMath math='F_i^{\mathrm T}\mathcal{V}_A \ge 0'/> 하나를
                    만든다. 이들의 교집합이 원점을 꼭짓점으로 하는 <strong>polyhedral convex cone</strong>이며, 허용되는
                    twist의 집합이다. 움직이는 물체가 제약을 만들면 half-space의 경계가 원점에서 벗어나고, 허용 집합은 일반적인
                    polytope가 된다.
                </p>}
            />
            <TwistConeExplorer/>
            <T
                en={<p>
                    Contacts other than a point on a face reduce to collections of point contacts: a
                    convex-vertex-in-concave-vertex contact acts like one point contact per adjacent face, a line
                    contact like its two endpoints, a plane contact like the corners of the contact patch. There are
                    also kinematic models that represent friction without explicit forces. A <strong>frictionless point contact</strong>{" "}
                    imposes only the impenetrability constraint; a <strong>point contact with friction</strong>{" "}
                    additionally imposes rolling (no slip); a <strong>soft contact</strong> further forbids spin
                    about the contact normal, modeling a deformable fingertip's contact patch.
                </p>}
                ko={<p>
                    면 위의 점 접촉이 아닌 다른 접촉도 결국 점 접촉 여러 개로 환원된다. convex vertex가 concave
                    vertex에 닿으면 인접한 면마다 점 접촉 하나씩, 선 접촉은 양 끝점 둘, 면 접촉은 접촉 영역의
                    꼭짓점들로 대신한다. 힘을 명시적으로 다루지 않고 마찰을 모델링하는 kinematic 모델도 세 가지
                    있다. <strong>frictionless point contact</strong>는 penetration 금지만 강제하고, <strong>point
                    contact with friction</strong>은 거기에 rolling 조건(no slip)까지, <strong>soft contact</strong>는 contact normal 축
                    둘레의 스핀까지 금지한다. 변형되는 손끝의 접촉면을 나타낸다.
                </p>}
            />

            <T en={<h2>Planar Twists as Rotation Centers</h2>} ko={<h2>평면 Twist와 CoR</h2>}/>
            <T
                en={<p>
                    Planar problems can be solved graphically. A planar twist{" "}
                    <InlineMath math='\mathcal{V} = (\omega_z, v_x, v_y)'/> is, up to speed, a pure rotation about
                    one point: the <strong>center of rotation (CoR)</strong>. To find it, look for the point{" "}
                    <InlineMath math='c'/> with zero velocity. The velocity of the point at{" "}
                    <InlineMath math='c'/> is <InlineMath math='(v_x - \omega_z c_y,\; v_y + \omega_z c_x)'/>;
                    setting both components to zero gives
                </p>}
                ko={<p>
                    평면 문제는 그림으로 풀 수 있다. 평면 twist{" "}
                    <InlineMath math='\mathcal{V} = (\omega_z, v_x, v_y)'/>는 속도의 크기를 무시하면 한 점을 중심으로
                    한 순수 회전이다. 그 점이 <strong>center of rotation(CoR)</strong>이다. 속도가 0인 점{" "}
                    <InlineMath math='c'/>를 구하면 된다. 점 <InlineMath math='c'/>의 속도는{" "}
                    <InlineMath math='(v_x - \omega_z c_y,\; v_y + \omega_z c_x)'/>이고, 두 성분을 0으로 놓으면 다음을 얻는다.
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\mathrm{CoR} = \\Big(-\\frac{v_y}{\\omega_z},\\; \\frac{v_x}{\\omega_z}\\Big)`}/>
            </div>
            <T
                en={<p>
                    (<InlineMath math='\omega_z = 0'/> is a translation: a CoR at infinity.) Discarding speed, a
                    twist becomes a CoR marked '+' (counterclockwise), '−' (clockwise), or a translation direction.
                    A homogeneous polyhedral twist cone, which is three-dimensional and hard to draw, becomes
                    a <strong>convex region of signed CoRs in the plane</strong>. Contact labels transfer too: for
                    a single stationary contact, CoRs on the contact normal line are '±', CoRs left of the inward
                    normal are '+', right of it are '−', and each CoR carries the label{" "}
                    <InlineMath math='\mathsf{B}'/>, <InlineMath math='\mathsf{S_l}'/>,{" "}
                    <InlineMath math='\mathsf{S_r}'/> (sliding left or right), or <InlineMath math='\mathsf{R}'/>{" "}
                    of the motion it generates. With multiple contacts, intersect their consistently labeled
                    regions.
                </p>}
                ko={<p>
                    (<InlineMath math='\omega_z = 0'/>이면 평행이동이고, CoR이 무한대에 있는 경우다.) 속도
                    크기를 무시하면 twist 하나가 '+'(반시계), '−'(시계), 또는 평행이동 방향 하나로 표시된 CoR이
                    된다. 이렇게 하면 3차원이라 그리기 어려운 homogeneous twist cone이{" "}
                    <strong>평면 위에서 부호가 붙은 CoR들의 convex region</strong>으로 바뀐다. contact label도 함께 옮겨진다.
                    고정 접촉 하나에 대해 normal 선 위의 CoR은 '±', 안쪽 normal의 왼쪽은 '+', 오른쪽은 '−'이고,
                    각 CoR에는 그 회전이 만들어 내는 contact label <InlineMath math='\mathsf{B}'/>,{" "}
                    <InlineMath math='\mathsf{S_l}'/>, <InlineMath math='\mathsf{S_r}'/> (왼쪽/오른쪽으로
                    미끄러짐), <InlineMath math='\mathsf{R}'/>이 붙는다. 접촉이 여러 개면 라벨이 서로 모순되지 않는
                    영역만 남긴다.
                </p>}
            />
            <CorLabeler/>
            <T
                en={<p>
                    One caution applies to the whole chapter: first-order analysis ignores curvature.
                    Some motions it calls roll–slide are actually blocked (or freed) once second-order geometry is
                    considered; a body first-order analysis says can rotate may in fact be immobilized by curved
                    contacts. A breaking or penetrating classification remains valid at any order. Only a roll–slide classification can be
                    changed by higher-order analysis. So if first-order analysis shows form closure, the body is in form
                    closure.
                </p>}
                ko={<p>
                    챕터 전체에 적용되는 주의사항이 하나 있다. first-order analysis는 curvature를 반영하지 못한다. first-order analysis가
                    roll–slide로 판정한 운동이 curvature까지 고려하면 사실은 불가능하기도 하고, first-order analysis로는 회전이
                    가능해 보이는 물체가 실제로는 곡면 접촉 때문에 고정되어 있기도 하다. breaking free(B)와
                    penetration 판정은 어떤 차수의 분석에서도 뒤집히지 않는다. Roll–slide 판정만 higher-order analysis에서 바뀔 수
                    있다. 따라서 first-order analysis로 form closure라는 결론이 나면 higher-order analysis에서도 바뀌지 않는다.
                </p>}
            />

            <T en={<h2>Form Closure</h2>} ko={<h2>Form Closure</h2>}/>
            <T
                en={<p>
                    A body is in <strong>form closure</strong> when stationary contacts kinematically forbid every
                    motion: the feasible twist cone is the single point <InlineMath math='\mathcal{V} = 0'/>.
                    Equivalently, the contact wrenches must positively span the whole wrench space,
                </p>}
                ko={<p>
                    고정된 접촉들이 물체의 모든 운동을 기하만으로 막으면 그 물체는 <strong>form closure</strong> 상태다. 이때
                    허용 twist cone은 점 <InlineMath math='\mathcal{V} = 0'/> 하나뿐이다. Wrench로 표현하면, 접촉 wrench들이
                    wrench space 전체를 positively span해야 한다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\mathrm{pos}(\\{F_1, \\ldots, F_j\\}) = \\mathbb{R}^n,
                \\qquad n = 3 \\;(\\text{planar}), \\quad n = 6 \\;(\\text{spatial})`}/>
            </div>
            <T
                en={<p>
                    By Fact 2 above, positively spanning{" "}
                    <InlineMath math='\mathbb{R}^n'/> takes at least <InlineMath math='n+1'/> vectors, so{" "}
                    <strong>a planar body needs at least 4 contacts and a spatial body at least 7</strong> for
                    first-order form closure. Some bodies can never be form closed: a disk can always spin about
                    its center no matter how many fingers touch it. Such <em>exceptional</em> bodies include all
                    surfaces of revolution.
                </p>}
                ko={<p>
                    앞에서 정리한 사실 2가 여기서 쓰인다. <InlineMath math='\mathbb{R}^n'/>을 positively span하려면 최소 <InlineMath math='n+1'/>개가 필요하므로, <strong>1차 form closure에는 평면 물체면
                    접촉 4개, 공간 물체면 7개가 최소</strong>다. 접촉을 아무리 늘려도 form closure가 불가능한
                    물체도 있다. 원판은 몇 개의 접촉으로 잡아도 중심 둘레로 돌 수 있다. 이런 물체를{" "}
                    <em>exceptional</em>하다고 하며, 구나 원기둥처럼 표면이 회전면인 물체가 모두 여기에 속한다.
                </p>}
            />
            <T
                en={<p>
                    Testing form closure is a small <strong>linear program</strong>. Stack the contact wrenches as
                    columns of <InlineMath math='F \in \mathbb{R}^{n \times j}'/>. If{" "}
                    <InlineMath math='\mathrm{rank}\,F < n'/> there is no closure. Otherwise closure is equivalent
                    to the existence of strictly positive weights with <InlineMath math='Fk = 0'/>:
                </p>}
                ko={<p>
                    Form closure 판정은 작은 <strong>linear program</strong>으로 할 수 있다. 접촉 wrench들을 행렬{" "}
                    <InlineMath math='F \in \mathbb{R}^{n \times j}'/>의 열로 쌓는다.{" "}
                    <InlineMath math='\mathrm{rank}\,F < n'/>이면 closure가 아니다. Full rank일 때는, 성분이 모두 양수이면서{" "}
                    <InlineMath math='Fk = 0'/>을 만족하는 <InlineMath math='k'/>가 존재하는 것과 closure가 동치다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\text{find } k \\;\\;\\text{minimizing } \\mathbf{1}^{\\mathrm T}k
                \\;\\;\\text{s.t. } Fk = 0,\\;\\; k_i \\ge 1`}/>
            </div>
            <T
                en={<p>
                    To see why, note that with such a{" "}
                    <InlineMath math='k'/> the wrenches balance each other with every coefficient strictly
                    positive, so each coefficient can be raised or lowered a little. With full rank, these changes
                    produce every small wrench, and scaling up reaches all
                    of <InlineMath math='\mathbb{R}^n'/>. As an example, two fingers in a rectangular hole touching four
                    edges give
                </p>}
                ko={<p>
                    이유는 이렇다. 이런 <InlineMath math='k'/>가 있으면 wrench들이 서로 균형을 이루면서 모든 계수가 0보다
                    크므로, 각 계수를 조금씩 늘리거나 줄일 수 있다. Full rank라면 이 변화로 작은 wrench를 어느
                    방향으로든 만들 수 있고, 이를 키우면 <InlineMath math='\mathbb{R}^n'/> 전체를 만들 수 있다. 예를 들어
                    사각 구멍에 손가락 두 개를 넣어 네 변에 닿게 하면 다음과 같다.
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`F = \\begin{bmatrix} 0 & 0 & -1 & 2 \\\\ -1 & 0 & 1 & 0 \\\\ 0 & -1 & 0 & 1 \\end{bmatrix}
                \\;\\Rightarrow\\; k = (2, 1, 2, 1) \\;\\text{solves } Fk = 0`}/>
            </div>
            <T
                en={<p>
                    so the grasp is in form closure. Move the right finger to the bottom-right corner and the LP
                    becomes infeasible: the body can slide downward. Between two form-closure grasps, quality can
                    be compared by capping each contact force (<InlineMath math='f_i \le f_{i,\max}'/>), looking at
                    the convex set of net wrenches the contacts can produce, and scoring the grasp by the radius of
                    the largest wrench-space ball around the origin that fits inside (after converting moments to
                    forces with a characteristic length <InlineMath math='r'/>). A larger ball means that larger
                    disturbances can be resisted in every direction.
                </p>}
                ko={<p>
                    따라서 form closure다. 오른쪽 손가락을 구멍의 오른쪽 아래 구석으로 옮기면 LP의 해가
                    존재하지 않고, 실제로 물체가 아래로 미끄러질 수 있다. Form closure인 두 grasp의 품질은
                    다음처럼 비교한다. 접촉력마다 상한 <InlineMath math='f_i \le f_{i,\max}'/>을 두면 접촉들이
                    만들 수 있는 합성 wrench가 convex set을 이루는데, 원점을 중심으로 이 집합 안에 들어가는 가장
                    큰 공의 반지름을 품질 점수로 삼는다 (모멘트는 특성 길이 <InlineMath math='r'/>로 나눠 힘
                    단위로 맞춘다). 공이 클수록 어느 방향의 disturbance든 그 크기까지는 확실히 버틸 수 있다.
                </p>}
            />
            <FormClosure/>

            <T en={<h2>Friction and Wrench Cones</h2>} ko={<h2>마찰과 Wrench Cone</h2>}/>
            <T
                en={<p>
                    In the <strong>Coulomb friction</strong> model, the tangential force satisfies{" "}
                    <InlineMath math='f_t \le \mu f_n'/>, with friction coefficient <InlineMath math='\mu'/>{" "}
                    (typically 0.1 to 1). While sliding, <InlineMath math='f_t = \mu f_n'/>, directed
                    opposite the slip. For a normal along <InlineMath math='\hat z'/>, the transmissible forces
                </p>}
                ko={<p>
                    <strong>Coulomb 마찰</strong> 모델에서 tangential force는{" "}
                    <InlineMath math='f_t \le \mu f_n'/>을 만족하고, friction coefficient <InlineMath math='\mu'/>는 보통
                    0.1에서 1 사이다. 미끄러지는 동안에는 <InlineMath math='f_t = \mu f_n'/>이고 방향은 미끄러지는
                    방향의 반대다. Normal이 <InlineMath math='\hat z'/> 방향이면 전달 가능한 힘은 다음을 만족한다.
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\sqrt{f_x^2 + f_y^2} \\le \\mu f_z, \\qquad f_z \\ge 0`}/>
            </div>
            <T
                en={<p>
                    which is a <strong>friction cone</strong> with half-angle{" "}
                    <InlineMath math='\alpha = \tan^{-1}\mu'/>. For linear computations the circular cone is
                    approximated by a polyhedral cone (e.g., the positive span of{" "}
                    <InlineMath math='(\pm\mu, 0, 1)'/> and <InlineMath math='(0, \pm\mu, 1)'/>); an inscribed
                    approximation underestimates friction, which is the safe direction when you must guarantee a
                    grasp. Planar cones need no approximation: they are the positive span of their two edges.
                </p>}
                ko={<p>
                    이 집합은 half-angle이 <InlineMath math='\alpha = \tan^{-1}\mu'/>인 <strong>friction cone</strong>이다.
                    선형 계산에 넣으려면 cone을 polyhedral cone으로 근사한다 (예:{" "}
                    <InlineMath math='(\pm\mu, 0, 1)'/>, <InlineMath math='(0, \pm\mu, 1)'/> 네 모서리의 positive
                    span). 내접 근사는 마찰을 실제보다 작게 보므로, grasp를 보장해야 할 때 안전한 쪽이다. 평면
                    cone은 모서리 두 개의 positive span과 같으므로 근사할 필요가 없다.
                </p>}
            />
            <FrictionConeIncline/>
            <T
                en={<p>
                    A contact force <InlineMath math='f'/> at point <InlineMath math='p'/> becomes the wrench{" "}
                    <InlineMath math='F = ([p]f, f)'/>, so a friction cone becomes a <strong>wrench cone</strong>,
                    and several contacts give the <strong>composite wrench cone</strong>{" "}
                    <InlineMath math='\mathrm{pos}(\{WC_i\})'/>, the set of all wrenches the contacts can apply to the body. Planar
                    wrenches can be handled graphically. A wrench with nonzero force is an arrow in the
                    plane along its line of action (sliding the arrow along the line changes nothing); two
                    wrenches sum by sliding both arrows to their intersection and adding as vectors. A{" "}
                    <em>cone</em> of wrenches is drawn with <strong>moment labels</strong>: mark every point of the
                    plane '+' if all basis wrenches make nonnegative moment about it, '−' if all make nonpositive
                    moment, '±' on the lines themselves, blank otherwise. The consistently labeled region represents
                    the cone, and is dual to the CoR picture for twists.
                </p>}
                ko={<p>
                    접촉점 <InlineMath math='p'/>의 힘 <InlineMath math='f'/>는 wrench{" "}
                    <InlineMath math='F = ([p]f, f)'/>가 되므로 friction cone은 <strong>wrench cone</strong>이
                    되고, 접촉이 여럿이면 <strong>composite wrench cone</strong>{" "}
                    <InlineMath math='\mathrm{pos}(\{WC_i\})'/>, 즉 접촉들이 물체에 가할 수 있는 모든 wrench의 집합이
                    된다. 평면 wrench는 그림으로 계산할 수 있다. 힘 성분이 있는 wrench는 line of action을 따라 놓인
                    화살표 하나다 (line of action 위에서 화살표를 밀어도 같은 wrench다). 두 wrench의 합은 두 화살표를
                    line of action의 교점까지 밀고 가서 벡터로 더하면 된다. Wrench의 <em>cone</em>은{" "}
                    <strong>moment labeling</strong>으로 그린다. 모든 basis wrench가 그 점에 대해 0 이상의
                    모멘트를 만들면 '+', 0 이하면 '−', line of action 위면 '±'로 표시하고, 부호가 엇갈리면 비워 둔다.
                    라벨이 일관되게 남은 영역이 cone을 나타낸다. Twist를 CoR로 그리는 방법과 dual 관계다.
                </p>}
            />

            <T en={<h2>Force Closure</h2>} ko={<h2>Force Closure</h2>}/>
            <T
                en={<p>
                    Contacts achieve <strong>force closure</strong> when their composite wrench cone is the entire
                    wrench space: any external wrench can be balanced. The test uses the form-closure LP with
                    the friction cone <em>edges</em> as the columns of <InlineMath math='F'/> (two per contact in
                    the plane, three or more per contact in space after polyhedral approximation). With{" "}
                    <InlineMath math='\mu = 0'/> force closure reduces to form closure. Fewer contacts are
                    needed. In the plane, <strong>two</strong> frictional contacts can suffice, and they do if and only
                    if the contacts can <em>see each other along a line of sight inside both friction
                    cones</em>. In space, <strong>three</strong> frictional contacts can suffice, under the condition in this theorem:
                </p>}
                ko={<p>
                    접촉들의 composite wrench cone이 wrench space 전체가 되면, 즉 어떤 외부 wrench든 접촉력으로
                    상쇄할 수 있으면 <strong>force closure</strong>다. 판정에는 form closure의 LP를 그대로 쓰되{" "}
                    <InlineMath math='F'/>의 열에 friction cone의 <em>모서리들</em>을 넣는다 (평면은 접촉당 2개,
                    공간은 다면체 근사 후 3개 이상). <InlineMath math='\mu = 0'/>이면 force closure는 form
                    closure와 같아진다. 필요한 접촉 수는 form closure보다 적다. 평면에서는 마찰 접촉{" "}
                    <strong>두 개</strong>로도 가능하다. 조건은 <em>두 접촉을 잇는 선분이 양쪽 friction cone 안에 모두
                    들어가는 것</em>이다. 공간에서는 <strong>세 개</strong>로 가능하며, 조건은 다음 정리로 주어진다:
                </p>}
            />
            <T
                en={<p>
                    <strong>Theorem.</strong> A spatial body held by three frictional point contacts is in force
                    closure if and only if each friction cone intersects the plane <InlineMath math='S'/> of the
                    three contacts in a planar cone, and <InlineMath math='S'/> is in planar force closure. Proof
                    sketch:
                </p>}
                ko={<p>
                    <strong>정리.</strong> 마찰이 있는 점 접촉 세 개로 잡은 3차원 물체가 force closure일 필요충분조건은 다음과
                    같다. 세 접촉점을 지나는 평면을 <InlineMath math='S'/>라 할 때, 각 friction cone과{" "}
                    <InlineMath math='S'/>의 교집합이 평면 cone이고, <InlineMath math='S'/>가 평면 force closure여야
                    한다. 증명의 개요는 다음과 같다:
                </p>}
            />
            <T
                en={<ol className="list-decimal pl-6 space-y-2">
                    <li><em>Necessity</em>: a slice of a force-closed body is force closed, and if some
                        cone met <InlineMath math='S'/> in only a line or point, moments about the line through
                        the other two contacts could not be resisted.</li>
                    <li><em>Sufficiency</em>: split every force and moment into components in{" "}
                        <InlineMath math='S'/> and along its normal <InlineMath math='N'/>. The balance equations
                        split into an <InlineMath math='S'/>-part and an <InlineMath math='N'/>-part.</li>
                    <li>The <InlineMath math='N'/>-part is three linear equations in the three normal components
                        of the contact forces; non-collinear contacts make it uniquely solvable, regardless of
                        the friction cones.</li>
                    <li>The <InlineMath math='S'/>-part is solvable inside the planar cones because{" "}
                        <InlineMath math='S'/> is in planar force closure, and that same closure supplies{" "}
                        <strong>internal squeezing forces</strong> <InlineMath math='\eta_i'/> (which balance to
                        zero) that can be added until every total contact force lies inside its spatial friction
                        cone. The harder the squeeze, the smaller the tangential components are by comparison.</li>
                </ol>}
                ko={<ol className="list-decimal pl-6 space-y-2">
                    <li><em>필요조건</em>은 쉽게 확인된다. Force closure인 물체의 단면도 force closure여야 하고, 어떤
                        cone이 <InlineMath math='S'/>와 선이나 점으로만 만난다면 나머지 두 접촉을 잇는 직선
                        둘레의 모멘트를 막을 수 없다.</li>
                    <li><em>충분조건</em>: 모든 힘과 모멘트를 <InlineMath math='S'/> 성분과 normal{" "}
                        <InlineMath math='N'/> 성분으로 나눈다. 평형 방정식도{" "}
                        <InlineMath math='S'/> 쪽과 <InlineMath math='N'/> 쪽으로 나뉜다.</li>
                    <li><InlineMath math='N'/> 쪽은 세 접촉력의 normal 성분에 대한 선형 방정식 3개다. 세 접촉이
                        한 직선 위에 있지 않으므로 항상 유일하게 풀리고, cone 제약과도 무관하다.</li>
                    <li><InlineMath math='S'/> 쪽은 <InlineMath math='S'/>가 평면 force closure라서 평면 cone
                        안에서 풀리고, 같은 closure가 합이 0인 <strong>internal force</strong>{" "}
                        <InlineMath math='\eta_i'/>도 준다. 이 internal force를 넉넉히 더하면 각 접촉의 총 힘을 공간
                        friction cone 안으로 끌어들일 수 있다. 세게 쥘수록 접선 방향 성분이 상대적으로 작아지기
                        때문이다.</li>
                </ol>}
            />
            <ForceClosureTwoFinger/>
            <T
                en={<p>
                    There are two caveats. Force closure says the cones <em>can</em> generate any wrench,
                    but not that the hand's motors are strong enough: a triangle held in force closure can still fall if the
                    fingers cannot squeeze hard enough. Since measured friction coefficients vary, a
                    reasonable measure of grasp quality is the smallest <InlineMath math='\mu'/> for which the grasp
                    is still in force closure. There is also a <strong>duality</strong> between motion and force. At any
                    contact, the number of motion equality constraints equals the number of wrench freedoms.{" "}
                    <InlineMath math='\mathsf{B}'/> constrains no motion and transmits no force;{" "}
                    <InlineMath math='\mathsf{S}'/> gives one motion constraint and one force freedom (the
                    magnitude on the sliding edge of the cone); <InlineMath math='\mathsf{R}'/> gives full motion
                    constraints and a full cone of force freedoms.
                </p>}
                ko={<p>
                    두 가지를 주의해야 한다. 첫째, force closure는 cone들이 어떤 wrench든 만들{" "}
                    <em>수 있다</em>는 뜻이지, 손의 actuator가 실제로 그 힘을 낸다는 보장은 아니다. Force closure로
                    잡은 삼각형도 손가락이 충분히 조이지 못하면 떨어진다. 둘째, friction coefficient는 측정할 때마다 값이
                    달라지므로, grasp 품질의 척도로는 force closure가 유지되는 최소{" "}
                    <InlineMath math='\mu'/>를 쓰는 것이 합리적이다. 마지막으로 운동과 힘 사이의{" "}
                    <strong>duality</strong>가 성립한다. 어느 접촉에서든 motion equality constraint의 개수와 wrench freedom의
                    개수가 같다. <InlineMath math='\mathsf{B}'/>는 운동을 제약하지 않는 대신 힘도 전달하지 못한다.{" "}
                    <InlineMath math='\mathsf{S}'/>는 motion constraint 1개에 wrench freedom 1개 (미끄러짐 반대쪽 cone
                    모서리에서 크기만 자유롭다). <InlineMath math='\mathsf{R}'/>은 운동을 전부 제약하는 대신 cone
                    내부의 모든 힘이 허용된다.
                </p>}
            />

            <T en={<h2>Manipulation</h2>} ko={<h2>Manipulation</h2>}/>
            <T
                en={<p>
                    Grasping is only one way to manipulate an object. Other examples are carrying a tray of glasses, pivoting
                    a refrigerator, and pushing a sofa. The goal is to choose robot motions or forces so that
                    the <em>object</em> moves as we want. This combines contact kinematics and friction with dynamics. For a single rigid body with twist{" "}
                    <InlineMath math='\mathcal{V}'/> and spatial inertia <InlineMath math='\mathcal{G}'/>:
                </p>}
                ko={<p>
                    Manipulation에서 잡기는 한 가지 방법일 뿐이다. 유리잔이 놓인 쟁반 나르기, 냉장고를 한쪽
                    모서리로 세워 돌리기, 소파 밀기처럼 잡지 않고 다루는 작업도 많다. 목표는{" "}
                    <em>물체</em>가 원하는 대로 움직이도록 로봇의 운동이나 힘을 고르는 것이고, 그러려면 지금까지의
                    contact kinematics와 마찰 모델을 강체 dynamics와 결합해야 한다. Twist가{" "}
                    <InlineMath math='\mathcal{V}'/>, spatial inertia가 <InlineMath math='\mathcal{G}'/>인 강체 하나의 식은
                    다음과 같다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`F_{\\mathrm{ext}} + \\sum k_i F_i = \\mathcal{G}\\dot{\\mathcal{V}} - [\\mathrm{ad}_{\\mathcal{V}}]^{\\mathrm T}\\mathcal{G}\\mathcal{V},
                \\qquad k_i \\ge 0, \\; F_i \\in WC_i`}/>
            </div>
            <T
                en={<p>
                    The solution method is a <strong>case analysis over contact modes</strong>: enumerate the
                    plausible label assignments (R/S/B per contact), and for each, check whether some contact
                    wrench inside the cones and some acceleration consistent with the mode's kinematic constraints
                    satisfy the equation. Because rigid bodies and Coulomb friction are idealizations, problems can
                    be <em>ambiguous</em> (several consistent modes) or <em>inconsistent</em> (none), but most
                    practical problems have exactly one consistent mode. When motions are slow, inertial terms drop and
                    the quasistatic balance <InlineMath math='F_{\mathrm{ext}} + \sum k_i F_i = 0'/> is enough.
                    Four examples follow.
                </p>}
                ko={<p>
                    푸는 방법은 <strong>contact mode별로 경우를 나누는 것</strong>이다. 가능한 라벨 조합(접촉마다
                    R/S/B)을 나열하고, 각 모드에 대해 cone 안의 접촉 wrench와 그 모드의 kinematic 제약에 맞는
                    가속도가 방정식을 만족할 수 있는지 확인한다. 강체와 Coulomb 마찰은 이상화된 모델이라, 가능한 모드가
                    여러 개인 <em>ambiguous</em> 문제나 하나도 없는 <em>inconsistent</em> 문제가 생길 수 있다. 그래도
                    실용적인 문제 대부분에서는 가능한 모드가 하나뿐이다.
                    움직임이 충분히 느리면 관성항을 무시하고 quasistatic balance{" "}
                    <InlineMath math='F_{\mathrm{ext}} + \sum k_i F_i = 0'/>만 보면 된다. 대표적인 예제는
                    다음 네 가지다.
                </p>}
            />
            <T
                en={<p>
                    <strong>Dynamic grasp.</strong> A block rests on two fingers, the lower with{" "}
                    <InlineMath math='\mu = 1'/>, the upper frictionless. Stationary fingers cannot hold it: the
                    wrench needed to balance gravity lies outside the composite cone, as moment labels show. Now accelerate both
                    fingers leftward with acceleration <InlineMath math='a_x'/> and require mode RR, in which the block
                    moves with the fingers. The fingers must apply{" "}
                    <InlineMath math='(0, ma_x, 0) - (0, 0, -mg)'/>. Writing the three cone-edge wrenches{" "}
                    <InlineMath math='F_1, F_2, F_3'/> and solving{" "}
                    <InlineMath math='k_1F_1 + k_2F_2 + k_3F_3 + (0,0,-mg) = (0, ma_x, 0)'/> gives three equations
                    in three unknowns; nonnegativity of all <InlineMath math='k_i'/> holds for{" "}
                    <InlineMath math='-5g \le a_x \le -g'/>. In that range inertia keeps the block pressed against the
                    fingers. This is a <strong>dynamic grasp</strong>: the block is held without form or force closure.
                </p>}
                ko={<p>
                    <strong>Dynamic grasp.</strong> 블록이 손가락 두 개 위에 얹혀 있고, 아래 손가락은{" "}
                    <InlineMath math='\mu = 1'/>, 위 손가락은 마찰이 없다. 손가락이 가만히 있으면 블록을 못
                    잡는다. 중력과 균형을 이룰 wrench가 composite cone 밖에 있기 때문이며, moment label을 그려
                    보면 알 수 있다. 이제 두 손가락을 왼쪽으로 가속도 <InlineMath math='a_x'/>로 움직이고, 블록이 손가락과
                    함께 움직이는 모드 RR을 가정한다. 손가락이 내야 할 wrench는{" "}
                    <InlineMath math='(0, ma_x, 0) - (0, 0, -mg)'/>다. Cone 모서리의 wrench를{" "}
                    <InlineMath math='F_1, F_2, F_3'/>으로 두고{" "}
                    <InlineMath math='k_1F_1 + k_2F_2 + k_3F_3 + (0,0,-mg) = (0, ma_x, 0)'/>을 세우면 미지수가 3개, 방정식이
                    3개다. 모든 <InlineMath math='k_i \ge 0'/>이 성립하는 구간은{" "}
                    <InlineMath math='-5g \le a_x \le -g'/>다. 이 범위에서는 관성력이 블록을 손가락에 눌러 주어 블록이
                    손가락과 함께 움직인다. Form closure도 force closure도 아니지만 블록이 잡혀 있는 이런 상태를{" "}
                    <strong>dynamic grasp</strong>라고 한다.
                </p>}
            />
            <T
                en={<p>
                    <strong>The meter-stick trick.</strong> Support a stick on two fingers and slide the right
                    finger inward. Quasistatic analysis determines the contact mode: the normal forces satisfy a moment balance,
                    so the finger farther from the center of mass carries less load. Its friction limit{" "}
                    <InlineMath math='\mu N'/> is smaller, so that finger slips while the more heavily loaded finger
                    sticks. The center of mass therefore always stays between the fingers, and they meet beneath it. If
                    the finger moves fast, the quasistatic assumption no longer holds and the stick can fall.
                </p>}
                ko={<p>
                    <strong>Meter-stick trick.</strong> 자를 두 손가락에 얹고 오른손가락을 안쪽으로 민다. 어느 접촉이
                    미끄러질지는 quasistatic 분석으로 알 수 있다. normal force는 moment balance를 따르므로 center of mass에서 먼
                    손가락에 무게가 덜 실리고, 마찰 한계 <InlineMath math='\mu N'/>도 그만큼 작다. 그래서 그쪽이 미끄러지고, 무게가 더 실린 쪽은 미끄러지지 않는다. 결과적으로 center of mass는 항상 두 손가락
                    사이에 있고, 두 손가락은 center of mass 밑에서 만난다. 손가락을 빨리 움직이면 quasistatic
                    가정이 깨지고, 그때는 자가 떨어질 수 있다.
                </p>}
            />
            <MeterStickTrick/>
            <T
                en={<p>
                    <strong>Stability of an assembly.</strong> Is a three-stone arch stable? Graphical methods
                    are hard to use with multiple bodies. Instead, assume the all-rolling mode (every contact R) and
                    check algebraically: do there exist <InlineMath math='k_i \ge 0'/> on all sixteen friction-cone edges
                    satisfying the three wrench-balance equations per stone, with interaction wrenches equal and
                    opposite between touching stones? That is a linear feasibility problem, solvable by linear
                    programming.
                </p>}
                ko={<p>
                    <strong>조립체의 안정성.</strong> 돌 세 개로 된 아치가 서 있을 수 있는지 판정하는 문제다. 움직일 수 있는 물체가
                    여러 개면 그림 방법을 쓰기 어렵다. 대신 모든 접촉을 R로 두고 대수적으로 확인한다. 돌마다 wrench
                    균형식 3개씩, 맞닿은 돌 사이의 상호작용 wrench는 크기가 같고 방향이 반대라는 조건 아래, 16개
                    friction cone 모서리의 계수 <InlineMath math='k_i \ge 0'/>가 존재하는지 본다. 이는 linear
                    feasibility 문제이며 linear programming으로 풀 수 있다.
                </p>}
            />
            <T
                en={<p>
                    <strong>Peg insertion.</strong> A force-controlled peg sits in two-point contact with its hole.
                    If the commanded wrench falls inside the composite cone of the contacts, the hole can balance
                    it: the peg <strong>jams</strong>. A wrench outside the cone keeps the insertion moving. And if
                    the two friction cones see each other (force closure), the contacts may resist{" "}
                    <em>any</em> wrench depending on the internal force: the peg is <strong>wedged</strong>. A good
                    insertion strategy keeps the commanded wrench outside the composite cone.
                </p>}
                ko={<p>
                    <strong>Peg insertion.</strong> Force-controlled peg가 구멍과 두 점에서 닿아 있다. 명령한 wrench가
                    접촉들의 composite cone 안에 들어가면 구멍이 그 wrench를 상쇄해 peg가 그 자리에 낀다(
                    <strong>jamming</strong>). Cone 밖의 wrench를 명령하면 삽입이 계속 진행된다. 나아가 두
                    접촉을 잇는 선분이 양쪽 friction cone 안에 있으면 (force closure) internal force에 따라 접촉이 <em>어떤</em> wrench든 버틸
                    수 있는데, 이때 peg는 <strong>wedged</strong> 상태다. 삽입을 잘하려면 명령 wrench를 composite cone 밖에
                    두어야 한다.
                </p>}
            />
        </>
    );
};

export default Chapter12;
