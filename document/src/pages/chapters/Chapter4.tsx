import {BlockMath, InlineMath} from "../../components/math/Tex";
import PlanarChain3R from "../../components/pages/chapter4/PlanarChain3R";
import PoEBuildUp from "../../components/pages/chapter4/PoEBuildUp";
import UrdfRobot from "../../components/pages/chapter4/UrdfRobot";
import Ur5Urdf from "../../components/pages/chapter4/Ur5Urdf";
import {T} from "../../libs/i18n";

// 책 예제의 screw axis 표들. KaTeX 인라인로 렌더하기엔 표가 잦아 공용 표 컴포넌트로 정리한다.
const ScrewTable = ({rows, axis}: {rows: Array<[string, string, string]>; axis?: string}) => (
    <div className="overflow-x-auto">
        <table className="table-center text-sm">
            <thead>
            <tr className="border-b border-border text-muted">
                <th className="px-4 py-1"><InlineMath math='i'/></th>
                <th className="px-4 py-1"><InlineMath math={`\\omega_{i}`}/></th>
                <th className="px-4 py-1"><InlineMath math={`v_{i}`}/></th>
            </tr>
            </thead>
            <tbody>
            {rows.map(([i, w, v]) => (
                <tr key={`${axis}-${i}`} className="border-b border-border tabular-nums">
                    <td className="px-4 py-1">{i}</td>
                    <td className="px-4 py-1"><InlineMath math={w}/></td>
                    <td className="px-4 py-1"><InlineMath math={v}/></td>
                </tr>
            ))}
            </tbody>
        </table>
    </div>
);

const Chapter4 = () => {
    return (
        <>
            <T en={<h2>Forward Kinematics</h2>} ko={<h2>Forward Kinematics</h2>}/>
            <T
                en={<p><strong>Definition</strong> : the forward kinematics of a robot is the calculation of the position
                    and orientation of its end-effector frame from the joint coordinates{" "}
                    <InlineMath math='\theta'/>. For an open chain the end-effector pose is uniquely determined by the
                    joint values.
                </p>}
                ko={<p><strong>정의</strong> : 로봇의 Forward Kinematics는 관절 좌표{" "}
                    <InlineMath math='\theta'/> 로부터 end-effector frame의 위치와 방향을 계산하는 것이다. Open Chain에서는
                    end-effector 자세가 관절 값에 의해 유일하게 결정된다.
                </p>}
            />
            <T
                en={<p>
                    For the 3R planar open chain with link lengths <InlineMath math='L_1, L_2, L_3'/>, basic
                    trigonometry gives the end-effector position <InlineMath math='(x, y)'/> and orientation{" "}
                    <InlineMath math='\phi'/> as
                </p>}
                ko={<p>
                    링크 길이가 <InlineMath math='L_1, L_2, L_3'/>인 3R 평면 Open Chain에 대해, 기본 삼각법으로
                    end-effector 위치 <InlineMath math='(x, y)'/>와 방향{" "}
                    <InlineMath math='\phi'/>를 다음과 같이 얻는다
                </p>}
            />
            <BlockMath math={`\\begin{gathered}
                x = L_1\\cos\\theta_1 + L_2\\cos(\\theta_1+\\theta_2) + L_3\\cos(\\theta_1+\\theta_2+\\theta_3) \\\\[4pt]
                y = L_1\\sin\\theta_1 + L_2\\sin(\\theta_1+\\theta_2) + L_3\\sin(\\theta_1+\\theta_2+\\theta_3) \\\\[4pt]
                \\phi = \\theta_1 + \\theta_2 + \\theta_3
                \\end{gathered}`}/>
            <T
                en={<p>
                    Drag the three joint sliders. The end-effector position <InlineMath math='(x, y)'/> and
                    orientation <InlineMath math='\phi'/> are computed from the joint values by forward kinematics.
                </p>}
                ko={<p>
                    아래 그림의 슬라이더 세 개로 관절 값을 바꿀 수 있다. Forward Kinematics는 관절 값에서 end-effector 위치{" "}
                    <InlineMath math='(x, y)'/>와 방향 <InlineMath math='\phi'/>를 계산한다.
                </p>}
            />
            <PlanarChain3R/>
            <T
                en={<p>
                    For spatial chains the trigonometry quickly becomes unmanageable, so we need a systematic method.
                    Attach a frame to each link and multiply the transforms between neighboring frames:
                </p>}
                ko={<p>
                    공간 체인에서는 삼각법만으로 풀기가 금방 복잡해지므로 체계적인 방법이 필요하다. 각 링크에
                    frame을 붙이고 이웃한 frame 사이의 변환을 차례로 곱한다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='T_{04} = T_{01}(\theta_1)\, T_{12}(\theta_2)\, T_{23}(\theta_3)\, T_{34},
\qquad T_{12} = \begin{bmatrix} \cos\theta_2 & -\sin\theta_2 & 0 & L_1 \\ \sin\theta_2 & \cos\theta_2 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix},\ \ldots'/>
            </div>
            <T
                en={<p>
                    Each <InlineMath math='T_{i-1,i}'/> depends only on <InlineMath math='\theta_i'/>, and{" "}
                    <InlineMath math='T_{34}'/> is constant. This is the basis of the{" "}
                    <strong>Denavit–Hartenberg</strong> representation. Its drawback is that it needs <InlineMath math='n'/>{" "}
                    link frames, each placed by detailed rules. The <strong>product of exponentials
                    (PoE)</strong> formula gives the same result <em>without link frames</em>. It needs only
                    the base frame, the end-effector frame, and one screw axis per joint.
                </p>}
                ko={<p>
                    각 <InlineMath math='T_{i-1,i}'/>는 <InlineMath math='\theta_i'/> 에만 의존하고,{" "}
                    <InlineMath math='T_{34}'/>는 상수다. 이 방식은{" "}
                    <strong>Denavit–Hartenberg</strong> 표현의 바탕이다. 다만 링크 frame <InlineMath math='n'/>개를
                    까다로운 규칙에 맞춰 배치해야 한다.{" "}
                    <strong>Product of Exponentials(PoE)</strong> 공식은 <em>링크 frame 없이</em> 같은 결과를
                    얻는다. base frame과 end-effector frame, 그리고 관절마다 screw axis 하나만 있으면 된다.
                </p>}
            />

            <T en={<h2>Product of Exponentials: Space Form</h2>} ko={<h2>Product of Exponentials(PoE): Space Form</h2>}/>
            <T
                en={<p>
                    In the PoE formula, each joint applies a <strong>screw motion</strong> to all the links
                    outward from it. Take the 3R planar arm as an example. Let{" "}
                    <InlineMath math='M \in SE(3)'/> be the end-effector configuration at the home position
                    (all <InlineMath math='\theta_i = 0'/>). Hold joints 1 and 2 at zero and displace only
                    joint 3: the end-effector undergoes the screw motion of joint 3's axis,
                </p>}
                ko={<p>
                    PoE 공식에서는 각 관절이 그 바깥쪽의 모든 링크를 <strong>screw motion</strong>으로
                    움직인다고 본다. 3R 평면 팔로 공식을 유도한다. home position(모든{" "}
                    <InlineMath math='\theta_i = 0'/>)에서의 end-effector configuration을{" "}
                    <InlineMath math='M \in SE(3)'/>이라 한다. 관절 1, 2를 0에 고정하고 관절 3만 움직이면
                    end-effector는 관절 3의 축을 따라 screw motion을 한다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='T_{04} = e^{[\mathcal{S}_3]\theta_3} M,
\qquad \mathcal{S}_3 = \begin{bmatrix} \omega_3 \\ v_3 \end{bmatrix} = (0,0,1,\; 0, -(L_1{+}L_2),\, 0)'/>
            </div>
            <T
                en={<p>
                    where <InlineMath math='v_3 = -\omega_3 \times q_3'/> for any point{" "}
                    <InlineMath math='q_3 = (L_1{+}L_2, 0, 0)'/> on the axis, as in
                    Chapter 3. Now let joint 2 vary too. It moves links 2 and 3 as one rigid body, so{" "}
                    <InlineMath math='T_{04} = e^{[\mathcal{S}_2]\theta_2}e^{[\mathcal{S}_3]\theta_3}M'/>.
                    Finally joint 1 moves the whole arm. By induction, for any open
                    chain of <InlineMath math='n'/> one-DoF joints,
                </p>}
                ko={<p>
                    여기서 <InlineMath math='v_3 = -\omega_3 \times q_3'/>이고{" "}
                    <InlineMath math='q_3 = (L_1{+}L_2, 0, 0)'/>처럼 축 위의 점을 아무거나 고르면 된다. 3장에서
                    twist를 구한 방법과 같다. 다음으로 관절 2도 움직인다. 관절 2는 링크 2와 3을 한 덩어리의 강체로 움직이므로{" "}
                    <InlineMath math='T_{04} = e^{[\mathcal{S}_2]\theta_2}e^{[\mathcal{S}_3]\theta_3}M'/>이다.
                    마지막으로 관절 1은 팔 전체를 돌린다. 같은 과정을 되풀이하면 1-DoF 관절{" "}
                    <InlineMath math='n'/>개로 된 모든 open chain에 대해 다음 식을 얻는다
                </p>}
            />
            <BlockMath math='T(\theta) = e^{[\mathcal{S}_1]\theta_1} e^{[\mathcal{S}_2]\theta_2} \cdots e^{[\mathcal{S}_n]\theta_n}\, M'/>
            <T
                en={<p>
                    This is the <strong>space form</strong> of the PoE formula. Every screw axis is expressed in
                    the fixed base frame and read off once, at the home position. Set target angles with
                    the sliders, then press <strong>▶</strong>. The arm starts at <InlineMath math='M'/> and
                    the product is applied one factor at a time, farthest joint first (3 → 2 → 1). The ⊙ marks
                    the axis currently in motion, and the matching factor is highlighted in
                    the formula:
                </p>}
                ko={<p>
                    이것이 PoE 공식의 <strong>Space Form</strong>이다. 모든 screw axis는 fixed base frame으로 표현하며,
                    home position에서 한 번만 읽으면 된다. 슬라이더로 목표각을 정하고
                    <strong>▶</strong>를 누르면 팔이 <InlineMath math='M'/>에서 출발하고, 곱의 인자가 가장 먼 관절부터 하나씩
                    (3 → 2 → 1) 적용된다. ⊙는 지금 움직이는 축을 나타내고, 수식에서도
                    해당 인자가 강조된다:
                </p>}
            />
            <PoEBuildUp/>
            <T
                en={<p>
                    Computing <InlineMath math='T(\theta)'/> takes three things:
                </p>}
                ko={<p>
                    <InlineMath math='T(\theta)'/>를 계산하려면 세 가지가 필요하다:
                </p>}
            />
            <T
                en={<ul className="list-disc pl-6 space-y-1">
                    <li>(a) the home configuration <InlineMath math='M \in SE(3)'/> of the end-effector;</li>
                    <li>(b) the screw axes <InlineMath math='\mathcal{S}_1, \dots, \mathcal{S}_n'/> in the base
                        frame;
                    </li>
                    <li>(c) the joint values <InlineMath math='\theta_1, \dots, \theta_n'/>.</li>
                </ul>}
                ko={<ul className="list-disc pl-6 space-y-1">
                    <li>(a) end-effector의 home configuration <InlineMath math='M \in SE(3)'/>;</li>
                    <li>(b) base frame에서의 screw axis <InlineMath math='\mathcal{S}_1, \dots, \mathcal{S}_n'/>;
                    </li>
                    <li>(c) 관절 값 <InlineMath math='\theta_1, \dots, \theta_n'/>.</li>
                </ul>}
            />
            <T
                en={<p>
                    For a <strong>revolute</strong> joint, <InlineMath math='\omega_i'/> is a unit vector along the
                    joint axis and <InlineMath math='v_i = -\omega_i \times q_i'/> with <InlineMath math='q_i'/> any
                    point on the axis. For a <strong>prismatic</strong> joint, <InlineMath math='\omega_i = 0'/> and{" "}
                    <InlineMath math='v_i'/> is the unit direction of translation. The 3R planar arm above, for
                    instance, has all axes <InlineMath math='\omega_i = (0,0,1)'/> and:
                </p>}
                ko={<p>
                    <strong>Revolute</strong> Joint에 대해, <InlineMath math='\omega_i'/>는 관절 축 방향의 단위 벡터이다.{" "}
                    <InlineMath math='v_i = -\omega_i \times q_i'/>이고, <InlineMath math='q_i'/>는 축 위의 임의의
                    점이다. <strong>Prismatic</strong> Joint에 대해서는 <InlineMath math='\omega_i = 0'/>이고{" "}
                    <InlineMath math='v_i'/>는 병진의 단위 방향이다. 예컨대 위의 3R 평면 팔은 모든 축이{" "}
                    <InlineMath math='\omega_i = (0,0,1)'/>이고 screw axis는 다음과 같다:
                </p>}
            />
            <ScrewTable axis="planar3r" rows={[
                ["1", "(0, 0, 1)", "(0, 0, 0)"],
                ["2", "(0, 0, 1)", "(0, -L_1, 0)"],
                ["3", "(0, 0, 1)", String.raw`(0, -(L_1{+}L_2), 0)`],
            ]}/>
            <T
                en={<p>
                    As a spatial example, take a 3R chain whose first axis is vertical{" "}
                    (<InlineMath math='\omega_1 = (0,0,1)'/> through the origin), second axis along{" "}
                    <InlineMath math='-\hat{\mathrm{y}}'/> through <InlineMath math='q_2 = (L_1, 0, 0)'/>, and
                    third along <InlineMath math='\hat{\mathrm{x}}'/> through{" "}
                    <InlineMath math='q_3 = (0, 0, -L_2)'/>:
                </p>}
                ko={<p>
                    공간에서 움직이는 3R 체인은 다음과 같다. 첫 축은 수직이고{" "}
                    (<InlineMath math='\omega_1 = (0,0,1)'/>, 원점 통과), 둘째 축이{" "}
                    <InlineMath math='-\hat{\mathrm{y}}'/> 방향으로 <InlineMath math='q_2 = (L_1, 0, 0)'/>를
                    지나고, 셋째 축이 <InlineMath math='\hat{\mathrm{x}}'/> 방향으로{" "}
                    <InlineMath math='q_3 = (0, 0, -L_2)'/>를 지난다:
                </p>}
            />
            <ScrewTable axis="spatial3r" rows={[
                ["1", "(0, 0, 1)", "(0, 0, 0)"],
                ["2", "(0, -1, 0)", "(0, 0, -L_1)"],
                ["3", "(1, 0, 0)", "(0, -L_2, 0)"],
            ]}/>
            <T
                en={<p>
                    The same method works for real robots. For Universal Robots' <strong>UR5</strong> at its zero position,
                    the six screw axes and <InlineMath math='M'/> are read from the arm's geometry. With{" "}
                    <InlineMath math='\theta_2 = -\pi/2,\ \theta_5 = \pi/2'/> and all other angles zero, the remaining
                    factors are <InlineMath math='e^0 = I'/> and only two exponentials are left:
                </p>}
                ko={<p>
                    실제 로봇에도 같은 방법을 쓴다. Universal Robots의 <strong>UR5</strong>를 zero position에 두면
                    screw axis 여섯 개와 <InlineMath math='M'/>을 팔의 치수에서 읽을 수 있다.{" "}
                    <InlineMath math='\theta_2 = -\pi/2,\ \theta_5 = \pi/2'/>로 두고 나머지를 0으로 하면, 다른 인자는 모두{" "}
                    <InlineMath math='e^0 = I'/>가 되어 exponential 두 개만 남는다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='T(\theta) = e^{[\mathcal{S}_1]\theta_1} \cdots e^{[\mathcal{S}_6]\theta_6} M
= e^{-[\mathcal{S}_2]\pi/2}\, e^{[\mathcal{S}_5]\pi/2}\, M
= \begin{bmatrix} 0 & -1 & 0 & 0.095 \\ 1 & 0 & 0 & 0.109 \\ 0 & 0 & 1 & 0.988 \\ 0 & 0 & 0 & 1 \end{bmatrix}'/>
            </div>
            <T
                en={<p>
                    Lengths are in meters. Compared with D–H, the PoE description is not minimal: the axes take{" "}
                    <InlineMath math='6n'/> numbers where D–H takes <InlineMath math='3n'/>. In return there are
                    no frame-placement rules to remember, and the same screw axes are used
                    in the velocity kinematics of Chapter 5.
                </p>}
                ko={<p>
                    길이 단위는 미터다. PoE는 최소 표현이 아니다. 축을 나타내는 데 수가{" "}
                    <InlineMath math='6n'/>개 필요해 D–H의 <InlineMath math='3n'/>개보다 많다. 대신
                    frame 배치 규칙을 외울 필요가 없고, 여기서 구한 screw axis를 5장의 Velocity Kinematics에서도 그대로
                    쓴다.
                </p>}
            />

            <T en={<h2>Product of Exponentials: Body Form</h2>} ko={<h2>Product of Exponentials(PoE): Body Form</h2>}/>
            <T
                en={<p>
                    The matrix identity <InlineMath math='e^{M^{-1}PM} = M^{-1}e^{P}M'/> can be rewritten as{" "}
                    <InlineMath math='e^{P}M = M e^{M^{-1}PM}'/>. Applying it repeatedly moves <InlineMath math='M'/> from
                    the right end of the product to the left, one exponential at a time:
                </p>}
                ko={<p>
                    행렬 항등식 하나 <InlineMath math='e^{M^{-1}PM} = M^{-1}e^{P}M'/>를{" "}
                    <InlineMath math='e^{P}M = M e^{M^{-1}PM}'/>로 고쳐 쓰고 반복해서 적용하면, <InlineMath math='M'/>을 곱의
                    오른쪽 끝에서 왼쪽 끝으로 exponential을 하나씩 넘겨 옮길 수 있다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\begin{aligned}
T(\theta) &= e^{[\mathcal{S}_1]\theta_1} \cdots e^{[\mathcal{S}_{n-1}]\theta_{n-1}}\, e^{[\mathcal{S}_n]\theta_n} M\\
&= e^{[\mathcal{S}_1]\theta_1} \cdots e^{[\mathcal{S}_{n-1}]\theta_{n-1}}\, M e^{M^{-1}[\mathcal{S}_n]M\,\theta_n}\\
&\;\;\vdots\\
&= M\, e^{[\mathcal{B}_1]\theta_1} \cdots e^{[\mathcal{B}_{n-1}]\theta_{n-1}} e^{[\mathcal{B}_n]\theta_n},
\qquad \mathcal{B}_i = [\mathrm{Ad}_{M^{-1}}]\,\mathcal{S}_i
\end{aligned}'/>
            </div>
            <T
                en={<p>
                    This is the <strong>body form</strong>. The same joint axes are now expressed in the
                    end-effector frame at the home position. The two forms differ in the order in which
                    the joints are applied, which you can compare with the toggle in the figure above. In the space form,{" "}
                    <InlineMath math='M'/> is transformed first by the most distal joint, moving inward; a
                    space-frame axis <InlineMath math='\mathcal{S}_i'/> is unaffected by more <em>distal</em>{" "}
                    joints. In the body form, <InlineMath math='M'/> is transformed first by the most proximal
                    joint, moving outward; a body-frame axis <InlineMath math='\mathcal{B}_i'/> is unaffected
                    by more <em>proximal</em> joints. Either way, the axes need only be read at the zero
                    position.
                </p>}
                ko={<p>
                    이것이 <strong>Body Form</strong>이다. 같은 관절 축을 home position의 end-effector frame에서
                    표현한 것이다. 두 형식은 관절을 적용하는 순서가 다르며, 위 그림의 토글로 비교할 수 있다. Space Form에서는{" "}
                    <InlineMath math='M'/>이 가장 먼 관절부터 안쪽으로 변환되며, space frame 축{" "}
                    <InlineMath math='\mathcal{S}_i'/>는 자신보다 <em>먼</em> 관절의 영향을 받지 않는다. Body
                    Form에서는 가장 가까운 관절부터 바깥쪽으로 변환되며, body frame 축{" "}
                    <InlineMath math='\mathcal{B}_i'/>는 자신보다 <em>가까운</em> 관절의 영향을 받지 않는다. 어느
                    쪽이든 축은 zero position에서 한 번만 읽으면 된다.
                </p>}
            />
            <T
                en={<p>
                    The body form is convenient for arms described from the tool side. Barrett's <strong>WAM</strong>{" "}
                    7R arm is one example. It is <em>redundant</em>: seven joints for a six-dimensional task space leave a
                    one-dimensional internal motion that can be used for obstacle avoidance. Its body-frame
                    table is simple. Among joints 2, 4, and 6, the closer an axis is to <InlineMath math='\{b\}'/>, the smaller its{" "}
                    <InlineMath math='v_i'/>:
                </p>}
                ko={<p>
                    Body Form은 툴 쪽을 기준으로 팔을 기술할 때 편리하다. Barrett의 <strong>WAM</strong> 7R 팔을
                    예로 든다. 6차원 task space에 관절이 일곱 개인 <em>redundant</em> 팔이라, 장애물 회피에 쓸 수 있는
                    1차원 internal motion이 남는다. 이 팔의 body frame 표는 간단하다. 관절 2, 4, 6을 보면{" "}
                    <InlineMath math='\{b\}'/>에 가까운 축일수록 <InlineMath math='v_i'/>가 작다:
                </p>}
            />
            <ScrewTable axis="wam" rows={[
                ["1", "(0, 0, 1)", "(0, 0, 0)"],
                ["2", "(0, 1, 0)", String.raw`(L_1{+}L_2{+}L_3,\, 0,\, 0)`],
                ["3", "(0, 0, 1)", "(0, 0, 0)"],
                ["4", "(0, 1, 0)", String.raw`(L_2{+}L_3,\, 0,\, W_1)`],
                ["5", "(0, 0, 1)", "(0, 0, 0)"],
                ["6", "(0, 1, 0)", "(L_3, 0, 0)"],
                ["7", "(0, 0, 1)", "(0, 0, 0)"],
            ]}/>

            <T en={<h2>Universal Robot Description Format (URDF)</h2>} ko={<h2>URDF (Universal Robot Description Format)</h2>}/>
            <T
                en={<p>
                    A <strong>URDF</strong> file is an XML description of a robot, widely used in robotics.
                    It lists the robot's <strong>links</strong> (each with mass, inertia, and visual/collision
                    geometry) and the <strong>joints</strong> connecting them, each giving a type (revolute,
                    prismatic, …), an axis, its parent and child links, and the transform between them.
                </p>}
                ko={<p>
                    <strong>URDF</strong>는 로봇을 XML로 기술하는 파일 형식으로, 로봇 분야에서 널리 쓰인다.
                    로봇의 <strong>링크</strong>(각각 질량·관성·visual/collision 형상을 가진다)와 이들을 잇는{" "}
                    <strong>관절</strong>을 나열하며, 각 관절은 타입(revolute, prismatic, …), 축, parent·child 링크,
                    그리고 이들 사이의 변환을 담는다.
                </p>}
            />
            <T
                en={<p>
                    A URDF describes any robot whose links and joints form a <strong>tree</strong> (links are
                    the nodes, joints the edges), which covers serial arms and robot hands but not closed
                    loops like the Stewart–Gough platform. Frame orientations are written as roll–pitch–yaw
                    angles. The file contains what forward kinematics needs (the
                    joint axes and the home configuration <InlineMath math='M'/>) and the inertial data used in
                    the dynamics of Chapter 8.
                </p>}
                ko={<p>
                    URDF로는 링크와 관절이 <strong>트리</strong>를 이루는 로봇을 기술할 수 있다. 링크가 노드, 관절이
                    edge다. serial 팔과 로봇 손은 표현할 수 있지만 Stewart–Gough 플랫폼 같은 closed loop는 표현할 수 없다. frame
                    방향은 roll–pitch–yaw 각으로 쓴다. Forward Kinematics에 필요한 관절 축과
                    home configuration <InlineMath math='M'/>, 8장의 Dynamics에서 쓸 관성 데이터가 모두 이 파일에
                    들어 있다.
                </p>}
            />
            <T
                en={<p>
                    The robot below is such a tree. The light-gray tubes are the{" "}
                    <strong>links</strong> and the dark housings with blue rings are the three{" "}
                    <strong>revolute joints</strong> (yaw at the base, pitch at the shoulder and elbow), each
                    rotating its whole subtree. The URDF next to it describes the same parent-child structure.
                </p>}
                ko={<p>
                    아래 로봇이 그런 트리다. 밝은 회색 튜브가 <strong>링크</strong>이고, 파란 링을 두른
                    어두운 하우징이 세 개의 <strong>revolute 관절</strong>(base yaw, 어깨·팔꿈치 pitch)이다. 각
                    관절은 자신에게 딸린 서브트리 전체를 회전시킨다. 함께 실은 URDF도 같은
                    부모-자식 구조를 기술한다.
                </p>}
            />
            <UrdfRobot/>
            <T
                en={<p>
                    Here is the URDF of a commercial robot, the{" "}
                    <strong>UR5</strong>. In <code>joint1</code> … <code>joint6</code>, each <code>origin</code> is
                    the fixed offset from the parent link frame to the joint frame, and each <code>axis</code> is the
                    joint's rotation direction. <InlineMath math='M'/> and <InlineMath math='\mathcal{S}_i'/> can be
                    computed from these values. The{" "}
                    <code>link</code> entries hold the masses and inertias used in Chapter 8:
                </p>}
                ko={<p>
                    다음은 상용 로봇 <strong>UR5</strong>의 URDF다.{" "}
                    <code>joint1</code> … <code>joint6</code>에서 <code>origin</code>은 부모 링크 frame에서 관절 frame까지의
                    고정 오프셋이고, <code>axis</code>는 관절의
                    회전 방향이다. 이 값들로 <InlineMath math='M'/>과 <InlineMath math='\mathcal{S}_i'/>를 계산할 수 있다.{" "}
                    <code>link</code> 항목에는 8장에서 쓸 질량과 관성이 들어 있다:
                </p>}
            />
            <Ur5Urdf/>
        </>
    )
}

export default Chapter4
