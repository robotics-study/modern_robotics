import {BlockMath, InlineMath} from "../../components/math/Tex";
import {Example, Proof, Theorem} from "../../components/math/Statement";
import Terms, {Term} from "../../components/math/Terms";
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
                    The given data are the geometry of the arm and the <InlineMath math='n'/> joint values, and the
                    unknown is one element of <InlineMath math='SE(3)'/>. The assumptions are that the links are rigid,
                    that every joint has one DoF, and that the chain is open. A universal or spherical joint is treated
                    as two or three revolute joints whose axes intersect.
                </p>}
                ko={<p>
                    주어지는 것은 팔의 형상과 관절 값 <InlineMath math='n'/>개이고, 구하는 것은{" "}
                    <InlineMath math='SE(3)'/>의 원소 하나다. 링크는 강체이고, 관절은 모두 1-DoF이며, 체인은 open
                    chain이라고 가정한다. universal 관절과 spherical 관절은 축이 한 점에서 만나는 revolute 관절 두 개
                    또는 세 개로 본다.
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
            <Terms>
                <Term math='(x, y), \phi'
                      en={<>position and orientation of the end-effector</>}
                      ko={<>end-effector의 위치와 방향</>}/>
                <Term math='L_i, \theta_i'
                      en={<>length of link <InlineMath math='i'/> and angle of joint <InlineMath math='i'/></>}
                      ko={<>링크 <InlineMath math='i'/>의 길이와 관절 <InlineMath math='i'/>의 각</>}/>
            </Terms>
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
            <Terms>
                <Term math='T_{i-1,i}'
                      en={<>pose of link frame <InlineMath math='\{i\}'/> in link frame <InlineMath math='\{i{-}1\}'/></>}
                      ko={<>링크 frame <InlineMath math='\{i{-}1\}'/>에서 본 링크 frame <InlineMath math='\{i\}'/>의 자세</>}/>
                <Term math='T_{34}'
                      en={<>constant pose of the end-effector frame in the last link frame, a translation by <InlineMath math='L_3'/> along <InlineMath math='\hat{\mathrm{x}}'/></>}
                      ko={<>마지막 링크 frame에서 본 end-effector frame의 일정한 자세. <InlineMath math='\hat{\mathrm{x}}'/> 방향으로 <InlineMath math='L_3'/>만큼의 병진</>}/>
                <Term math='\theta_i'
                      en={<>angle of joint <InlineMath math='i'/></>}
                      ko={<>관절 <InlineMath math='i'/>의 각</>}/>
                <Term math='L_1'
                      en={<>length of link 1</>}
                      ko={<>링크 1의 길이</>}/>
            </Terms>
            <T
                en={<p>
                    Each <InlineMath math='T_{i-1,i}'/> depends only on <InlineMath math='\theta_i'/>, and{" "}
                    <InlineMath math='T_{34}'/> is constant. This is the basis of the{" "}
                    <strong>Denavit–Hartenberg</strong> representation. Its drawback is that it needs <InlineMath math='n'/>{" "}
                    link frames, each placed by detailed rules. The <strong>product of exponentials
                    (PoE)</strong> formula gives the same result <em>without link frames</em>. It needs only
                    the base frame, the end-effector frame, and one screw axis per joint. The
                    section on the space form ends with the exact relation between the two.
                </p>}
                ko={<p>
                    각 <InlineMath math='T_{i-1,i}'/>는 <InlineMath math='\theta_i'/> 에만 의존하고,{" "}
                    <InlineMath math='T_{34}'/>는 상수다. 이 방식은{" "}
                    <strong>Denavit–Hartenberg</strong> 표현의 바탕이다. 다만 링크 frame <InlineMath math='n'/>개를
                    까다로운 규칙에 맞춰 배치해야 한다.{" "}
                    <strong>Product of Exponentials(PoE)</strong> 공식은 <em>링크 frame 없이</em> 같은 결과를
                    얻는다. base frame과 end-effector frame, 그리고 관절마다 screw axis 하나만 있으면 된다. 두
                    표현의 정확한 관계는 space form 절의 끝에서 유도한다.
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
            <Terms>
                <Term math='\mathcal{S}_3'
                      en={<>screw axis <InlineMath math='(\omega_3, v_3)'/> of joint 3 in the base frame</>}
                      ko={<>base frame에서 본 관절 3의 screw axis <InlineMath math='(\omega_3, v_3)'/></>}/>
                <Term math='M'
                      en={<>pose of the end-effector at the home position</>}
                      ko={<>home position에서 end-effector의 자세</>}/>
            </Terms>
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
            <Terms>
                <Term math='T(\theta)'
                      en={<>pose of the end-effector frame in the base frame</>}
                      ko={<>base frame에서 본 end-effector frame의 자세</>}/>
                <Term math='M'
                      en={<>that pose at the home position, where all <InlineMath math='\theta_i = 0'/></>}
                      ko={<>home position, 즉 모든 <InlineMath math='\theta_i = 0'/>일 때의 그 자세</>}/>
                <Term math='\mathcal{S}_i'
                      en={<>screw axis <InlineMath math='(\omega_i, v_i)'/> of joint <InlineMath math='i'/> at the home position, expressed in the base frame</>}
                      ko={<>home position에서 base frame으로 표현한 관절 <InlineMath math='i'/>의 screw axis <InlineMath math='(\omega_i, v_i)'/></>}/>
                <Term math='[\mathcal{S}_i]'
                      en={<><InlineMath math='4\times 4'/> matrix form of <InlineMath math='\mathcal{S}_i'/> from Chapter 3, with <InlineMath math='[\omega_i]'/> and <InlineMath math='v_i'/> as its upper blocks</>}
                      ko={<>3장에서 정의한 <InlineMath math='\mathcal{S}_i'/>의 <InlineMath math='4\times 4'/> 행렬 표현. 위쪽 블록이 <InlineMath math='[\omega_i]'/>와 <InlineMath math='v_i'/>다</>}/>
                <Term math='\theta_i'
                      en={<>joint value: an angle for a revolute joint, a displacement for a prismatic one</>}
                      ko={<>관절 값. revolute 관절이면 각, prismatic 관절이면 변위</>}/>
            </Terms>
            <Proof>
                <T
                    en={<p>
                        The claim is proved by moving the joints one at a time, from the tip to the base. Let{" "}
                        <InlineMath math='T_k'/> be the pose of the end-effector when joints{" "}
                        <InlineMath math='k, \dots, n'/> have their final values and joints{" "}
                        <InlineMath math='1, \dots, k-1'/> are still at zero. The claim is{" "}
                        <InlineMath math='T_k = e^{[\mathcal{S}_k]\theta_k} \cdots e^{[\mathcal{S}_n]\theta_n}M'/>.
                    </p>}
                    ko={<p>
                        관절을 끝에서 base 쪽으로 하나씩 움직이면서 증명한다. 관절 <InlineMath math='k, \dots, n'/>은 최종
                        값에 있고 관절 <InlineMath math='1, \dots, k-1'/>은 아직 0일 때 end-effector의 자세를{" "}
                        <InlineMath math='T_k'/>라 한다. 보일 것은{" "}
                        <InlineMath math='T_k = e^{[\mathcal{S}_k]\theta_k} \cdots e^{[\mathcal{S}_n]\theta_n}M'/>이다.
                    </p>}
                />
                <T
                    en={<ol className="list-decimal pl-6 space-y-1">
                        <li>
                            Start: with every joint at zero the pose is <InlineMath math='M'/>, by definition. Write{" "}
                            <InlineMath math='T_{n+1} = M'/>.
                        </li>
                        <li>
                            Step: assume the claim for <InlineMath math='T_{k+1}'/> and turn joint <InlineMath math='k'/> by{" "}
                            <InlineMath math='\theta_k'/>. Joints <InlineMath math='1, \dots, k-1'/> are at zero, so the
                            axis of joint <InlineMath math='k'/> is still where it was at the home position, and in the base
                            frame it is <InlineMath math='\mathcal{S}_k'/>.
                        </li>
                        <li>
                            Joints <InlineMath math='k+1, \dots, n'/> do not move during this step, so everything beyond
                            joint <InlineMath math='k'/> is one rigid body. By Chapter 3 a screw motion about an axis
                            expressed in the fixed frame multiplies the pose on the left:{" "}
                            <InlineMath math='T_k = e^{[\mathcal{S}_k]\theta_k}\,T_{k+1}'/>.
                        </li>
                        <li>
                            At <InlineMath math='k = 1'/> all joints have their final values and{" "}
                            <InlineMath math='T_1 = T(\theta)'/>. Since the pose depends only on the final joint values and
                            not on the order in which the joints were moved, the formula holds for every motion that ends at{" "}
                            <InlineMath math='\theta'/>.
                        </li>
                    </ol>}
                    ko={<ol className="list-decimal pl-6 space-y-1">
                        <li>
                            시작: 모든 관절이 0이면 정의에 따라 자세는 <InlineMath math='M'/>이다.{" "}
                            <InlineMath math='T_{n+1} = M'/>으로 쓴다.
                        </li>
                        <li>
                            단계: <InlineMath math='T_{k+1}'/>에 대해 성립한다고 가정하고 관절 <InlineMath math='k'/>를{" "}
                            <InlineMath math='\theta_k'/>만큼 돌린다. 관절 <InlineMath math='1, \dots, k-1'/>이 0이므로 관절{" "}
                            <InlineMath math='k'/>의 축은 home position에 있던 자리에 그대로 있고, base frame에서{" "}
                            <InlineMath math='\mathcal{S}_k'/>다.
                        </li>
                        <li>
                            이 단계에서 관절 <InlineMath math='k+1, \dots, n'/>은 움직이지 않으므로 관절{" "}
                            <InlineMath math='k'/> 바깥쪽 전체가 강체 하나다. 3장에 따르면 fixed frame에서 표현한 축을
                            따르는 screw motion은 자세의 왼쪽에 곱해진다. 즉{" "}
                            <InlineMath math='T_k = e^{[\mathcal{S}_k]\theta_k}\,T_{k+1}'/>이다.
                        </li>
                        <li>
                            <InlineMath math='k = 1'/>이면 모든 관절이 최종 값에 있고{" "}
                            <InlineMath math='T_1 = T(\theta)'/>다. 자세는 관절을 움직인 순서가 아니라 최종 관절 값에만
                            의존하므로, 이 식은 <InlineMath math='\theta'/>에서 끝나는 모든 운동에 대해 성립한다.
                        </li>
                    </ol>}
                />
            </Proof>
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
                    For a joint with zero pitch the exponential has a short form that is convenient by hand. Rotating by{" "}
                    <InlineMath math='R = e^{[\omega]\theta}'/> about an axis through <InlineMath math='q'/> means
                    shifting <InlineMath math='q'/> to the origin, rotating, and shifting back:
                </p>}
                ko={<p>
                    pitch가 0인 관절의 exponential은 손으로 계산하기 쉬운 형태로 쓸 수 있다. <InlineMath math='q'/>를
                    지나는 축 둘레의 회전 <InlineMath math='R = e^{[\omega]\theta}'/>은 <InlineMath math='q'/>를
                    원점으로 옮기고, 회전하고, 다시 되돌리는 것과 같다.
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='e^{[\mathcal{S}]\theta} = \begin{bmatrix} I & q \\ 0 & 1 \end{bmatrix}\begin{bmatrix} R & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} I & -q \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} R & (I - R)\,q \\ 0 & 1 \end{bmatrix}, \qquad \mathcal{S} = \begin{bmatrix} \omega \\ -\omega\times q \end{bmatrix}'/>
            </div>
            <Terms>
                <Term math='R'
                      en={<>rotation <InlineMath math='e^{[\omega]\theta}'/> about the direction of the axis</>}
                      ko={<>축 방향 둘레의 회전 <InlineMath math='e^{[\omega]\theta}'/></>}/>
                <Term math='q'
                      en={<>any point on the joint axis</>}
                      ko={<>관절 축 위의 임의의 점</>}/>
                <Term math='\omega'
                      en={<>unit vector along the axis</>}
                      ko={<>축 방향의 단위 벡터</>}/>
            </Terms>
            <Example title={<T en={<>the planar 3R arm with numbers</>} ko={<>숫자로 계산하는 평면 3R 팔</>}/>}>
                <T
                    en={<p>
                        Take <InlineMath math='L = (2.5, 2, 1.5)'/>, the arm of the figures, with{" "}
                        <InlineMath math='\theta = (30^\circ, 60^\circ, -90^\circ)'/>. The home pose is{" "}
                        <InlineMath math='M = (I, (6, 0, 0))'/>, and the axes pass through{" "}
                        <InlineMath math='q_1 = (0,0,0)'/>, <InlineMath math='q_2 = (2.5, 0, 0)'/>,{" "}
                        <InlineMath math='q_3 = (4.5, 0, 0)'/>. The three factors are applied from the right, and only the
                        planar position <InlineMath math='p'/> and heading <InlineMath math='\varphi'/> have to be tracked.
                    </p>}
                    ko={<p>
                        그림의 팔과 같은 <InlineMath math='L = (2.5, 2, 1.5)'/>에{" "}
                        <InlineMath math='\theta = (30^\circ, 60^\circ, -90^\circ)'/>를 준다. home 자세는{" "}
                        <InlineMath math='M = (I, (6, 0, 0))'/>이고, 축은 <InlineMath math='q_1 = (0,0,0)'/>,{" "}
                        <InlineMath math='q_2 = (2.5, 0, 0)'/>, <InlineMath math='q_3 = (4.5, 0, 0)'/>을 지난다. 인자 세
                        개를 오른쪽부터 차례로 적용하며, 평면 위의 위치 <InlineMath math='p'/>와 방향{" "}
                        <InlineMath math='\varphi'/>만 따라가면 된다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <table className="table-center text-sm">
                        <thead>
                            <tr className="border-b border-border text-muted">
                                <th className="px-3 py-1.5"><T en={<>Applied factor</>} ko={<>적용한 인자</>}/></th>
                                <th className="px-3 py-1.5"><T en={<>Computation of <InlineMath math='p'/></>} ko={<><InlineMath math='p'/>의 계산</>}/></th>
                                <th className="px-3 py-1.5"><InlineMath math='p'/></th>
                                <th className="px-3 py-1.5"><InlineMath math='\varphi'/></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><InlineMath math='M'/></td>
                                <td className="px-3 py-1.5"></td>
                                <td className="px-3 py-1.5"><InlineMath math='(6,\ 0)'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='0^\circ'/></td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><InlineMath math='e^{[\mathcal{S}_3]\theta_3}'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='q_3 + \operatorname{Rot}(-90^\circ)(1.5,\ 0)'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='(4.5,\ -1.5)'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='-90^\circ'/></td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><InlineMath math='e^{[\mathcal{S}_2]\theta_2}'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='q_2 + \operatorname{Rot}(60^\circ)(2,\ -1.5)'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='(4.799,\ 0.982)'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='-30^\circ'/></td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><InlineMath math='e^{[\mathcal{S}_1]\theta_1}'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='\operatorname{Rot}(30^\circ)(4.799,\ 0.982)'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='(3.665,\ 3.250)'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='0^\circ'/></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <T
                    en={<p>
                        The trigonometric formula at the start of the chapter gives the same: the absolute link angles are{" "}
                        <InlineMath math='30^\circ'/>, <InlineMath math='90^\circ'/> and <InlineMath math='0^\circ'/>, so{" "}
                        <InlineMath math='x = 2.5\cos 30^\circ + 0 + 1.5 = 3.665'/> and{" "}
                        <InlineMath math='y = 2.5\sin 30^\circ + 2 + 0 = 3.25'/>. The intermediate rows are poses that the
                        arm really passes through when joint 3 moves first, then joint 2, then joint 1.
                    </p>}
                    ko={<p>
                        이 장 첫머리의 삼각함수 식으로도 같은 값이 나온다. 각 링크가 x축과 이루는 각은{" "}
                        <InlineMath math='30^\circ'/>, <InlineMath math='90^\circ'/>, <InlineMath math='0^\circ'/>이므로{" "}
                        <InlineMath math='x = 2.5\cos 30^\circ + 0 + 1.5 = 3.665'/>,{" "}
                        <InlineMath math='y = 2.5\sin 30^\circ + 2 + 0 = 3.25'/>다. 중간 행은 관절 3, 관절 2, 관절 1의
                        순서로 움직일 때 팔이 실제로 거치는 자세다.
                    </p>}
                />
            </Example>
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
            <Example title={<T en={<>the spatial 3R chain with numbers</>} ko={<>숫자로 계산하는 공간 3R 체인</>}/>}>
                <T
                    en={<p>
                        Let <InlineMath math='L_1 = 1'/>, <InlineMath math='L_2 = 0.5'/>, and place the end-effector frame
                        on the third axis at the end of the second link, parallel to the base frame:{" "}
                        <InlineMath math='M = (I, (1, 0, -0.5))'/>. Turn every joint by <InlineMath math='90^\circ'/>. Each
                        step uses <InlineMath math='p \leftarrow q_i + R_i(p - q_i)'/> and{" "}
                        <InlineMath math='R \leftarrow R_i R'/>.
                    </p>}
                    ko={<p>
                        <InlineMath math='L_1 = 1'/>, <InlineMath math='L_2 = 0.5'/>로 두고, end-effector frame을 셋째 축
                        위, 둘째 링크의 끝에 base frame과 나란하게 놓는다. 즉{" "}
                        <InlineMath math='M = (I, (1, 0, -0.5))'/>이다. 모든 관절을 <InlineMath math='90^\circ'/> 돌린다.
                        단계마다 <InlineMath math='p \leftarrow q_i + R_i(p - q_i)'/>,{" "}
                        <InlineMath math='R \leftarrow R_i R'/>을 계산한다.
                    </p>}
                />
                <T
                    en={<ol className="list-decimal pl-6 space-y-1">
                        <li>
                            Joint 3 turns about <InlineMath math='\hat{\mathrm{x}}'/> through{" "}
                            <InlineMath math='q_3 = (0, 0, -0.5)'/>. The point <InlineMath math='p'/> lies on this axis and
                            stays at <InlineMath math='(1, 0, -0.5)'/>.
                        </li>
                        <li>
                            Joint 2 turns about <InlineMath math='-\hat{\mathrm{y}}'/> through{" "}
                            <InlineMath math='q_2 = (1, 0, 0)'/>. The offset <InlineMath math='p - q_2 = (0, 0, -0.5)'/>{" "}
                            becomes <InlineMath math='(0.5, 0, 0)'/>, so <InlineMath math='p = (1.5, 0, 0)'/>.
                        </li>
                        <li>
                            Joint 1 turns about <InlineMath math='\hat{\mathrm{z}}'/> through the origin and carries{" "}
                            <InlineMath math='p'/> to <InlineMath math='(0, 1.5, 0)'/>.
                        </li>
                    </ol>}
                    ko={<ol className="list-decimal pl-6 space-y-1">
                        <li>
                            관절 3은 <InlineMath math='q_3 = (0, 0, -0.5)'/>를 지나는 <InlineMath math='\hat{\mathrm{x}}'/>{" "}
                            축 둘레로 돈다. <InlineMath math='p'/>는 이 축 위에 있으므로 <InlineMath math='(1, 0, -0.5)'/>에
                            그대로 있다.
                        </li>
                        <li>
                            관절 2는 <InlineMath math='q_2 = (1, 0, 0)'/>을 지나는 <InlineMath math='-\hat{\mathrm{y}}'/> 축
                            둘레로 돈다. <InlineMath math='p - q_2 = (0, 0, -0.5)'/>는 <InlineMath math='(0.5, 0, 0)'/>이
                            되므로 <InlineMath math='p = (1.5, 0, 0)'/>이다.
                        </li>
                        <li>
                            관절 1은 원점을 지나는 <InlineMath math='\hat{\mathrm{z}}'/> 축 둘레로 돌아{" "}
                            <InlineMath math='p'/>를 <InlineMath math='(0, 1.5, 0)'/>으로 옮긴다.
                        </li>
                    </ol>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='R = \underbrace{\begin{bmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}}_{\text{joint 1}}\underbrace{\begin{bmatrix} 0 & 0 & -1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix}}_{\text{joint 2}}\underbrace{\begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & 1 & 0 \end{bmatrix}}_{\text{joint 3}} = \begin{bmatrix} 0 & 0 & 1 \\ 0 & -1 & 0 \\ 1 & 0 & 0 \end{bmatrix}, \qquad p = \begin{bmatrix} 0 \\ 1.5 \\ 0 \end{bmatrix}'/>
                </div>
                <Terms>
                    <Term math='R, p'
                          en={<>orientation and position of the end-effector frame, <InlineMath math='T(\theta) = (R, p)'/></>}
                          ko={<>end-effector frame의 방향과 위치. <InlineMath math='T(\theta) = (R, p)'/></>}/>
                    <Term math='q_i, R_i'
                          en={<>a point on axis <InlineMath math='i'/> and the rotation of joint <InlineMath math='i'/></>}
                          ko={<>축 <InlineMath math='i'/> 위의 한 점과 관절 <InlineMath math='i'/>의 회전</>}/>
                </Terms>
                <T
                    en={<p>
                        <InlineMath math='R'/> is orthogonal with determinant <InlineMath math='+1'/>, a check worth making
                        after every such computation.
                    </p>}
                    ko={<p>
                        <InlineMath math='R'/>은 직교 행렬이고 행렬식은 <InlineMath math='+1'/>이다. 이런 계산을 마칠 때마다
                        이 두 가지를 확인하는 것이 좋다.
                    </p>}
                />
            </Example>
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
            <Terms>
                <Term math='\mathcal{S}_i, \theta_i'
                      en={<>screw axis and angle of joint <InlineMath math='i'/> of the UR5</>}
                      ko={<>UR5 관절 <InlineMath math='i'/>의 screw axis와 관절각</>}/>
                <Term math='M'
                      en={<>home configuration of the UR5, given below</>}
                      ko={<>아래에 주어진 UR5의 home configuration</>}/>
            </Terms>
            <T
                en={<p>
                    The numbers come from the following dimensions of the arm (in metres):{" "}
                    <InlineMath math='H_1 = 0.089'/>, <InlineMath math='H_2 = 0.095'/>,{" "}
                    <InlineMath math='L_1 = 0.425'/>, <InlineMath math='L_2 = 0.392'/>,{" "}
                    <InlineMath math='W_1 = 0.109'/>, <InlineMath math='W_2 = 0.082'/>. At the zero position the arm is
                    stretched along <InlineMath math='\hat{\mathrm{x}}_s'/>. Each row is a direction and a point on the
                    axis read from the drawing, with <InlineMath math='v_i = -\omega_i\times q_i'/>:
                </p>}
                ko={<p>
                    이 값들은 팔의 치수 <InlineMath math='H_1 = 0.089'/>, <InlineMath math='H_2 = 0.095'/>,{" "}
                    <InlineMath math='L_1 = 0.425'/>, <InlineMath math='L_2 = 0.392'/>,{" "}
                    <InlineMath math='W_1 = 0.109'/>, <InlineMath math='W_2 = 0.082'/>(단위 m)에서 나온다. zero
                    position에서 팔은 <InlineMath math='\hat{\mathrm{x}}_s'/> 방향으로 뻗어 있다. 각 행은 도면에서 읽은
                    축의 방향과 축 위의 한 점이고, <InlineMath math='v_i = -\omega_i\times q_i'/>로 계산한다.
                </p>}
            />
            <div className="overflow-x-auto">
                <table className="table-center text-sm">
                    <thead>
                        <tr className="border-b border-border text-muted">
                            <th className="px-3 py-1.5"><InlineMath math='i'/></th>
                            <th className="px-3 py-1.5"><InlineMath math='\omega_i'/></th>
                            <th className="px-3 py-1.5"><InlineMath math='q_i'/></th>
                            <th className="px-3 py-1.5"><InlineMath math='v_i'/></th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5">1</td>
                            <td className="px-3 py-1.5"><InlineMath math='(0, 0, 1)'/></td>
                            <td className="px-3 py-1.5"><InlineMath math='(0, 0, 0)'/></td>
                            <td className="px-3 py-1.5"><InlineMath math='(0, 0, 0)'/></td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5">2</td>
                            <td className="px-3 py-1.5"><InlineMath math='(0, 1, 0)'/></td>
                            <td className="px-3 py-1.5"><InlineMath math='(0, 0, H_1)'/></td>
                            <td className="px-3 py-1.5"><InlineMath math='(-H_1, 0, 0)'/></td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5">3</td>
                            <td className="px-3 py-1.5"><InlineMath math='(0, 1, 0)'/></td>
                            <td className="px-3 py-1.5"><InlineMath math='(L_1, 0, H_1)'/></td>
                            <td className="px-3 py-1.5"><InlineMath math='(-H_1, 0, L_1)'/></td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5">4</td>
                            <td className="px-3 py-1.5"><InlineMath math='(0, 1, 0)'/></td>
                            <td className="px-3 py-1.5"><InlineMath math='(L_1{+}L_2, 0, H_1)'/></td>
                            <td className="px-3 py-1.5"><InlineMath math='(-H_1, 0, L_1{+}L_2)'/></td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5">5</td>
                            <td className="px-3 py-1.5"><InlineMath math='(0, 0, -1)'/></td>
                            <td className="px-3 py-1.5"><InlineMath math='(L_1{+}L_2, W_1, 0)'/></td>
                            <td className="px-3 py-1.5"><InlineMath math='(-W_1, L_1{+}L_2, 0)'/></td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5">6</td>
                            <td className="px-3 py-1.5"><InlineMath math='(0, 1, 0)'/></td>
                            <td className="px-3 py-1.5"><InlineMath math='(L_1{+}L_2, 0, H_1{-}H_2)'/></td>
                            <td className="px-3 py-1.5"><InlineMath math='(H_2{-}H_1, 0, L_1{+}L_2)'/></td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className="overflow-x-auto">
                <BlockMath math='M = \begin{bmatrix} -1 & 0 & 0 & L_1 + L_2 \\ 0 & 0 & 1 & W_1 + W_2 \\ 0 & 1 & 0 & H_1 - H_2 \\ 0 & 0 & 0 & 1 \end{bmatrix}'/>
            </div>
            <Terms>
                <Term math='H_1, H_2'
                      en={<>new term: height of the shoulder above the base and vertical offset of the wrist</>}
                      ko={<>새로 추가된 항. base에서 어깨까지의 높이와 손목의 수직 offset</>}/>
                <Term math='L_1, L_2'
                      en={<>lengths of the upper arm and the forearm</>}
                      ko={<>upper arm과 forearm의 길이</>}/>
                <Term math='W_1, W_2'
                      en={<>new term: lateral offsets of the wrist and of the flange</>}
                      ko={<>새로 추가된 항. 손목과 flange의 측면 offset</>}/>
            </Terms>
            <T
                en={<p>
                    The position in the result can be checked against the picture of the pose. With{" "}
                    <InlineMath math='\theta_2 = -90^\circ'/> the arm points straight up, so the wrist is at height{" "}
                    <InlineMath math='H_1 + L_1 + L_2 = 0.906'/>. Joint 5 then turns the last offsets, which leaves{" "}
                    <InlineMath math='x = H_2'/>, <InlineMath math='y = W_1'/> and{" "}
                    <InlineMath math='z = H_1 + L_1 + L_2 + W_2 = 0.988'/>.
                </p>}
                ko={<p>
                    결과의 위치는 자세를 그려 보면 확인할 수 있다. <InlineMath math='\theta_2 = -90^\circ'/>이면 팔이
                    똑바로 위를 향하므로 손목의 높이는 <InlineMath math='H_1 + L_1 + L_2 = 0.906'/>이다. 여기에 관절 5가
                    마지막 offset의 방향을 돌려 <InlineMath math='x = H_2'/>, <InlineMath math='y = W_1'/>,{" "}
                    <InlineMath math='z = H_1 + L_1 + L_2 + W_2 = 0.988'/>이 된다.
                </p>}
            />
            <T en={<h3>Relation to Denavit–Hartenberg parameters</h3>} ko={<h3>Denavit–Hartenberg parameter와의 관계</h3>}/>
            <T
                en={<p>
                    The D–H convention also starts from one frame per link, but restricts where the frames may be placed
                    so that each transform needs only four numbers. The axis <InlineMath math='\hat{\mathrm{z}}_i'/>{" "}
                    lies on joint axis <InlineMath math='i'/>, and <InlineMath math='\hat{\mathrm{x}}_{i-1}'/> lies on
                    the common perpendicular of axes <InlineMath math='i-1'/> and <InlineMath math='i'/>. Then
                </p>}
                ko={<p>
                    D–H 규약도 링크마다 frame 하나를 둔다. 다만 frame을 둘 수 있는 위치를 제한해, 변환 하나에 수 네 개만
                    있으면 되게 한다. <InlineMath math='\hat{\mathrm{z}}_i'/>는 관절 축 <InlineMath math='i'/> 위에
                    두고, <InlineMath math='\hat{\mathrm{x}}_{i-1}'/>은 축 <InlineMath math='i-1'/>과 축{" "}
                    <InlineMath math='i'/>의 공통 수선 위에 둔다. 그러면 다음과 같다.
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='T_{i-1,i} = \operatorname{Rot}(\hat{\mathrm{x}}, \alpha_{i-1})\operatorname{Trans}(\hat{\mathrm{x}}, a_{i-1})\operatorname{Trans}(\hat{\mathrm{z}}, d_i)\operatorname{Rot}(\hat{\mathrm{z}}, \phi_i)'/>
            </div>
            <Terms>
                <Term math='a_{i-1}'
                      en={<>new term: link length, the distance between axes <InlineMath math='i-1'/> and <InlineMath math='i'/> along their common perpendicular</>}
                      ko={<>새로 추가된 항. link length. 공통 수선을 따라 잰 축 <InlineMath math='i-1'/>과 <InlineMath math='i'/> 사이의 거리</>}/>
                <Term math='\alpha_{i-1}'
                      en={<>new term: link twist, the angle between the two axes about <InlineMath math='\hat{\mathrm{x}}_{i-1}'/></>}
                      ko={<>새로 추가된 항. link twist. <InlineMath math='\hat{\mathrm{x}}_{i-1}'/> 둘레로 잰 두 축 사이의 각</>}/>
                <Term math='d_i'
                      en={<>new term: link offset along <InlineMath math='\hat{\mathrm{z}}_i'/>, the joint variable of a prismatic joint</>}
                      ko={<>새로 추가된 항. link offset. <InlineMath math='\hat{\mathrm{z}}_i'/> 방향의 거리로, prismatic 관절에서는 관절 변수</>}/>
                <Term math='\phi_i'
                      en={<>new term: joint angle about <InlineMath math='\hat{\mathrm{z}}_i'/>, the joint variable of a revolute joint</>}
                      ko={<>새로 추가된 항. joint angle. <InlineMath math='\hat{\mathrm{z}}_i'/> 둘레의 각으로, revolute 관절에서는 관절 변수</>}/>
            </Terms>
            <T
                en={<p>
                    Four numbers suffice, although a general displacement has six, because the two conditions on the
                    frames (axis <InlineMath math='\hat{\mathrm{x}}_{i-1}'/> intersects axis{" "}
                    <InlineMath math='\hat{\mathrm{z}}_i'/> and is orthogonal to it) remove two freedoms. For the planar
                    3R arm the table is <InlineMath math='\alpha = 0'/> and <InlineMath math='d = 0'/> throughout,{" "}
                    <InlineMath math='a = (0, L_1, L_2)'/>, and a constant tool transform by <InlineMath math='L_3'/>.
                </p>}
                ko={<p>
                    일반적인 강체 변위에는 수가 여섯 개 필요하지만 여기서는 넷이면 된다. frame에 건 두 조건, 즉{" "}
                    <InlineMath math='\hat{\mathrm{x}}_{i-1}'/> 축이 <InlineMath math='\hat{\mathrm{z}}_i'/> 축과 만나고
                    서로 직교한다는 조건이 DoF 둘을 없애기 때문이다. 평면 3R 팔에서는 모든{" "}
                    <InlineMath math='\alpha = 0'/>, <InlineMath math='d = 0'/>이고{" "}
                    <InlineMath math='a = (0, L_1, L_2)'/>이며, 끝에 <InlineMath math='L_3'/>만큼의 일정한 tool 변환이
                    붙는다.
                </p>}
            />
            <Theorem title={<T en={<>screw axes from link frames</>} ko={<>링크 frame에서 screw axis 구하기</>}/>}>
                <T
                    en={<p>
                        Let any chain of link frames satisfy{" "}
                        <InlineMath math='T_{i-1,i}(\theta_i) = M_i\,e^{[\mathcal{A}_i]\theta_i}'/>, where{" "}
                        <InlineMath math='M_i = T_{i-1,i}(0)'/> and <InlineMath math='\mathcal{A}_i'/> is the screw axis of
                        joint <InlineMath math='i'/> expressed in frame <InlineMath math='\{i\}'/>, and let{" "}
                        <InlineMath math='M_{n+1}'/> be the constant tool transform. Then the PoE data are
                    </p>}
                    ko={<p>
                        링크 frame의 체인이 <InlineMath math='T_{i-1,i}(\theta_i) = M_i\,e^{[\mathcal{A}_i]\theta_i}'/>를
                        만족한다고 한다. <InlineMath math='M_i = T_{i-1,i}(0)'/>이고 <InlineMath math='\mathcal{A}_i'/>는
                        frame <InlineMath math='\{i\}'/>에서 표현한 관절 <InlineMath math='i'/>의 screw axis다.{" "}
                        <InlineMath math='M_{n+1}'/>은 일정한 tool 변환이다. 그러면 PoE에 필요한 값은 다음과 같다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='\mathcal{S}_i = [\mathrm{Ad}_{M_1 M_2\cdots M_i}]\,\mathcal{A}_i, \qquad M = M_1 M_2 \cdots M_n M_{n+1}'/>
                </div>
                <Terms>
                    <Term math='\mathcal{A}_i'
                          en={<>new term: axis of joint <InlineMath math='i'/> in its own link frame, <InlineMath math='(0,0,1,0,0,0)'/> for a revolute D–H joint</>}
                          ko={<>새로 추가된 항. 자기 링크 frame에서 본 관절 <InlineMath math='i'/>의 축. D–H의 revolute 관절이면 <InlineMath math='(0,0,1,0,0,0)'/></>}/>
                    <Term math='M_i'
                          en={<>new term: pose of link frame <InlineMath math='\{i\}'/> in <InlineMath math='\{i{-}1\}'/> at zero joint value</>}
                          ko={<>새로 추가된 항. 관절 값이 0일 때 <InlineMath math='\{i{-}1\}'/>에서 본 링크 frame <InlineMath math='\{i\}'/>의 자세</>}/>
                    <Term math='[\mathrm{Ad}_T]'
                          en={<>adjoint map of Chapter 3, defined by <InlineMath math='[\,[\mathrm{Ad}_T]\mathcal{S}\,] = T[\mathcal{S}]T^{-1}'/></>}
                          ko={<>3장의 adjoint map. <InlineMath math='[\,[\mathrm{Ad}_T]\mathcal{S}\,] = T[\mathcal{S}]T^{-1}'/>로 정의한다</>}/>
                </Terms>
            </Theorem>
            <Proof>
                <T
                    en={<p>
                        For any invertible <InlineMath math='N'/>, <InlineMath math='N e^{P} = e^{NPN^{-1}}N'/>, since{" "}
                        <InlineMath math='(NPN^{-1})^k = NP^kN^{-1}'/> term by term in the series. Apply this to{" "}
                        <InlineMath math='M_1 e^{[\mathcal{A}_1]\theta_1}M_2 e^{[\mathcal{A}_2]\theta_2}\cdots M_{n+1}'/>.
                        Moving <InlineMath math='M_1'/> to the right past the first exponential turns it into{" "}
                        <InlineMath math='e^{[\mathcal{S}_1]\theta_1}'/> with{" "}
                        <InlineMath math='[\mathcal{S}_1] = M_1[\mathcal{A}_1]M_1^{-1}'/>. The matrix that now meets the
                        second exponential is <InlineMath math='M_1M_2'/>, which gives{" "}
                        <InlineMath math='[\mathcal{S}_2] = M_1M_2[\mathcal{A}_2](M_1M_2)^{-1}'/>. After{" "}
                        <InlineMath math='n'/> steps every constant matrix has collected on the right as{" "}
                        <InlineMath math='M_1\cdots M_{n+1} = M'/>.
                    </p>}
                    ko={<p>
                        invertible한 <InlineMath math='N'/>에 대해 <InlineMath math='N e^{P} = e^{NPN^{-1}}N'/>이다. 급수의
                        각 항에서 <InlineMath math='(NPN^{-1})^k = NP^kN^{-1}'/>이기 때문이다. 이를{" "}
                        <InlineMath math='M_1 e^{[\mathcal{A}_1]\theta_1}M_2 e^{[\mathcal{A}_2]\theta_2}\cdots M_{n+1}'/>에
                        적용한다. <InlineMath math='M_1'/>을 첫째 exponential의 오른쪽으로 넘기면 그 인자는{" "}
                        <InlineMath math='[\mathcal{S}_1] = M_1[\mathcal{A}_1]M_1^{-1}'/>인{" "}
                        <InlineMath math='e^{[\mathcal{S}_1]\theta_1}'/>이 된다. 둘째 exponential 앞에 오는 행렬은{" "}
                        <InlineMath math='M_1M_2'/>이므로{" "}
                        <InlineMath math='[\mathcal{S}_2] = M_1M_2[\mathcal{A}_2](M_1M_2)^{-1}'/>이다.{" "}
                        <InlineMath math='n'/>번 되풀이하면 상수 행렬이 모두 오른쪽에 모여{" "}
                        <InlineMath math='M_1\cdots M_{n+1} = M'/>이 된다.
                    </p>}
                />
            </Proof>
            <T
                en={<p>
                    The two descriptions are therefore different bookkeeping for the same product. The conversion does
                    not require D–H frames. Any frame per link will do, which is how the axes are extracted from a URDF
                    file in the last section.
                </p>}
                ko={<p>
                    두 표현은 같은 곱을 다르게 정리한 것이다. 이 변환에는 D–H frame이 필요하지 않다. 링크마다 어떤
                    frame을 두어도 되고, 마지막 절에서 URDF 파일의 값으로 screw axis를 구할 때 이 점을 쓴다.
                </p>}
            />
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
            <Terms>
                <Term math='\mathcal{B}_i'
                      en={<>new term: screw axis of joint <InlineMath math='i'/> at the home position, expressed in the end-effector frame</>}
                      ko={<>새로 추가된 항. home position에서 end-effector frame으로 표현한 관절 <InlineMath math='i'/>의 screw axis</>}/>
                <Term math='M'
                      en={<>home configuration of the end-effector</>}
                      ko={<>end-effector의 home configuration</>}/>
                <Term math='\mathcal{S}_i'
                      en={<>the same axis expressed in the base frame</>}
                      ko={<>같은 축을 base frame에서 표현한 것</>}/>
                <Term math='[\mathrm{Ad}_{M^{-1}}]'
                      en={<>adjoint map that changes the frame from <InlineMath math='\{s\}'/> to <InlineMath math='\{b\}'/> at the home position</>}
                      ko={<>home position에서 <InlineMath math='\{s\}'/> 표현을 <InlineMath math='\{b\}'/> 표현으로 바꾸는 adjoint map</>}/>
            </Terms>
            <Theorem title={<T en={<>equivalence of the two forms</>} ko={<>두 형식의 동치</>}/>}>
                <T
                    en={<p>
                        For every <InlineMath math='\theta'/>,{" "}
                        <InlineMath math='e^{[\mathcal{S}_1]\theta_1}\cdots e^{[\mathcal{S}_n]\theta_n}M = M e^{[\mathcal{B}_1]\theta_1}\cdots e^{[\mathcal{B}_n]\theta_n}'/>{" "}
                        with <InlineMath math='\mathcal{B}_i = [\mathrm{Ad}_{M^{-1}}]\mathcal{S}_i'/>.
                    </p>}
                    ko={<p>
                        <InlineMath math='\mathcal{B}_i = [\mathrm{Ad}_{M^{-1}}]\mathcal{S}_i'/>이면 모든{" "}
                        <InlineMath math='\theta'/>에 대해{" "}
                        <InlineMath math='e^{[\mathcal{S}_1]\theta_1}\cdots e^{[\mathcal{S}_n]\theta_n}M = M e^{[\mathcal{B}_1]\theta_1}\cdots e^{[\mathcal{B}_n]\theta_n}'/>이다.
                    </p>}
                />
            </Theorem>
            <Proof>
                <T
                    en={<p>
                        The identity used in each line above is a property of the series. Since{" "}
                        <InlineMath math='(M^{-1}PM)^k = M^{-1}P(MM^{-1})P\cdots PM = M^{-1}P^kM'/>,
                    </p>}
                    ko={<p>
                        위의 각 줄에서 쓴 항등식은 급수의 성질이다.{" "}
                        <InlineMath math='(M^{-1}PM)^k = M^{-1}P(MM^{-1})P\cdots PM = M^{-1}P^kM'/>이므로
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='e^{M^{-1}PM} = \sum_{k=0}^{\infty}\frac{(M^{-1}PM)^k}{k!} = M^{-1}\Big(\sum_{k=0}^{\infty}\frac{P^k}{k!}\Big)M = M^{-1}e^{P}M'/>
                </div>
                <Terms>
                    <Term math='P'
                          en={<>any <InlineMath math='4\times 4'/> matrix, here <InlineMath math='[\mathcal{S}_i]\theta_i'/></>}
                          ko={<>임의의 <InlineMath math='4\times 4'/> 행렬. 여기서는 <InlineMath math='[\mathcal{S}_i]\theta_i'/></>}/>
                    <Term math='M'
                          en={<>any invertible matrix, here the home configuration</>}
                          ko={<>임의의 invertible 행렬. 여기서는 home configuration</>}/>
                </Terms>
                <T
                    en={<p>
                        With <InlineMath math='P = [\mathcal{S}_i]\theta_i'/>, the exponent becomes{" "}
                        <InlineMath math='M^{-1}[\mathcal{S}_i]M\,\theta_i'/>, and by the definition of the adjoint map{" "}
                        <InlineMath math='M^{-1}[\mathcal{S}_i]M = [\,[\mathrm{Ad}_{M^{-1}}]\mathcal{S}_i\,] = [\mathcal{B}_i]'/>.
                        The same <InlineMath math='M'/> is moved past each factor in turn, so every axis is transformed by
                        the same constant map.
                    </p>}
                    ko={<p>
                        <InlineMath math='P = [\mathcal{S}_i]\theta_i'/>이면 지수는{" "}
                        <InlineMath math='M^{-1}[\mathcal{S}_i]M\,\theta_i'/>가 되고, adjoint map의 정의에 따라{" "}
                        <InlineMath math='M^{-1}[\mathcal{S}_i]M = [\,[\mathrm{Ad}_{M^{-1}}]\mathcal{S}_i\,] = [\mathcal{B}_i]'/>다.
                        같은 <InlineMath math='M'/>이 인자를 하나씩 넘어가므로 모든 축이 같은 상수 변환을 받는다.
                    </p>}
                />
            </Proof>
            <Example title={<T en={<>the planar 3R arm in body form</>} ko={<>body form으로 쓴 평면 3R 팔</>}/>}>
                <T
                    en={<p>
                        At the home position the end-effector frame of the arm <InlineMath math='L = (2.5, 2, 1.5)'/> is at{" "}
                        <InlineMath math='(6, 0, 0)'/>. Seen from it, the axes lie at <InlineMath math='x = -6'/>,{" "}
                        <InlineMath math='-3.5'/> and <InlineMath math='-1.5'/>. With{" "}
                        <InlineMath math='v_i = -\omega_i\times q_i'/>,
                    </p>}
                    ko={<p>
                        <InlineMath math='L = (2.5, 2, 1.5)'/>인 팔의 end-effector frame은 home position에서{" "}
                        <InlineMath math='(6, 0, 0)'/>에 있다. 이 frame에서 보면 세 축은 <InlineMath math='x = -6'/>,{" "}
                        <InlineMath math='-3.5'/>, <InlineMath math='-1.5'/>에 있다.{" "}
                        <InlineMath math='v_i = -\omega_i\times q_i'/>로 계산하면
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='\mathcal{B}_1 = (0,0,1,\ 0, 6, 0), \qquad \mathcal{B}_2 = (0,0,1,\ 0, 3.5, 0), \qquad \mathcal{B}_3 = (0,0,1,\ 0, 1.5, 0)'/>
                </div>
                <Terms>
                    <Term math='\mathcal{B}_i'
                          en={<>body-frame screw axis <InlineMath math='(\omega_i, v_i)'/> of joint <InlineMath math='i'/></>}
                          ko={<>body frame에서 본 관절 <InlineMath math='i'/>의 screw axis <InlineMath math='(\omega_i, v_i)'/></>}/>
                </Terms>
                <T
                    en={<p>
                        These equal <InlineMath math='[\mathrm{Ad}_{M^{-1}}]\mathcal{S}_i'/>. For the same joint angles as
                        before,{" "}
                        <InlineMath math='M e^{[\mathcal{B}_1]\theta_1}e^{[\mathcal{B}_2]\theta_2}e^{[\mathcal{B}_3]\theta_3}'/>{" "}
                        again gives the pose <InlineMath math='(3.665, 3.250)'/> with heading <InlineMath math='0^\circ'/>.
                    </p>}
                    ko={<p>
                        이 값은 <InlineMath math='[\mathrm{Ad}_{M^{-1}}]\mathcal{S}_i'/>와 같다. 앞과 같은 관절각에서{" "}
                        <InlineMath math='M e^{[\mathcal{B}_1]\theta_1}e^{[\mathcal{B}_2]\theta_2}e^{[\mathcal{B}_3]\theta_3}'/>을
                        계산하면 이번에도 위치 <InlineMath math='(3.665, 3.250)'/>, 방향 <InlineMath math='0^\circ'/>가
                        나온다.
                    </p>}
                />
            </Example>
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
            <T
                en={<p>
                    <strong>Computation.</strong> Either form needs <InlineMath math='n'/> matrix exponentials and{" "}
                    <InlineMath math='n'/> products of homogeneous matrices. A product of two such matrices costs 27
                    multiplications for the rotation block and 9 for the translation, so a 6R arm takes{" "}
                    <InlineMath math='6 \cdot 36 = 216'/> multiplications plus one sine and one cosine per joint. The
                    cost grows linearly with <InlineMath math='n'/>. In floating point the rotation block slowly loses
                    orthogonality only if a pose is updated incrementally over many steps. Evaluating{" "}
                    <InlineMath math='T(\theta)'/> afresh from the joint values at each control cycle avoids the
                    accumulation.
                </p>}
                ko={<p>
                    <strong>계산량.</strong> 두 형식 모두 matrix exponential <InlineMath math='n'/>번과 homogeneous
                    행렬의 곱 <InlineMath math='n'/>번이 필요하다. 이런 행렬 둘을 곱하는 데는 회전 블록에 27번, 병진에
                    9번의 곱셈이 든다. 따라서 6R 팔이면 곱셈 <InlineMath math='6 \cdot 36 = 216'/>번과 관절마다 sine,
                    cosine 한 번씩이 필요하고, 비용은 <InlineMath math='n'/>에 비례한다. 부동소수점 계산에서 회전 블록이
                    직교성을 조금씩 잃는 것은 이전 자세에 작은 변환을 계속 곱해 나갈 때다. 제어 주기마다 관절 값에서{" "}
                    <InlineMath math='T(\theta)'/>를 새로 계산하면 오차가 쌓이지 않는다.
                </p>}
            />
            <T
                en={<p>
                    <strong>Errors in the model.</strong> The formula is exact for the model, and the real arm deviates
                    from it. The space form shows how: an error <InlineMath math='\delta\theta_i'/> in the zero of joint{" "}
                    <InlineMath math='i'/> replaces <InlineMath math='\theta_i'/> by{" "}
                    <InlineMath math='\theta_i + \delta\theta_i'/>, which rotates everything beyond the joint. For the
                    3R arm above, an offset of <InlineMath math='0.1^\circ'/> in joint 1 moves the tip by{" "}
                    <InlineMath math='0.00175 \cdot \sqrt{3.665^2 + 3.25^2} = 0.0085'/>, in the units of the link
                    lengths. Calibration estimates such offsets, together with corrections to{" "}
                    <InlineMath math='\mathcal{S}_i'/> and <InlineMath math='M'/>, from measured poses.
                </p>}
                ko={<p>
                    <strong>모델 오차.</strong> 이 공식은 모델에 대해 정확하지만, 실제 팔은 모델과 조금 다르다. space
                    form을 보면 오차의 영향을 알 수 있다. 관절 <InlineMath math='i'/>의 영점에 오차{" "}
                    <InlineMath math='\delta\theta_i'/>가 있으면 <InlineMath math='\theta_i'/> 대신{" "}
                    <InlineMath math='\theta_i + \delta\theta_i'/>가 들어가고, 그 관절 바깥쪽 전체가 회전한다. 위의 3R
                    팔에서 관절 1의 영점이 <InlineMath math='0.1^\circ'/> 틀리면 tip은 링크 길이와 같은 단위로{" "}
                    <InlineMath math='0.00175 \cdot \sqrt{3.665^2 + 3.25^2} = 0.0085'/>만큼 움직인다. calibration은
                    측정한 자세로 이런 영점 오차와 <InlineMath math='\mathcal{S}_i'/>, <InlineMath math='M'/>의 보정값을
                    추정한다.
                </p>}
            />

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
            <T
                en={<p>
                    The conversion is the theorem of the space-form section applied to the origin and axis fields.
                </p>}
                ko={<p>
                    변환에는 space form 절의 정리를 origin과 axis 값에 적용하면 된다.
                </p>}
            />
            <T
                en={<ol className="list-decimal pl-6 space-y-1">
                    <li>
                        Turn each origin into a matrix <InlineMath math='M_i = (R, p)'/>, where <InlineMath math='p'/>{" "}
                        is the xyz field and{" "}
                        <InlineMath math='R = \operatorname{Rot}(\hat{\mathrm{z}}, \text{yaw})\operatorname{Rot}(\hat{\mathrm{y}}, \text{pitch})\operatorname{Rot}(\hat{\mathrm{x}}, \text{roll})'/>{" "}
                        from the rpy field.
                    </li>
                    <li>
                        The axis field is given in the joint frame, so a revolute joint has{" "}
                        <InlineMath math='\mathcal{A}_i = (\text{axis}, 0)'/> and a prismatic joint{" "}
                        <InlineMath math='\mathcal{A}_i = (0, \text{axis})'/>.
                    </li>
                    <li>
                        Accumulate <InlineMath math='M_1\cdots M_i'/> from the base and map each{" "}
                        <InlineMath math='\mathcal{A}_i'/> with its adjoint to obtain{" "}
                        <InlineMath math='\mathcal{S}_i'/>. A fixed joint contributes only its matrix.
                    </li>
                    <li>
                        The product of all matrices, including the final fixed joint, is <InlineMath math='M'/>.
                    </li>
                </ol>}
                ko={<ol className="list-decimal pl-6 space-y-1">
                    <li>
                        각 origin을 행렬 <InlineMath math='M_i = (R, p)'/>로 바꾼다. <InlineMath math='p'/>는 xyz
                        값이고, rpy 값에서{" "}
                        <InlineMath math='R = \operatorname{Rot}(\hat{\mathrm{z}}, \text{yaw})\operatorname{Rot}(\hat{\mathrm{y}}, \text{pitch})\operatorname{Rot}(\hat{\mathrm{x}}, \text{roll})'/>이다.
                    </li>
                    <li>
                        axis 값은 관절 frame에서 주어지므로 revolute 관절이면{" "}
                        <InlineMath math='\mathcal{A}_i = (\text{axis}, 0)'/>, prismatic 관절이면{" "}
                        <InlineMath math='\mathcal{A}_i = (0, \text{axis})'/>다.
                    </li>
                    <li>
                        base부터 <InlineMath math='M_1\cdots M_i'/>를 차례로 곱하고, 그 adjoint로{" "}
                        <InlineMath math='\mathcal{A}_i'/>를 옮겨 <InlineMath math='\mathcal{S}_i'/>를 얻는다. fixed
                        관절은 행렬만 곱한다.
                    </li>
                    <li>
                        마지막 fixed 관절까지 모든 행렬을 곱한 것이 <InlineMath math='M'/>이다.
                    </li>
                </ol>}
            />
            <T
                en={<p>
                    Applied to the file above, this gives{" "}
                    <InlineMath math='\mathcal{S}_4 = (0, 1, 0, -0.0892, 0, 0.8173)'/> and the translation{" "}
                    <InlineMath math='(0.8173, 0.1915, -0.0055)'/> of <InlineMath math='M'/>, in agreement with the UR5
                    table up to the rounding of the dimensions there. The most frequent mistake is to read the axis
                    field as a direction in the base frame. For joint 5 the file says <InlineMath math='(0, 0, 1)'/>,
                    but the accumulated rotation turns it into <InlineMath math='(0, 0, -1)'/> in{" "}
                    <InlineMath math='\{s\}'/>.
                </p>}
                ko={<p>
                    위 파일에 이 과정을 적용하면 <InlineMath math='\mathcal{S}_4 = (0, 1, 0, -0.0892, 0, 0.8173)'/>이고{" "}
                    <InlineMath math='M'/>의 병진은 <InlineMath math='(0.8173, 0.1915, -0.0055)'/>다. 앞의 UR5 표와는
                    치수를 반올림한 만큼만 다르다. 가장 흔한 실수는 axis 값을 base frame에서 본 방향으로 읽는 것이다.
                    관절 5의 axis는 파일에 <InlineMath math='(0, 0, 1)'/>로 적혀 있지만, 앞의 회전들이 누적되어{" "}
                    <InlineMath math='\{s\}'/>에서는 <InlineMath math='(0, 0, -1)'/>이 된다.
                </p>}
            />
        </>
    )
}

export default Chapter4
