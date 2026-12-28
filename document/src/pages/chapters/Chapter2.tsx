import {BlockMath, InlineMath} from "../../components/math/Tex";
import {Example, Proof, Theorem} from "../../components/math/Statement";
import Terms, {Term} from "../../components/math/Terms";
import CoordinateExample from "../../components/pages/chapter2/CoordinateExample";
import GrublerExplorer from "../../components/pages/chapter2/GrublerExplorer";
import RigidBodyPointCount from "../../components/pages/chapter2/RigidBodyPointCount";
import RollingCoin from "../../components/pages/chapter2/RollingCoin";
import TorusCSpace3D from "../../components/pages/chapter2/TorusCSpace3D";
import WorkspaceComparison from "../../components/pages/chapter2/WorkspaceComparison";
import UniversalJoint from "../../components/pages/chapter2/UniversalJoint";
import RevoluteJoint from "../../components/pages/chapter2/RevoluteJoint";
import PrismaticJoint from "../../components/pages/chapter2/PrismaticJoint";
import HelicalJoint from "../../components/pages/chapter2/HelicalJoint";
import CylindricalJoint from "../../components/pages/chapter2/CylindricalJoint";
import SphericalJoint from "../../components/pages/chapter2/SphericalJoint";
import {T, useTr} from "../../libs/i18n";

// Table 2.1 — 관절이 주는 DoF f 와 제약 c (f + c = m).
const JOINT_TABLE: Array<{joint: string; f: number; cPlanar: string; cSpatial: number}> = [
    {joint: "Revolute (R)", f: 1, cPlanar: "2", cSpatial: 5},
    {joint: "Prismatic (P)", f: 1, cPlanar: "2", cSpatial: 5},
    {joint: "Helical (H)", f: 1, cPlanar: "–", cSpatial: 5},
    {joint: "Cylindrical (C)", f: 2, cPlanar: "–", cSpatial: 4},
    {joint: "Universal (U)", f: 2, cPlanar: "–", cSpatial: 4},
    {joint: "Spherical (S)", f: 3, cPlanar: "–", cSpatial: 3},
];

const Chapter2 = () => {
    const t = useTr();
    return (
        <>
            <T
                en={<p>
                    The most basic question one can ask about a robot is <em>where is it?</em>{" "}
                    The answer is the robot's <strong>configuration</strong>: a specification of the position of{" "}
                    <em>every</em> point of the robot. A door needs one number (the hinge angle{" "}
                    <InlineMath math='\theta'/>), a point on a plane needs two <InlineMath math='(x, y)'/>, and a
                    coin lying on a table needs three <InlineMath math='(x, y, \theta)'/>. The minimum number{" "}
                    <InlineMath math='n'/> of real-valued coordinates needed is the number of{" "}
                    <strong>degrees of freedom</strong> (DoF), and the <InlineMath math='n'/>-dimensional space of
                    all configurations is the <strong>configuration space</strong> (C-space): the robot's
                    configuration is a single point in it.
                </p>}
                ko={<p>
                    로봇에 관한 가장 기본적인 질문은 <em>지금 어디에 있는가?</em>다. 그 답이 로봇의{" "}
                    <strong>configuration</strong>이며, 로봇의 <em>모든</em> 점의 위치를 지정한 것을 말한다. 문은 숫자
                    하나(경첩 각 <InlineMath math='\theta'/>), 평면 위의 점은 둘 <InlineMath math='(x, y)'/>, 탁자
                    위에 놓인 동전은 셋 <InlineMath math='(x, y, \theta)'/>이면 된다. 필요한 실수 좌표의 최소 개수{" "}
                    <InlineMath math='n'/>이 <strong>DoF</strong>(degrees of freedom)이고, 모든 configuration이 이루는{" "}
                    <InlineMath math='n'/>차원 공간이 <strong>configuration space</strong>(C-space)다. 로봇의
                    configuration은 그 안의 한 점이다.
                </p>}
            />

            <T en={<h2>Degrees of Freedom of a Rigid Body</h2>} ko={<h2>강체의 DoF</h2>}/>
            <T
                en={<p>
                    Why three numbers for the planar coin? Pick three points{" "}
                    <InlineMath math='A, B, C'/> fixed to it. Their six coordinates would be six freedoms if the
                    points were independent. But rigidity fixes the three pairwise distances, e.g.
                </p>}
                ko={<p>
                    평면 위의 동전에는 왜 수가 세 개 필요할까? 동전에 고정된 세 점{" "}
                    <InlineMath math='A, B, C'/>를 고른다. 점들이 서로 독립이라면 좌표 여섯 개가 그대로 DoF 여섯이
                    된다. 하지만 강체라는 조건 때문에 점 사이의 세 거리가 고정된다. 예컨대
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='d(A, B) = \sqrt{(x_A - x_B)^2 + (y_A - y_B)^2} = d_{AB}'/>
            </div>
            <Terms>
                <Term math='(x_A, y_A), (x_B, y_B)'
                      en={<>coordinates of the points <InlineMath math='A'/> and <InlineMath math='B'/></>}
                      ko={<>점 <InlineMath math='A'/>, <InlineMath math='B'/>의 좌표</>}/>
                <Term math='d_{AB}'
                      en={<>constant distance between them</>}
                      ko={<>두 점 사이의 일정한 거리</>}/>
            </Terms>
            <T
                en={<p>
                    Now count. <InlineMath math='A'/> can go anywhere (<strong>+2</strong>). Given{" "}
                    <InlineMath math='A'/>, the constraint <InlineMath math='d(A,B) = d_{AB}'/> keeps{" "}
                    <InlineMath math='B'/> on a circle, so one angle <InlineMath math='\varphi_{AB}'/> suffices
                    (<strong>+1</strong>). Given <InlineMath math='A'/> and <InlineMath math='B'/>, the two
                    remaining constraints put <InlineMath math='C'/> at the intersection of two circles. That leaves
                    two discrete points, heads or tails (<strong>+0</strong>). Any further point adds two
                    coordinates and two independent constraints, so nothing changes. Try it below.
                </p>}
                ko={<p>
                    <InlineMath math='A'/>는 어디든 갈 수 있다(<strong>+2</strong>).{" "}
                    <InlineMath math='A'/>가 정해지면 제약 <InlineMath math='d(A,B) = d_{AB}'/>이{" "}
                    <InlineMath math='B'/>를 원 위에 묶어 두므로 각 하나 <InlineMath math='\varphi_{AB}'/>면
                    충분하다(<strong>+1</strong>). <InlineMath math='A'/>와 <InlineMath math='B'/>가 정해지면 남은
                    두 제약 때문에 <InlineMath math='C'/>는 두 원의 교점에 놓인다. 후보는 앞면(heads)과 뒷면(tails)에
                    해당하는 두 점뿐이다(<strong>+0</strong>). 점을 더 추가해도 좌표 둘과 독립 제약 둘이 함께 늘어나므로
                    DoF는 그대로다. 아래 그림에서 확인할 수 있다.
                </p>}
            />
            <RigidBodyPointCount/>
            <T
                en={<p>
                    This is an instance of a general rule that works for any system:
                </p>}
                ko={<p>
                    지금까지의 셈은 어떤 시스템에나 통하는 일반 규칙을 따른 것이다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\text{DoF} = (\text{sum of freedoms of the points}) - (\text{number of independent constraints})'/>
            </div>
            <T
                en={<p>
                    The same count in three dimensions gives a <strong>spatial</strong> rigid body six freedoms:{" "}
                    <InlineMath math='A'/> is free in space (+3), <InlineMath math='B'/> lies on a sphere around{" "}
                    <InlineMath math='A'/> (latitude and longitude, +2), and <InlineMath math='C'/> lies on the
                    circle where two spheres intersect (+1): <InlineMath math='3 + 2 + 1 = 6'/>. A planar body is
                    just a spatial body with the three constraints <InlineMath math='z_A = z_B = z_C = 0'/>,
                    leaving <InlineMath math='6 - 3 = 3'/>.
                </p>}
                ko={<p>
                    3차원에서 같은 방식으로 세면 <strong>공간</strong> 강체의 DoF 여섯이 나온다.{" "}
                    <InlineMath math='A'/>는 공간에서 자유롭고(+3), <InlineMath math='B'/>는{" "}
                    <InlineMath math='A'/> 중심의 구면 위에(위도와 경도, +2), <InlineMath math='C'/>는 두 구가
                    만나는 원 위(+1)에 놓이므로 <InlineMath math='3 + 2 + 1 = 6'/>이다. 평면 강체는 공간 강체에 제약
                    셋 <InlineMath math='z_A = z_B = z_C = 0'/>을 건 것이므로 <InlineMath math='6 - 3 = 3'/>이다.
                </p>}
            />
            <Theorem title={<T en={<>degrees of freedom of a rigid body</>} ko={<>강체의 DoF</>}/>}>
                <T
                    en={<p>
                        A rigid body that contains three points not on one line has three degrees of freedom in the plane
                        and six in space, however many points it has.
                    </p>}
                    ko={<p>
                        한 직선 위에 있지 않은 세 점을 포함하는 강체의 DoF는 점의 개수와 관계없이 평면에서 3, 공간에서
                        6이다.
                    </p>}
                />
            </Theorem>
            <Proof>
                <T
                    en={<p>
                        The counts for <InlineMath math='A'/>, <InlineMath math='B'/>, <InlineMath math='C'/> are given
                        above. It remains to show that a further point <InlineMath math='D'/> of a spatial body adds
                        nothing. <InlineMath math='D'/> brings three coordinates and must keep its distances to{" "}
                        <InlineMath math='A'/>, <InlineMath math='B'/> and <InlineMath math='C'/>:
                    </p>}
                    ko={<p>
                        <InlineMath math='A'/>, <InlineMath math='B'/>, <InlineMath math='C'/>에 대한 계산은 위에 있다. 이제
                        공간 강체의 다른 점 <InlineMath math='D'/>가 DoF를 늘리지 않음을 보이면 된다.{" "}
                        <InlineMath math='D'/>는 좌표 세 개를 더하고, <InlineMath math='A'/>, <InlineMath math='B'/>,{" "}
                        <InlineMath math='C'/>까지의 거리를 지켜야 한다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='\|D - A\|^2 = d_{AD}^2, \qquad \|D - B\|^2 = d_{BD}^2, \qquad \|D - C\|^2 = d_{CD}^2'/>
                </div>
                <Terms>
                    <Term math='A, B, C, D'
                          en={<>points of the body, as vectors in <InlineMath math='\mathbb{R}^3'/></>}
                          ko={<>물체의 점들. <InlineMath math='\mathbb{R}^3'/>의 벡터로 쓴다</>}/>
                    <Term math='d_{AD}, d_{BD}, d_{CD}'
                          en={<>new term: the constant distances from <InlineMath math='D'/> to <InlineMath math='A'/>, <InlineMath math='B'/>, <InlineMath math='C'/></>}
                          ko={<>새로 추가된 항. <InlineMath math='D'/>에서 <InlineMath math='A'/>, <InlineMath math='B'/>, <InlineMath math='C'/>까지의 일정한 거리</>}/>
                </Terms>
                <T
                    en={<p>
                        Subtracting the first equation from the other two removes <InlineMath math='\|D\|^2'/> and leaves
                        two linear equations, <InlineMath math='2(A-B)^{\mathsf T}D = \text{const}'/> and{" "}
                        <InlineMath math='2(A-C)^{\mathsf T}D = \text{const}'/>. Since <InlineMath math='A'/>,{" "}
                        <InlineMath math='B'/>, <InlineMath math='C'/> are not on one line, <InlineMath math='A-B'/> and{" "}
                        <InlineMath math='A-C'/> are linearly independent, and the two equations define a line perpendicular
                        to the plane <InlineMath math='ABC'/>. A line meets the sphere of the first equation in at most two
                        points, which are mirror images in the plane <InlineMath math='ABC'/>. A continuous motion cannot
                        jump from one to the other, so <InlineMath math='D'/> is determined by <InlineMath math='A'/>,{" "}
                        <InlineMath math='B'/>, <InlineMath math='C'/> and adds no freedom. The planar case is the same
                        argument with two circles.
                    </p>}
                    ko={<p>
                        둘째와 셋째 식에서 첫째 식을 빼면 <InlineMath math='\|D\|^2'/>이 없어지고 일차방정식{" "}
                        <InlineMath math='2(A-B)^{\mathsf T}D = \text{const}'/>,{" "}
                        <InlineMath math='2(A-C)^{\mathsf T}D = \text{const}'/>가 남는다. <InlineMath math='A'/>,{" "}
                        <InlineMath math='B'/>, <InlineMath math='C'/>가 한 직선 위에 없으므로 <InlineMath math='A-B'/>와{" "}
                        <InlineMath math='A-C'/>는 linearly independent이고, 두 식은 평면 <InlineMath math='ABC'/>에 수직인
                        직선 하나를 정한다. 이 직선은 첫째 식의 구와 많아야 두 점에서 만나고, 두 점은 평면{" "}
                        <InlineMath math='ABC'/>에 대해 대칭이다. 연속 운동은 한 점에서 다른 점으로 건너뛸 수 없으므로{" "}
                        <InlineMath math='D'/>는 <InlineMath math='A'/>, <InlineMath math='B'/>, <InlineMath math='C'/>로
                        정해지고 DoF를 늘리지 않는다. 평면의 경우는 구 대신 원으로 같은 논증을 하면 된다.
                    </p>}
                />
            </Proof>
            <T
                en={<p>
                    A point constrained to a circle of radius <InlineMath math='r'/> is the simplest example of
                    constraint counting: one angle <InlineMath math='\theta'/> places it, via{" "}
                    <InlineMath math='x = r \cos\theta'/>, <InlineMath math='y = r \sin\theta'/>. Drag the body
                    below to see how its position and orientation change.
                </p>}
                ko={<p>
                    제약을 세는 가장 단순한 예는 반지름 <InlineMath math='r'/>인 원 위의 점이다. 각 하나{" "}
                    <InlineMath math='\theta'/>만 알면 <InlineMath math='x = r \cos\theta'/>,{" "}
                    <InlineMath math='y = r \sin\theta'/>로 위치가 정해진다. 아래 물체를 드래그하면 위치와 방향이
                    어떻게 변하는지 볼 수 있다.
                </p>}
            />
            <CoordinateExample className="bg-surface border border-border rounded-lg h-48"/>

            <T en={<h2>Degrees of Freedom of a Robot</h2>} ko={<h2>로봇의 DoF</h2>}/>
            <T
                en={<p>
                    Every joint connects two links. A joint can be seen in two equivalent ways: as{" "}
                    <em>providing freedoms</em> (a hinge lets the door rotate) or as{" "}
                    <em>imposing constraints</em> (the hinge removes five of the door's six spatial freedoms).
                    Since a free body has <InlineMath math='m'/> freedoms (<InlineMath math='m = 3'/> planar,{" "}
                    <InlineMath math='m = 6'/> spatial), a joint with <InlineMath math='f'/> freedoms imposes{" "}
                    <InlineMath math='c = m - f'/> constraints.
                </p>}
                ko={<p>
                    관절 하나는 링크 두 개를 연결한다. 관절은 <em>DoF를 주는 것</em>으로 볼 수도 있고(경첩 덕분에
                    문이 회전한다) <em>제약을 거는 것</em>으로 볼 수도 있다(경첩은 문이
                    가진 공간 DoF 여섯 중 다섯을 없앤다). 두 관점은 동등하다. 자유로운 강체의 DoF가{" "}
                    <InlineMath math='m'/> (평면 <InlineMath math='m = 3'/>, 공간 <InlineMath math='m = 6'/>)이므로,
                    DoF <InlineMath math='f'/>를 주는 관절은 <InlineMath math='c = m - f'/>개의 제약을
                    건다.
                </p>}
            />
            <div className="flex flex-wrap justify-around">
                <RevoluteJoint/>
                <PrismaticJoint/>
                <HelicalJoint/>
                <CylindricalJoint/>
                <UniversalJoint/>
                <SphericalJoint/>
            </div>
            <div className="overflow-x-auto">
                <table className="table-center text-sm">
                    <thead>
                    <tr className="border-b border-border text-muted">
                        <th className="px-4 py-1.5">{t("Joint", "관절")}</th>
                        <th className="px-4 py-1.5"><InlineMath math='f'/> (DoF)</th>
                        <th className="px-4 py-1.5">
                            <InlineMath math='c'/> {t("planar", "평면")} (<InlineMath math='3 - f'/>)
                        </th>
                        <th className="px-4 py-1.5">
                            <InlineMath math='c'/> {t("spatial", "공간")} (<InlineMath math='6 - f'/>)
                        </th>
                    </tr>
                    </thead>
                    <tbody>
                    {JOINT_TABLE.map((r) => (
                        <tr key={r.joint} className="border-b border-border">
                            <td className="px-4 py-1.5">{r.joint}</td>
                            <td className="px-4 py-1.5 tabular-nums">{r.f}</td>
                            <td className="px-4 py-1.5 tabular-nums">{r.cPlanar}</td>
                            <td className="px-4 py-1.5 tabular-nums">{r.cSpatial}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            <T en={<h2>Grübler's Formula</h2>} ko={<h2>Grübler's Formula</h2>}/>
            <T
                en={<p>
                    Applying the counting rule to a mechanism gives a formula. Take a mechanism with{" "}
                    <InlineMath math='N'/> links (counting ground as a link) and <InlineMath math='J'/> joints
                    where joint <InlineMath math='i'/> provides <InlineMath math='f_i'/> freedoms. The moving
                    bodies contribute <InlineMath math='m(N-1)'/> freedoms, and each joint takes away{" "}
                    <InlineMath math='c_i = m - f_i'/> of them:
                </p>}
                ko={<p>
                    이 규칙을 메커니즘에 적용하면 공식이 나온다. 링크 <InlineMath math='N'/> 개(지면도 링크로 센다)와 관절{" "}
                    <InlineMath math='J'/>개로 이루어진 메커니즘을 생각한다. 관절 <InlineMath math='i'/>는 DoF{" "}
                    <InlineMath math='f_i'/>를 제공한다. 움직이는 링크들의 DoF는 모두 <InlineMath math='m(N-1)'/>이고,
                    각 관절이 그중 <InlineMath math='c_i = m - f_i'/>개를 없앤다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath
                    math='\begin{gathered} \text{DoF} \;=\; \underbrace{m(N-1)}_{\text{rigid-body freedoms}} \;-\; \underbrace{\textstyle\sum_{i=1}^{J} c_i}_{\text{joint constraints}} \\[6pt] {}= m(N-1) - \sum_{i=1}^{J}(m - f_i) \;=\; m(N-1-J) + \sum_{i=1}^{J} f_i \end{gathered}'/>
            </div>
            <Terms>
                <Term math='m'
                      en={<>freedoms of one free rigid body: 3 in the plane, 6 in space</>}
                      ko={<>자유로운 강체 하나의 DoF. 평면 3, 공간 6</>}/>
                <Term math='N, J'
                      en={<>number of links, counting ground, and number of joints</>}
                      ko={<>지면을 포함한 링크 수와 관절 수</>}/>
                <Term math='f_i, c_i'
                      en={<>freedoms and constraints of joint <InlineMath math='i'/>, with <InlineMath math='f_i + c_i = m'/></>}
                      ko={<>관절 <InlineMath math='i'/>의 DoF와 제약 수. <InlineMath math='f_i + c_i = m'/></>}/>
            </Terms>
            <T
                en={<p>
                    This is <strong>Grübler's formula</strong>. It assumes all joint constraints are{" "}
                    <em>independent</em>; when they are not, it only gives a <em>lower bound</em>.
                </p>}
                ko={<p>
                    이것이 <strong>Grübler's formula</strong>다. 이 공식은 모든 관절 제약이 <em>독립</em>이라고
                    가정한다. 독립이 아니면 DoF의 <em>lower bound</em>만 알려 준다.
                </p>}
            />
            <T
                en={<p>
                    The statement about independence can be made precise. Collect the coordinates of all moving links in
                    a vector <InlineMath math='x'/>, so <InlineMath math='x'/> has <InlineMath math='m(N-1)'/> entries,
                    and write every joint constraint as an equation. A revolute joint in the plane, for example, gives
                    the two equations that make the pin positions on both links equal.
                </p>}
                ko={<p>
                    독립이라는 조건은 다음과 같이 정확히 쓸 수 있다. 움직이는 모든 링크의 좌표를 벡터{" "}
                    <InlineMath math='x'/>로 모으면 <InlineMath math='x'/>의 성분은 <InlineMath math='m(N-1)'/>개다.
                    관절 제약도 모두 방정식으로 쓴다. 예를 들어 평면의 revolute 관절은 두 링크 위의 핀 위치가 같다는
                    방정식 두 개를 준다.
                </p>}
            />
            <Theorem title={<T en={<>Grübler's formula as a rank condition</>} ko={<>Grübler's formula와 rank</>}/>}>
                <T
                    en={<p>
                        Let the joints impose <InlineMath math='C = \sum_i c_i'/> smooth equations{" "}
                        <InlineMath math='g(x) = 0'/>, and let the matrix <InlineMath math='\partial g/\partial x'/> have
                        constant rank <InlineMath math='\rho'/> near a configuration. Then
                    </p>}
                    ko={<p>
                        관절이 매끄러운 방정식 <InlineMath math='C = \sum_i c_i'/>개, <InlineMath math='g(x) = 0'/>을 준다고
                        한다. 어떤 configuration 근처에서 행렬 <InlineMath math='\partial g/\partial x'/>의 rank가 일정한 값{" "}
                        <InlineMath math='\rho'/>이면
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='\text{DoF} = m(N-1) - \rho \;\ge\; m(N-1) - C'/>
                </div>
                <Terms>
                    <Term math='m'
                          en={<>freedoms of one free body: 3 in the plane, 6 in space</>}
                          ko={<>자유로운 강체 하나의 DoF. 평면 3, 공간 6</>}/>
                    <Term math='N'
                          en={<>number of links, counting ground</>}
                          ko={<>지면을 포함한 링크 수</>}/>
                    <Term math='C'
                          en={<>new term: total number of joint constraint equations</>}
                          ko={<>새로 추가된 항. 관절 제약 방정식의 총 개수</>}/>
                    <Term math='\rho'
                          en={<>new term: number of independent equations among them, the rank of <InlineMath math='\partial g/\partial x'/></>}
                          ko={<>새로 추가된 항. 그중 독립인 방정식의 수. <InlineMath math='\partial g/\partial x'/>의 rank</>}/>
                </Terms>
                <T
                    en={<p>
                        and Grübler's formula, the right-hand side, is exact if and only if <InlineMath math='\rho = C'/>.
                    </p>}
                    ko={<p>
                        이고, 우변인 Grübler's formula가 정확할 필요충분조건은 <InlineMath math='\rho = C'/>다.
                    </p>}
                />
            </Theorem>
            <Proof>
                <T
                    en={<p>
                        Along a motion, <InlineMath math='g(x(t)) = 0'/> gives{" "}
                        <InlineMath math='(\partial g/\partial x)\dot x = 0'/>, so the admissible velocities form the null
                        space of <InlineMath math='\partial g/\partial x'/>. By the rank–nullity theorem its dimension is{" "}
                        <InlineMath math='m(N-1) - \rho'/>. Because the rank is constant near the configuration, the
                        constant rank theorem states that the solution set of <InlineMath math='g(x) = 0'/> is locally a
                        smooth surface with this null space as its tangent space, so its dimension is the same number. A
                        matrix with <InlineMath math='C'/> rows has rank at most <InlineMath math='C'/>, which gives the
                        inequality.
                    </p>}
                    ko={<p>
                        운동을 따라 <InlineMath math='g(x(t)) = 0'/>을 미분하면{" "}
                        <InlineMath math='(\partial g/\partial x)\dot x = 0'/>이므로, 가능한 속도는{" "}
                        <InlineMath math='\partial g/\partial x'/>의 null space를 이룬다. rank–nullity theorem에 따라 그
                        차원은 <InlineMath math='m(N-1) - \rho'/>다. configuration 근처에서 rank가 일정하므로 constant rank
                        theorem에 따라 <InlineMath math='g(x) = 0'/>의 해집합은 국소적으로 이 null space를 접공간으로 갖는
                        매끄러운 곡면이고, 차원도 같다. 행이 <InlineMath math='C'/>개인 행렬의 rank는{" "}
                        <InlineMath math='C'/>를 넘지 못하므로 부등식이 나온다.
                    </p>}
                />
            </Proof>
            <Example title={<T en={<>counts by hand</>} ko={<>손으로 하는 계산</>}/>}>
                <div className="overflow-x-auto">
                    <table className="table-center text-sm">
                        <thead>
                            <tr className="border-b border-border text-muted">
                                <th className="px-3 py-1.5"><T en={<>Mechanism</>} ko={<>메커니즘</>}/></th>
                                <th className="px-3 py-1.5"><InlineMath math='m'/></th>
                                <th className="px-3 py-1.5"><InlineMath math='N'/></th>
                                <th className="px-3 py-1.5"><InlineMath math='J'/></th>
                                <th className="px-3 py-1.5"><InlineMath math='\sum f_i'/></th>
                                <th className="px-3 py-1.5"><InlineMath math='m(N-1-J) + \sum f_i'/></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><T en={<>3R serial chain</>} ko={<>3R serial chain</>}/></td>
                                <td className="px-3 py-1.5">3</td>
                                <td className="px-3 py-1.5">4</td>
                                <td className="px-3 py-1.5">3</td>
                                <td className="px-3 py-1.5">3</td>
                                <td className="px-3 py-1.5"><InlineMath math='3(0) + 3 = 3'/></td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><T en={<>four-bar linkage</>} ko={<>four-bar linkage</>}/></td>
                                <td className="px-3 py-1.5">3</td>
                                <td className="px-3 py-1.5">4</td>
                                <td className="px-3 py-1.5">4</td>
                                <td className="px-3 py-1.5">4</td>
                                <td className="px-3 py-1.5"><InlineMath math='3(-1) + 4 = 1'/></td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><T en={<>slider–crank (3R, 1P)</>} ko={<>slider–crank (3R, 1P)</>}/></td>
                                <td className="px-3 py-1.5">3</td>
                                <td className="px-3 py-1.5">4</td>
                                <td className="px-3 py-1.5">4</td>
                                <td className="px-3 py-1.5">4</td>
                                <td className="px-3 py-1.5"><InlineMath math='3(-1) + 4 = 1'/></td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><T en={<>five-bar linkage</>} ko={<>five-bar linkage</>}/></td>
                                <td className="px-3 py-1.5">3</td>
                                <td className="px-3 py-1.5">5</td>
                                <td className="px-3 py-1.5">5</td>
                                <td className="px-3 py-1.5">5</td>
                                <td className="px-3 py-1.5"><InlineMath math='3(-1) + 5 = 2'/></td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><T en={<>Stewart–Gough, six UPS legs</>} ko={<>Stewart–Gough, UPS 다리 여섯 개</>}/></td>
                                <td className="px-3 py-1.5">6</td>
                                <td className="px-3 py-1.5">14</td>
                                <td className="px-3 py-1.5">18</td>
                                <td className="px-3 py-1.5"><InlineMath math='6(2{+}1{+}3) = 36'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='6(-5) + 36 = 6'/></td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><T en={<>Stewart–Gough, six SPS legs</>} ko={<>Stewart–Gough, SPS 다리 여섯 개</>}/></td>
                                <td className="px-3 py-1.5">6</td>
                                <td className="px-3 py-1.5">14</td>
                                <td className="px-3 py-1.5">18</td>
                                <td className="px-3 py-1.5"><InlineMath math='6(3{+}1{+}3) = 42'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='6(-5) + 42 = 12'/></td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><T en={<>parallelogram with a third parallel leg</>} ko={<>평행한 다리를 하나 더한 parallelogram</>}/></td>
                                <td className="px-3 py-1.5">3</td>
                                <td className="px-3 py-1.5">5</td>
                                <td className="px-3 py-1.5">6</td>
                                <td className="px-3 py-1.5">6</td>
                                <td className="px-3 py-1.5"><InlineMath math='3(-2) + 6 = 0'/></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <T
                    en={<p>
                        For the Stewart–Gough platform, each of the six legs consists of two links, so{" "}
                        <InlineMath math='N = 6\cdot 2 + 2 = 14'/> with the platform and ground, and{" "}
                        <InlineMath math='J = 6 \cdot 3 = 18'/>. Replacing the universal joints by spherical ones adds six
                        freedoms, one spin of each leg about its own axis. They do not move the platform. A joint at which
                        three links meet has to be counted as two joints, because it imposes the constraints of two pins.
                    </p>}
                    ko={<p>
                        Stewart–Gough 플랫폼의 다리 여섯 개는 각각 링크 두 개로 되어 있다. 플랫폼과 지면을 더하면{" "}
                        <InlineMath math='N = 6\cdot 2 + 2 = 14'/>이고, <InlineMath math='J = 6 \cdot 3 = 18'/>이다.
                        universal 관절을 spherical 관절로 바꾸면 DoF가 여섯 늘어난다. 각 다리가 제 축을 중심으로 도는
                        회전이며, 플랫폼은 움직이지 않는다. 링크 셋이 한 점에서 만나는 관절은 핀 두 개만큼의 제약을 주므로
                        관절 두 개로 센다.
                    </p>}
                />
            </Example>
            <Example title={<T en={<>where the formula fails</>} ko={<>공식이 맞지 않는 경우</>}/>}>
                <T
                    en={<p>
                        The last row predicts a rigid structure, but the mechanism moves. Put the three ground pins at{" "}
                        <InlineMath math='(d_i, 0)'/> with <InlineMath math='d_1 = 0'/>, <InlineMath math='d_2 = 1'/>,{" "}
                        <InlineMath math='d_3 = 2'/>, let all legs have length <InlineMath math='L'/>, and let the coupler
                        carry its pins at the same offsets <InlineMath math='d_i'/>. Describe the coupler by the position{" "}
                        <InlineMath math='(x, y)'/> of its left pin and its angle <InlineMath math='\varphi'/>. Each leg
                        gives one equation, its length:
                    </p>}
                    ko={<p>
                        마지막 행에 따르면 움직일 수 없는 구조물이지만, 실제로는 움직인다. 지면의 핀 세 개를{" "}
                        <InlineMath math='(d_i, 0)'/>, <InlineMath math='d_1 = 0'/>, <InlineMath math='d_2 = 1'/>,{" "}
                        <InlineMath math='d_3 = 2'/>에 두고, 다리의 길이는 모두 <InlineMath math='L'/>, coupler 위의 핀
                        간격도 <InlineMath math='d_i'/>로 같다고 한다. coupler는 왼쪽 핀의 위치{" "}
                        <InlineMath math='(x, y)'/>와 각 <InlineMath math='\varphi'/>로 나타낸다. 다리마다 길이가 일정하다는
                        방정식을 하나씩 준다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='g_i(x, y, \varphi) = (x + d_i\cos\varphi - d_i)^2 + (y + d_i\sin\varphi)^2 - L^2 = 0, \qquad i = 1, 2, 3'/>
                </div>
                <Terms>
                    <Term math='g_i'
                          en={<>new term: length constraint of leg <InlineMath math='i'/></>}
                          ko={<>새로 추가된 항. 다리 <InlineMath math='i'/>의 길이 제약</>}/>
                    <Term math='(x, y), \varphi'
                          en={<>position of the coupler's left pin and angle of the coupler</>}
                          ko={<>coupler 왼쪽 핀의 위치와 coupler의 각</>}/>
                    <Term math='d_i'
                          en={<>new term: offset of pin <InlineMath math='i'/>, the same on ground and on the coupler</>}
                          ko={<>새로 추가된 항. 핀 <InlineMath math='i'/>의 간격. 지면과 coupler에서 같다</>}/>
                    <Term math='L'
                          en={<>common length of the legs</>}
                          ko={<>다리의 공통 길이</>}/>
                </Terms>
                <T
                    en={<p>
                        When the legs make an angle <InlineMath math='\alpha'/> with the ground,{" "}
                        <InlineMath math='x = L\cos\alpha'/>, <InlineMath math='y = L\sin\alpha'/> and{" "}
                        <InlineMath math='\varphi = 0'/> satisfy all three equations. Differentiating there gives one row
                        per leg:
                    </p>}
                    ko={<p>
                        다리가 지면과 각 <InlineMath math='\alpha'/>를 이루면 <InlineMath math='x = L\cos\alpha'/>,{" "}
                        <InlineMath math='y = L\sin\alpha'/>, <InlineMath math='\varphi = 0'/>이 세 식을 모두 만족한다. 이
                        점에서 미분하면 다리마다 행이 하나씩 나온다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='\frac{\partial g}{\partial(x, y, \varphi)} = 2L\begin{bmatrix} \cos\alpha & \sin\alpha & 0 \\ \cos\alpha & \sin\alpha & \sin\alpha \\ \cos\alpha & \sin\alpha & 2\sin\alpha \end{bmatrix}'/>
                </div>
                <T
                    en={<p>
                        The second row is the average of the first and the third, so the rank is 2 (for{" "}
                        <InlineMath math='\sin\alpha \ne 0'/>), and the mechanism has <InlineMath math='3 - 2 = 1'/> DoF.
                        Writing out the full system with 12 link coordinates and 12 pin equations gives rank 11 and the same
                        answer. If the middle leg is made slightly longer, the three equations become independent, and the
                        linkage locks or cannot be assembled at all. The mobility of this linkage depends on exact
                        dimensions, which is why the count, which knows only the numbers of links and joints, cannot see it.
                    </p>}
                    ko={<p>
                        둘째 행은 첫째와 셋째 행의 평균이므로 <InlineMath math='\sin\alpha \ne 0'/>일 때 rank가 2이고, DoF는{" "}
                        <InlineMath math='3 - 2 = 1'/>이다. 링크 좌표 12개와 핀 방정식 12개를 모두 써도 rank는 11이어서
                        결과가 같다. 가운데 다리를 조금 길게 만들면 세 방정식이 독립이 되어, linkage가 움직이지 않거나 아예
                        조립되지 않는다. 이 linkage가 움직이는지는 정확한 치수에 달려 있다. 링크와 관절의 개수만 쓰는
                        공식으로는 이를 알 수 없다.
                    </p>}
                />
            </Example>
            <T
                en={<p>
                    The figure repeats the count for each mechanism:
                </p>}
                ko={<p>
                    아래 그림은 메커니즘마다 이 공식을 적용한 결과다.
                </p>}
            />
            <GrublerExplorer/>
            <T
                en={<p>
                    The same count applies to real machines. The <strong>Delta robot</strong>{" "}
                    (<InlineMath math='N = 17'/>, nine revolute and twelve spherical joints) gives{" "}
                    <InlineMath math='\text{DoF} = 6(17-1-21) + 9(1) + 12(3) = 15'/>, but only three of those
                    freedoms move the end-effector platform, which stays parallel to the base. The other twelve
                    are rotations of the parallelogram-leg links about their own axes. Grübler's formula counts{" "}
                    <em>all</em> freedoms, visible at the end-effector or not.
                </p>}
                ko={<p>
                    실제 기계에도 똑같이 적용할 수 있다. <strong>Delta 로봇</strong>{" "}
                    (<InlineMath math='N = 17'/>, revolute 9개와 spherical 12개)은{" "}
                    <InlineMath math='\text{DoF} = 6(17-1-21) + 9(1) + 12(3) = 15'/>이다. 그중 항상 base와
                    평행한 end-effector 플랫폼을 움직이는 DoF는 셋뿐이다. 나머지 열둘은 평행사변형 다리의
                    링크들이 제 축을 중심으로 도는 내부 회전이다. Grübler's formula는 end-effector에 드러나지 않는 것까지{" "}
                    <em>모든</em> DoF를 센다.
                </p>}
            />

            <T en={<h2>Configuration Space: Topology and Representation</h2>} ko={<h2>Configuration Space: Topology와 Representation</h2>}/>
            <T
                en={<p>
                    Besides a dimension, a C-space also has a <strong>shape</strong>. A point on a
                    plane and a point on a sphere both have two-dimensional C-spaces, yet the plane extends
                    forever while the sphere wraps around. Two spaces are <strong>topologically equivalent</strong>{" "}
                    if one can be continuously deformed into the other without cutting or gluing: a sphere and an
                    (American) football are equivalent; a sphere and a plane are not. The basic one-dimensional
                    shapes are the circle <InlineMath math='S^1'/>, the line{" "}
                    <InlineMath math='\mathbb{E}^1 \,(\cong \mathbb{R}^1)'/>, and the closed interval{" "}
                    <InlineMath math='[a, b]'/> (an <em>open</em> interval stretches to a line, so it is
                    equivalent to <InlineMath math='\mathbb{R}^1'/>).
                </p>}
                ko={<p>
                    C-space에는 차원뿐 아니라 <strong>모양</strong>도 있다. 평면 위의 점과 구면 위의 점은
                    둘 다 2차원 C-space를 갖지만, 평면은 무한히 뻗고 구면은 한 방향으로
                    계속 가면 제자리로 돌아온다. 한 공간을 자르거나 붙이지
                    않고 연속 변형만으로 다른 공간으로 만들 수 있으면 두 공간은{" "}
                    <strong>topologically equivalent</strong>다. 구와 미식축구공은 동치지만 구와 평면은 아니다. 1차원의
                    기본 모양은 원 <InlineMath math='S^1'/>, 직선{" "}
                    <InlineMath math='\mathbb{E}^1 \,(\cong \mathbb{R}^1)'/>, 닫힌 구간{" "}
                    <InlineMath math='[a, b]'/>이다 (<em>열린</em> 구간은 늘이면 직선이 되므로{" "}
                    <InlineMath math='\mathbb{R}^1'/>과 동치다).
                </p>}
            />
            <T
                en={<p>
                    Many C-spaces are <strong>Cartesian products</strong> of simpler ones, and the factors can be
                    read off the mechanism: a planar rigid body has C-space{" "}
                    <InlineMath math='\mathbb{R}^2 \times S^1'/>; a PR arm,{" "}
                    <InlineMath math='\mathbb{R}^1 \times S^1'/>; a spatial rigid body,{" "}
                    <InlineMath math='\mathbb{R}^3 \times S^2 \times S^1'/> (position, direction, roll: the{" "}
                    <InlineMath math='3+2+1'/> count again); and a 2R arm,{" "}
                    <InlineMath math='S^1 \times S^1 = T^2'/>. That last one is a <strong>torus</strong> and differs from
                    the sphere <InlineMath math='S^2'/>. (The orientation factor{" "}
                    <InlineMath math='S^2 \times S^1'/> follows the book and counts dimensions correctly, but the space
                    of orientations, <InlineMath math='SO(3)'/> in Chapter 3, is not globally that product.) The figure
                    below plots the two joint angles as a point on the torus.
                </p>}
                ko={<p>
                    많은 C-space는 더 단순한 공간들의 <strong>Cartesian product</strong>이고, 메커니즘을 보면 어떤 공간들의 곱인지
                    알 수 있다. 평면 강체는 <InlineMath math='\mathbb{R}^2 \times S^1'/>, PR 팔은{" "}
                    <InlineMath math='\mathbb{R}^1 \times S^1'/>, 공간 강체는{" "}
                    <InlineMath math='\mathbb{R}^3 \times S^2 \times S^1'/> (위치, 방향, 롤. 앞의{" "}
                    <InlineMath math='3+2+1'/> 셈과 같다)이다. 2R 팔은 <InlineMath math='S^1 \times S^1 = T^2'/>,
                    곧 <strong>torus</strong>이며 구면 <InlineMath math='S^2'/>와는 다르다. (방향을{" "}
                    <InlineMath math='S^2 \times S^1'/>로 쓴 것은 책의 표기다. 차원은 맞지만, 방향 공간
                    전체, 곧 3장의 <InlineMath math='SO(3)'/>는 이 곱공간과 topology가 같지 않다.) 아래 그림은 두 관절각을
                    torus 위의 한 점으로 나타낸다.
                </p>}
            />
            <TorusCSpace3D/>
            <div className="overflow-x-auto">
                <table className="table-center text-sm">
                    <thead>
                        <tr className="border-b border-border text-muted">
                            <th className="px-3 py-1.5"><T en={<>Robot</>} ko={<>로봇</>}/></th>
                            <th className="px-3 py-1.5"><T en={<>C-space</>} ko={<>C-space</>}/></th>
                            <th className="px-3 py-1.5"><T en={<>Dimension</>} ko={<>차원</>}/></th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><T en={<>point on a plane</>} ko={<>평면 위의 점</>}/></td>
                            <td className="px-3 py-1.5"><InlineMath math='\mathbb{R}^2'/></td>
                            <td className="px-3 py-1.5">2</td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><T en={<>pointer or spherical pendulum</>} ko={<>spherical pendulum</>}/></td>
                            <td className="px-3 py-1.5"><InlineMath math='S^2'/></td>
                            <td className="px-3 py-1.5">2</td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><T en={<>2R arm without joint limits</>} ko={<>관절 한계가 없는 2R 팔</>}/></td>
                            <td className="px-3 py-1.5"><InlineMath math='T^2 = S^1 \times S^1'/></td>
                            <td className="px-3 py-1.5">2</td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><T en={<>2R arm with joint limits</>} ko={<>관절 한계가 있는 2R 팔</>}/></td>
                            <td className="px-3 py-1.5"><InlineMath math='[a_1, b_1] \times [a_2, b_2]'/></td>
                            <td className="px-3 py-1.5">2</td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><T en={<>rotating knob that also slides</>} ko={<>돌면서 밀리는 손잡이</>}/></td>
                            <td className="px-3 py-1.5"><InlineMath math='\mathbb{R}^1 \times S^1'/></td>
                            <td className="px-3 py-1.5">2</td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><T en={<>car chassis carrying a 2R arm</>} ko={<>2R 팔을 단 자동차 차체</>}/></td>
                            <td className="px-3 py-1.5"><InlineMath math='\mathbb{R}^2 \times S^1 \times T^2'/></td>
                            <td className="px-3 py-1.5">5</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <T
                en={<p>
                    The first five rows have the same dimension and pairwise different topologies. The difference has
                    practical consequences. On the torus, two configurations are joined by several different straight
                    segments in the joint angles, since each joint can go either way around; with joint limits only one
                    of them remains. A planner that treats the torus as a square misses the short motion across the
                    edge.
                </p>}
                ko={<p>
                    처음 다섯 행은 차원이 같지만 topology가 모두 다르다. 이 차이는 실제 계산에 영향을 준다. torus에서는
                    각 관절이 어느 쪽으로든 돌 수 있으므로 두 configuration을 잇는 관절각의 직선 경로가 여러 개다. 관절
                    한계가 있으면 그중 하나만 남는다. torus를 정사각형으로만 다루는 planner는 변을 넘어가는 짧은 경로를
                    놓친다.
                </p>}
            />
            <T
                en={<p>
                    To compute we must <strong>represent</strong> the space with real numbers, and the shape
                    limits the options. An <strong>explicit parametrization</strong> uses{" "}
                    <InlineMath math='n'/> coordinates, like latitude and longitude on a sphere. Its drawback is{" "}
                    <strong>singularities of the representation</strong>. Walk at constant speed near the North
                    Pole and your longitude can change very fast, even though the sphere itself looks the same
                    everywhere. The singularity comes from the coordinates, not the space. One fix is an{" "}
                    <strong>atlas</strong> of overlapping charts, switching charts before a singularity is
                    reached. The cost is having to keep track of the charts.
                </p>}
                ko={<p>
                    계산을 하려면 공간을 실수들로 <strong>표현</strong>해야 하고, 가능한 표현은 공간의 모양에 따라 다르다.{" "}
                    <strong>explicit parametrization</strong>은 좌표를 <InlineMath math='n'/>개만 쓴다. 구면의
                    위도·경도가 그 예다. 단점은 <strong>singularity of the representation</strong>이 생긴다는 것이다. 북극 근처에서는 일정한
                    속력으로 걸어도 경도가 급격히 변할 수 있다. 구면 자체는 어디서나 똑같이 생겼으므로, 이 singularity는
                    공간이 아니라 좌표 때문에 생긴다. 한 가지 해결책은 서로 겹치는 chart들로 <strong>atlas</strong>를
                    만들어 singularity에 닿기 전에 chart를 바꾸는 것이다. 대신 지금 어느 chart를 쓰는지 계속 관리해야 한다.
                </p>}
            />
            <Example title={<T en={<>the singularity of latitude and longitude</>} ko={<>위도와 경도의 singularity</>}/>}>
                <T
                    en={<p>
                        Write a point of the unit sphere with latitude <InlineMath math='\phi'/> and longitude{" "}
                        <InlineMath math='\lambda'/>. Differentiating gives the speed on the sphere in terms of the
                        coordinate rates:
                    </p>}
                    ko={<p>
                        단위 구면 위의 점을 위도 <InlineMath math='\phi'/>와 경도 <InlineMath math='\lambda'/>로 쓴다. 이를
                        미분하면 구면 위의 속력을 좌표의 변화율로 나타낼 수 있다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='p = \begin{bmatrix} \cos\phi\cos\lambda \\ \cos\phi\sin\lambda \\ \sin\phi \end{bmatrix} \quad\Longrightarrow\quad \|\dot p\|^2 = \dot\phi^2 + \cos^2\!\phi\;\dot\lambda^2'/>
                </div>
                <Terms>
                    <Term math='p'
                          en={<>point on the unit sphere</>}
                          ko={<>단위 구면 위의 점</>}/>
                    <Term math='\phi, \lambda'
                          en={<>new term: latitude and longitude</>}
                          ko={<>새로 추가된 항. 위도와 경도</>}/>
                </Terms>
                <T
                    en={<p>
                        Moving east at unit speed means <InlineMath math='\dot\phi = 0'/> and{" "}
                        <InlineMath math='\dot\lambda = 1/\cos\phi'/>. The longitude rate is 1 at the equator, 2 at latitude{" "}
                        <InlineMath math='60^\circ'/>, 57.3 at <InlineMath math='89^\circ'/>, and unbounded at the pole,
                        although the motion on the sphere is the same in every case. At the pole itself every value of{" "}
                        <InlineMath math='\lambda'/> describes the same point.
                    </p>}
                    ko={<p>
                        단위 속력으로 동쪽으로 가면 <InlineMath math='\dot\phi = 0'/>,{" "}
                        <InlineMath math='\dot\lambda = 1/\cos\phi'/>다. 경도의 변화율은 적도에서 1, 위도{" "}
                        <InlineMath math='60^\circ'/>에서 2, <InlineMath math='89^\circ'/>에서 57.3이고 극에서는 한없이
                        커진다. 구면 위의 운동은 어느 경우에나 같다. 극에서는 모든 <InlineMath math='\lambda'/>가 같은 점을
                        나타낸다.
                    </p>}
                />
            </Example>
            <T
                en={<p>
                    No other choice of two coordinates removes the problem. A single pair of coordinates without
                    singularities would be a continuous one-to-one map, with continuous inverse, from the sphere onto an
                    open region of the plane. The sphere is closed and bounded, and such a map preserves this property,
                    but no nonempty open region of the plane is closed and bounded.
                </p>}
                ko={<p>
                    좌표 두 개를 다르게 골라도 이 문제는 없어지지 않는다. singularity가 없는 좌표 한 쌍이 있다면, 그것은
                    구면에서 평면의 열린 영역으로 가는 연속 일대일 대응이고 역함수도 연속이다. 구면은 닫혀 있고 유계이며
                    이런 대응은 그 성질을 보존한다. 그러나 비어 있지 않으면서 닫혀 있고 유계인 평면의 열린 영역은 없다.
                </p>}
            />
            <T
                en={<p>
                    The other fix, used in these notes, is an <strong>implicit representation</strong>:
                    embed the space in a higher-dimensional Euclidean space and impose constraints, like the unit
                    sphere as <InlineMath math='(x, y, z)'/> with{" "}
                    <InlineMath math='x^2 + y^2 + z^2 = 1'/>. It takes more numbers, but it has no singularities and
                    a single representation covers the whole space. For closed chains, the loop-closure equations
                    already are an implicit representation. The main example comes in Chapter 3: the{" "}
                    <strong>rotation matrix</strong> represents the three orientation freedoms with nine
                    numbers and six constraints.
                </p>}
                ko={<p>
                    다른 해결책은 <strong>implicit representation</strong>이고, 이 노트에서는 이쪽을 쓴다. 공간을 더 높은 차원의
                    유클리드 공간에 넣고 제약을 거는 방법이다. 예를 들어 단위 구면을 <InlineMath math='(x, y, z)'/>와{" "}
                    <InlineMath math='x^2 + y^2 + z^2 = 1'/>로 나타낸다. 숫자는 늘지만 singularity가 없고,
                    표현 하나로 공간 전체를 다룰 수 있다. closed chain에서는 loop-closure equation이 그대로
                    implicit representation이 된다. 대표적인 예가 3장에 나오는 <strong>회전 행렬</strong>이다. 방향 DoF 셋을
                    수 아홉 개와 제약 여섯 개로 나타낸다.
                </p>}
            />
            <div className="overflow-x-auto">
                <table className="table-center text-sm">
                    <thead>
                        <tr className="border-b border-border text-muted">
                            <th className="px-3 py-1.5"></th>
                            <th className="px-3 py-1.5">explicit parametrization</th>
                            <th className="px-3 py-1.5">implicit representation</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><T en={<>Numbers stored</>} ko={<>저장하는 수</>}/></td>
                            <td className="px-3 py-1.5"><T en={<><InlineMath math='n'/></>} ko={<><InlineMath math='n'/></>}/></td>
                            <td className="px-3 py-1.5"><T en={<>more than <InlineMath math='n'/>, with constraints</>} ko={<><InlineMath math='n'/>보다 많고 제약이 붙는다</>}/></td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><T en={<>Singularities of the representation</>} ko={<>Singularity of the representation</>}/></td>
                            <td className="px-3 py-1.5"><T en={<>unavoidable on spaces such as <InlineMath math='S^2'/> and <InlineMath math='SO(3)'/></>} ko={<><InlineMath math='S^2'/>, <InlineMath math='SO(3)'/> 같은 공간에서는 피할 수 없다</>}/></td>
                            <td className="px-3 py-1.5"><T en={<>none</>} ko={<>없다</>}/></td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><T en={<>Velocity</>} ko={<>속도</>}/></td>
                            <td className="px-3 py-1.5"><T en={<><InlineMath math='\dot q \in \mathbb{R}^n'/>, any value</>} ko={<><InlineMath math='\dot q \in \mathbb{R}^n'/>, 어떤 값이든 된다</>}/></td>
                            <td className="px-3 py-1.5"><T en={<>must be tangent to the constraint surface</>} ko={<>제약 곡면에 접해야 한다</>}/></td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><T en={<>Numerical integration</>} ko={<>수치 적분</>}/></td>
                            <td className="px-3 py-1.5"><T en={<>stays on the space, fails near singularities</>} ko={<>공간을 벗어나지 않지만 singularity 근처에서 실패한다</>}/></td>
                            <td className="px-3 py-1.5"><T en={<>drifts off the constraint, needs correction</>} ko={<>제약에서 벗어나므로 보정이 필요하다</>}/></td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <T
                en={<p>
                    The last row has a simple example. A point on the unit circle rotating at 1 rad/s satisfies{" "}
                    <InlineMath math='\dot x = -y'/>, <InlineMath math='\dot y = x'/>. An Euler step{" "}
                    <InlineMath math='h'/> multiplies the radius by <InlineMath math='\sqrt{1 + h^2}'/> exactly, so with{" "}
                    <InlineMath math='h = 0.01'/> s the radius is <InlineMath math='(1 + 10^{-4})^{500} = 1.051'/> after
                    1000 steps. The remedy is to divide by the norm after each step, or to integrate with the matrix
                    exponential of Chapter 3, which stays on the space by construction.
                </p>}
                ko={<p>
                    마지막 행의 간단한 예는 다음과 같다. 단위원 위에서 1 rad/s로 도는 점은{" "}
                    <InlineMath math='\dot x = -y'/>, <InlineMath math='\dot y = x'/>를 만족한다. Euler 적분은 한 step{" "}
                    <InlineMath math='h'/>마다 반지름을 정확히 <InlineMath math='\sqrt{1 + h^2}'/>배로 만든다.{" "}
                    <InlineMath math='h = 0.01'/> s이면 1000 step 뒤의 반지름은{" "}
                    <InlineMath math='(1 + 10^{-4})^{500} = 1.051'/>이다. 매 step마다 크기로 나누거나, 공간을 벗어나지
                    않는 3장의 matrix exponential로 적분하면 된다.
                </p>}
            />

            <T en={<h2>Configuration and Velocity Constraints</h2>} ko={<h2>Configuration Constraint와 Velocity Constraint</h2>}/>
            <T
                en={<p>
                    For the one-DoF four-bar linkage, view the loop as a serial 4R chain whose tip must return to
                    the origin with horizontal orientation. This condition gives three equations in the four
                    joint angles, the <strong>loop-closure equations</strong>:
                </p>}
                ko={<p>
                    DoF가 1인 four-bar linkage의 루프를 4R serial chain으로 본다. 단, tip은 원점으로 돌아와 수평 방향을
                    향해야 한다. 이 조건에서 관절각 네 개에 대한 방정식 세 개, 곧{" "}
                    <strong>루프 닫힘(loop-closure) 방정식</strong>이 나온다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\begin{aligned}
L_1 \cos\theta_1 + L_2 \cos(\theta_1 + \theta_2) + \cdots + L_4 \cos(\theta_1 + \cdots + \theta_4) &= 0\\
L_1 \sin\theta_1 + L_2 \sin(\theta_1 + \theta_2) + \cdots + L_4 \sin(\theta_1 + \cdots + \theta_4) &= 0\\
\theta_1 + \theta_2 + \theta_3 + \theta_4 - 2\pi &= 0
\end{aligned}'/>
            </div>
            <Terms>
                <Term math='L_1, \dots, L_4'
                      en={<>lengths of the four links</>}
                      ko={<>링크 네 개의 길이</>}/>
                <Term math='\theta_1, \dots, \theta_4'
                      en={<>joint angles, each measured from the preceding link</>}
                      ko={<>관절각. 각각 앞 링크를 기준으로 잰다</>}/>
            </Terms>
            <T
                en={<p>
                    Four unknowns minus three independent equations leaves a one-dimensional solution curve in
                    the joint space. That curve is the C-space. In general, <InlineMath math='k'/> independent{" "}
                    <strong>holonomic constraints</strong> <InlineMath math='g(\theta) = 0'/>,{" "}
                    <InlineMath math='g: \mathbb{R}^n \to \mathbb{R}^k'/>, define an{" "}
                    <InlineMath math='(n-k)'/>-dimensional surface in <InlineMath math='\mathbb{R}^n'/>.
                    Differentiating <InlineMath math='g(\theta(t)) = 0'/> along any motion gives a constraint on
                    velocities:
                </p>}
                ko={<p>
                    미지수 넷에 독립 방정식이 셋이므로 해는 joint space 안의 1차원 곡선이고, 이 곡선이 C-space다.
                    일반적으로 <InlineMath math='k'/>개의 독립 <strong>holonomic constraint</strong>{" "}
                    <InlineMath math='g(\theta) = 0'/>, <InlineMath math='g: \mathbb{R}^n \to \mathbb{R}^k'/>는{" "}
                    <InlineMath math='\mathbb{R}^n'/> 안에 <InlineMath math='(n-k)'/> 차원 곡면을 정의한다. 임의의
                    운동을 따라 <InlineMath math='g(\theta(t)) = 0'/>을 미분하면 속도에 대한 제약이 나온다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\frac{d}{dt}\, g(\theta(t)) = \frac{\partial g}{\partial \theta}(\theta)\, \dot\theta = 0
\quad\Longrightarrow\quad A(\theta)\,\dot\theta = 0,\;\; A(\theta) \in \mathbb{R}^{k \times n}'/>
            </div>
            <Terms>
                <Term math='g(\theta)'
                      en={<>holonomic constraint function with <InlineMath math='k'/> components</>}
                      ko={<>성분이 <InlineMath math='k'/>개인 holonomic constraint 함수</>}/>
                <Term math='A(\theta)'
                      en={<>new term: <InlineMath math='k\times n'/> matrix <InlineMath math='\partial g/\partial\theta'/></>}
                      ko={<>새로 추가된 항. <InlineMath math='k\times n'/> 행렬 <InlineMath math='\partial g/\partial\theta'/></>}/>
            </Terms>
            <T
                en={<p>
                    Velocity constraints of the form <InlineMath math='A(\theta)\dot\theta = 0'/> are called{" "}
                    <strong>Pfaffian constraints</strong>. When <InlineMath math='A'/> is the Jacobian of some{" "}
                    <InlineMath math='g'/>, the constraint can be <strong>integrated</strong> back into a
                    configuration constraint. Such constraints are holonomic. Not every Pfaffian constraint is
                    integrable, and one that is not is called <strong>nonholonomic</strong>. The standard example is an
                    upright coin of radius <InlineMath math='r'/> rolling without
                    slipping, with configuration{" "}
                    <InlineMath math='q = (x, y, \phi, \theta) \in \mathbb{R}^2 \times T^2'/> (contact point,
                    steering angle, rolling angle). No slip means the contact point moves only along the heading,
                    at speed <InlineMath math='r\dot\theta'/>:
                </p>}
                ko={<p>
                    <InlineMath math='A(\theta)\dot\theta = 0'/> 꼴의 velocity constraint를{" "}
                    <strong>Pfaffian constraint</strong>라 부른다. <InlineMath math='A'/>가 어떤{" "}
                    <InlineMath math='g'/>의 Jacobian이면 이 제약을 <strong>적분</strong>해 configuration constraint로 되돌릴
                    수 있다. 이런 제약은 holonomic이다. 그러나 모든 Pfaffian constraint가 적분 가능한 것은
                    아니다. 적분할 수 없는 제약을 <strong>nonholonomic</strong>이라 한다.
                    대표적인 예는 미끄러짐 없이 구르는 반지름 <InlineMath math='r'/>의 세워진 동전이다.
                    configuration은{" "}
                    <InlineMath math='q = (x, y, \phi, \theta) \in \mathbb{R}^2 \times T^2'/> (접촉점, steering angle,
                    rolling angle)이다. 미끄러지지 않는다는 것은 접촉점이 진행 방향으로만, 속력{" "}
                    <InlineMath math='r\dot\theta'/>로 움직인다는 뜻이다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\begin{bmatrix} \dot x \\ \dot y \end{bmatrix} = r\dot\theta \begin{bmatrix} \cos\phi \\ \sin\phi \end{bmatrix}
\quad\Longleftrightarrow\quad
\begin{bmatrix} 1 & 0 & 0 & -r\cos\phi \\ 0 & 1 & 0 & -r\sin\phi \end{bmatrix} \dot q = 0'/>
            </div>
            <Terms>
                <Term math='(x, y)'
                      en={<>contact point of the coin with the plane</>}
                      ko={<>동전과 평면의 접촉점</>}/>
                <Term math='\phi, \theta'
                      en={<>steering angle and rolling angle</>}
                      ko={<>steering angle과 rolling angle</>}/>
                <Term math='r'
                      en={<>radius of the coin</>}
                      ko={<>동전의 반지름</>}/>
                <Term math='\dot q'
                      en={<>configuration velocity <InlineMath math='(\dot x, \dot y, \dot\phi, \dot\theta)'/></>}
                      ko={<>configuration의 속도 <InlineMath math='(\dot x, \dot y, \dot\phi, \dot\theta)'/></>}/>
            </Terms>
            <T
                en={<p>
                    A first attempt is to look for a function <InlineMath math='g_1'/> whose gradient is the first row.{" "}
                    <InlineMath math='\partial g_1/\partial x = 1'/> requires{" "}
                    <InlineMath math='g_1 = x + h(y, \phi, \theta)'/>, and{" "}
                    <InlineMath math='\partial g_1/\partial\theta = -r\cos\phi'/> then requires a term{" "}
                    <InlineMath math='-r\theta\cos\phi'/>. Its derivative with respect to <InlineMath math='\phi'/> is{" "}
                    <InlineMath math='r\theta\sin\phi'/>, which contradicts the zero in the third column. The row is
                    therefore not a gradient.
                </p>}
                ko={<p>
                    먼저 gradient가 첫째 행과 같은 함수 <InlineMath math='g_1'/>을 찾아본다.{" "}
                    <InlineMath math='\partial g_1/\partial x = 1'/>이려면{" "}
                    <InlineMath math='g_1 = x + h(y, \phi, \theta)'/>여야 하고,{" "}
                    <InlineMath math='\partial g_1/\partial\theta = -r\cos\phi'/>이려면{" "}
                    <InlineMath math='-r\theta\cos\phi'/> 항이 있어야 한다. 이 항을 <InlineMath math='\phi'/>로 미분하면{" "}
                    <InlineMath math='r\theta\sin\phi'/>인데, 셋째 열이 0이라는 것과 모순이다. 따라서 첫째 행은
                    gradient가 아니다.
                </p>}
            />
            <T
                en={<p>
                    This is not yet a proof that the constraint is nonholonomic. A constraint may be a gradient only
                    after multiplication by a function. For example, <InlineMath math='2y\,\dot x + x\,\dot y = 0'/>{" "}
                    fails the test above, since <InlineMath math='\partial(2y)/\partial y = 2'/> and{" "}
                    <InlineMath math='\partial x/\partial x = 1'/> differ, but multiplying by <InlineMath math='x'/>{" "}
                    gives <InlineMath math='\tfrac{d}{dt}(x^2 y) = 0'/>, a holonomic constraint. The conclusive test
                    uses the velocities that the constraint allows. For the coin they are the combinations of two vector
                    fields, rolling and steering:
                </p>}
                ko={<p>
                    이것만으로는 제약이 nonholonomic이라는 증명이 되지 않는다. 어떤 함수를 곱한 뒤에야 gradient가 되는
                    제약도 있기 때문이다. 예를 들어 <InlineMath math='2y\,\dot x + x\,\dot y = 0'/>은{" "}
                    <InlineMath math='\partial(2y)/\partial y = 2'/>와 <InlineMath math='\partial x/\partial x = 1'/>이
                    달라 위의 검사를 통과하지 못한다. 그러나 <InlineMath math='x'/>를 곱하면{" "}
                    <InlineMath math='\tfrac{d}{dt}(x^2 y) = 0'/>이 되는 holonomic 제약이다. 확실히 판정하려면 제약이
                    허용하는 속도를 보아야 한다. 동전의 경우 허용되는 속도는 구르기와 방향 돌리기, 두 vector field의
                    결합이다.
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\dot q = g_1(q)\,\dot\theta + g_2(q)\,\dot\phi, \qquad g_1 = \begin{bmatrix} r\cos\phi \\ r\sin\phi \\ 0 \\ 1 \end{bmatrix}, \quad g_2 = \begin{bmatrix} 0 \\ 0 \\ 1 \\ 0 \end{bmatrix}'/>
            </div>
            <Terms>
                <Term math='q'
                      en={<>configuration <InlineMath math='(x, y, \phi, \theta)'/></>}
                      ko={<>configuration <InlineMath math='(x, y, \phi, \theta)'/></>}/>
                <Term math='g_1, g_2'
                      en={<>new term: vector fields spanning the velocities with <InlineMath math='A(q)\dot q = 0'/></>}
                      ko={<>새로 추가된 항. <InlineMath math='A(q)\dot q = 0'/>인 속도 전체를 만드는 vector field</>}/>
                <Term math='r'
                      en={<>radius of the coin</>}
                      ko={<>동전의 반지름</>}/>
                <Term math='\phi, \theta'
                      en={<>steering angle and rolling angle</>}
                      ko={<>steering angle과 rolling angle</>}/>
            </Terms>
            <Theorem title={<T en={<>no hidden configuration constraint</>} ko={<>configuration constraint가 숨어 있지 않다는 판정</>}/>}>
                <T
                    en={<p>
                        Define the Lie bracket{" "}
                        <InlineMath math='[g_1, g_2] = \frac{\partial g_2}{\partial q}g_1 - \frac{\partial g_1}{\partial q}g_2'/>.
                        If a function <InlineMath math='h(q)'/> stays constant along every motion that the constraint
                        allows, then its gradient is orthogonal to <InlineMath math='g_1'/>, <InlineMath math='g_2'/> and to
                        all their iterated brackets. If these vectors span <InlineMath math='\mathbb{R}^n'/> at every{" "}
                        <InlineMath math='q'/>, no such function exists except constants.
                    </p>}
                    ko={<p>
                        Lie bracket을{" "}
                        <InlineMath math='[g_1, g_2] = \frac{\partial g_2}{\partial q}g_1 - \frac{\partial g_1}{\partial q}g_2'/>로
                        정의한다. 제약이 허용하는 모든 운동에서 함수 <InlineMath math='h(q)'/>가 일정하면, 그 gradient는{" "}
                        <InlineMath math='g_1'/>, <InlineMath math='g_2'/>와 이들의 반복된 Lie bracket 모두와 직교한다. 이
                        벡터들이 모든 <InlineMath math='q'/>에서 <InlineMath math='\mathbb{R}^n'/>을 span하면 그런 함수는
                        상수뿐이다.
                    </p>}
                />
            </Theorem>
            <Proof>
                <T
                    en={<p>
                        Write <InlineMath math='L_g h = \frac{\partial h}{\partial q}g'/> for the derivative of{" "}
                        <InlineMath math='h'/> along <InlineMath math='g'/>. That <InlineMath math='h'/> is constant along
                        the allowed motions means <InlineMath math='L_{g_1}h = 0'/> and <InlineMath math='L_{g_2}h = 0'/>{" "}
                        for all <InlineMath math='q'/>. Then
                    </p>}
                    ko={<p>
                        <InlineMath math='g'/> 방향의 <InlineMath math='h'/>의 미분을{" "}
                        <InlineMath math='L_g h = \frac{\partial h}{\partial q}g'/>로 쓴다. 허용되는 운동에서{" "}
                        <InlineMath math='h'/>가 일정하다는 것은 모든 <InlineMath math='q'/>에서{" "}
                        <InlineMath math='L_{g_1}h = 0'/>, <InlineMath math='L_{g_2}h = 0'/>이라는 뜻이다. 그러면
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='L_{[g_1, g_2]}h = L_{g_1}(L_{g_2}h) - L_{g_2}(L_{g_1}h) = 0'/>
                </div>
                <Terms>
                    <Term math='L_g h'
                          en={<>new term: derivative of the function <InlineMath math='h'/> in the direction of the vector field <InlineMath math='g'/></>}
                          ko={<>새로 추가된 항. vector field <InlineMath math='g'/> 방향으로 함수 <InlineMath math='h'/>를 미분한 값</>}/>
                    <Term math='[g_1, g_2]'
                          en={<>Lie bracket of the two vector fields</>}
                          ko={<>두 vector field의 Lie bracket</>}/>
                </Terms>
                <T
                    en={<p>
                        The first equality follows by the product rule: the terms with second derivatives of{" "}
                        <InlineMath math='h'/> are <InlineMath math='g_1^{\mathsf T}\frac{\partial^2 h}{\partial q^2}g_2'/>{" "}
                        in both products and cancel, because the Hessian is symmetric. The same step applied to{" "}
                        <InlineMath math='g_1'/> and <InlineMath math='[g_1, g_2]'/>, and so on, covers all iterated
                        brackets. If the vectors span <InlineMath math='\mathbb{R}^n'/>, then{" "}
                        <InlineMath math='\partial h/\partial q = 0'/> everywhere and <InlineMath math='h'/> is constant on
                        the connected C-space.
                    </p>}
                    ko={<p>
                        첫째 등식은 product rule에서 나온다. <InlineMath math='h'/>의 이계 미분이 들어 있는 항은 양쪽 모두{" "}
                        <InlineMath math='g_1^{\mathsf T}\frac{\partial^2 h}{\partial q^2}g_2'/>이고, Hessian이 대칭이므로
                        소거된다. 같은 단계를 <InlineMath math='g_1'/>과 <InlineMath math='[g_1, g_2]'/> 등에 되풀이하면
                        반복된 Lie bracket이 모두 포함된다. 이 벡터들이 <InlineMath math='\mathbb{R}^n'/>을 span하면 모든
                        곳에서 <InlineMath math='\partial h/\partial q = 0'/>이므로, 연결된 C-space에서{" "}
                        <InlineMath math='h'/>는 상수다.
                    </p>}
                />
            </Proof>
            <Example title={<T en={<>the test worked for the rolling coin</>} ko={<>구르는 동전에 적용한 판정</>}/>}>
                <T
                    en={<p>
                        <InlineMath math='g_2'/> is constant, so{" "}
                        <InlineMath math='[g_1, g_2] = -\frac{\partial g_1}{\partial q}g_2 = -\frac{\partial g_1}{\partial\phi}'/>.
                        Bracketing <InlineMath math='g_2'/> with the result gives a fourth vector:
                    </p>}
                    ko={<p>
                        <InlineMath math='g_2'/>는 상수이므로{" "}
                        <InlineMath math='[g_1, g_2] = -\frac{\partial g_1}{\partial q}g_2 = -\frac{\partial g_1}{\partial\phi}'/>다.{" "}
                        <InlineMath math='g_2'/>와 이 결과의 Lie bracket을 구하면 넷째 벡터가 나온다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='\begin{gathered} g_3 = [g_1, g_2] = \begin{bmatrix} r\sin\phi \\ -r\cos\phi \\ 0 \\ 0 \end{bmatrix}, \qquad g_4 = [g_2, g_3] = \frac{\partial g_3}{\partial\phi} = \begin{bmatrix} r\cos\phi \\ r\sin\phi \\ 0 \\ 0 \end{bmatrix},  \\[8pt] \det[\,g_1\;g_2\;g_3\;g_4\,] = -r^2 \end{gathered}'/>
                </div>
                <Terms>
                    <Term math='g_3'
                          en={<>new term: first bracket, a sideways displacement of the contact point</>}
                          ko={<>새로 추가된 항. 첫째 Lie bracket. 접촉점이 옆으로 움직이는 방향</>}/>
                    <Term math='g_4'
                          en={<>new term: second bracket, a displacement along the heading without rolling</>}
                          ko={<>새로 추가된 항. 둘째 Lie bracket. 구르지 않고 진행 방향으로 움직이는 방향</>}/>
                </Terms>
                <T
                    en={<p>
                        The determinant is never zero, so the four vectors span <InlineMath math='\mathbb{R}^4'/> at every
                        configuration. No function of <InlineMath math='q'/> is conserved, and the two velocity constraints
                        are nonholonomic. They reduce the dimension of the feasible velocities from 4 to 2 and leave the
                        dimension of the C-space at 4.
                    </p>}
                    ko={<p>
                        행렬식이 0이 되는 일이 없으므로 네 벡터는 모든 configuration에서 <InlineMath math='\mathbb{R}^4'/>를
                        span한다. 보존되는 <InlineMath math='q'/>의 함수가 없고, 두 velocity constraint는 nonholonomic이다.
                        이 제약은 가능한 속도의 차원을 4에서 2로 줄이지만 C-space의 차원은 4 그대로다.
                    </p>}
                />
                <T
                    en={<p>
                        A concrete motion confirms this. Roll the coin once around a circle of radius{" "}
                        <InlineMath math='\rho'/> on the table. It returns to the same <InlineMath math='(x, y)'/> with the
                        heading turned by <InlineMath math='2\pi'/>, that is, the same <InlineMath math='\phi'/>. The
                        contact point has travelled <InlineMath math='2\pi\rho'/>, so the rolling angle has changed by{" "}
                        <InlineMath math='\Delta\theta = 2\pi\rho/r'/>. With <InlineMath math='\rho = r/4'/> the coin is
                        back at the same place with <InlineMath math='\theta'/> changed by <InlineMath math='90^\circ'/>. If{" "}
                        <InlineMath math='x'/>, <InlineMath math='y'/> and <InlineMath math='\phi'/> determined{" "}
                        <InlineMath math='\theta'/>, this would be impossible.
                    </p>}
                    ko={<p>
                        구체적인 운동으로도 확인할 수 있다. 동전을 탁자 위에서 반지름 <InlineMath math='\rho'/>인 원을 따라
                        한 바퀴 굴린다. <InlineMath math='(x, y)'/>는 처음으로 돌아오고, 진행 방향은{" "}
                        <InlineMath math='2\pi'/>만큼 돌았으므로 <InlineMath math='\phi'/>도 처음과 같다. 접촉점이 움직인
                        거리는 <InlineMath math='2\pi\rho'/>이므로 rolling angle은{" "}
                        <InlineMath math='\Delta\theta = 2\pi\rho/r'/>만큼 변한다. <InlineMath math='\rho = r/4'/>이면
                        동전은 같은 자리에 돌아왔지만 <InlineMath math='\theta'/>는 <InlineMath math='90^\circ'/> 달라져
                        있다. <InlineMath math='x'/>, <InlineMath math='y'/>, <InlineMath math='\phi'/>가{" "}
                        <InlineMath math='\theta'/>를 결정한다면 이런 일은 일어날 수 없다.
                    </p>}
                />
            </Example>
            <T
                en={<p>
                    The span condition also implies that the coin can reach every point of its C-space by alternating
                    rolling and steering, which Chapter 13 discusses under controllability. The same constraint applies
                    to the wheels of a car. The figure below lets the reader drive a car or play a parallel-parking
                    motion:
                </p>}
                ko={<p>
                    벡터들이 전체 공간을 span한다는 조건은 구르기와 방향 돌리기를 번갈아 써서 C-space의 모든 점에 도달할
                    수 있다는 결론으로도 이어진다. 이 내용은 13장의 controllability에서 다룬다. 자동차 바퀴도 같은
                    제약을 따른다. 아래 그림에서는 차를 직접 조종하거나 평행 주차 시연을 재생할 수 있다.
                </p>}
            />
            <RollingCoin/>

            <T en={<h2>Task Space and Workspace</h2>} ko={<h2>Task Space와 Workspace</h2>}/>
            <T
                en={<p>
                    The last two spaces concern only the <strong>end-effector</strong>, not the whole robot. The{" "}
                    <strong>task space</strong> is the space in which the task is naturally expressed. It is set by the task,
                    independent of the robot: <InlineMath math='\mathbb{R}^2'/> for plotting with a pen, the
                    rigid-body C-space for manipulating an object, <InlineMath math='S^2'/> for aiming a laser.
                    The <strong>workspace</strong> is the set of end-effector configurations the robot can
                    actually reach; it is determined by the robot's structure, independent of any task.
                </p>}
                ko={<p>
                    마지막 두 공간은 로봇 전체가 아니라 <strong>end-effector</strong> 만을 다룬다.{" "}
                    <strong>Task space</strong>는 task를 자연스럽게 표현할 수 있는 공간으로, 로봇과 무관하게 task가 정한다.
                    펜으로 그리는 일이면 <InlineMath math='\mathbb{R}^2'/>, 물체 조작이면 강체의 C-space, 레이저
                    조준이면 <InlineMath math='S^2'/>다. <strong>workspace</strong>는 end-effector가 실제로 도달할
                    수 있는 configuration의 집합으로, task와 무관하게 로봇의 구조가 정한다.
                </p>}
            />
            <T
                en={<p>
                    Neither is the same as the C-space. A single end-effector configuration may be reachable in many robot
                    configurations (a 7-joint arm at a 6-DoF pose), robots with <em>different</em> C-spaces can
                    share the <em>same</em> workspace, and vice versa. Below, a 2R arm with links{" "}
                    <InlineMath math='(3, 3)'/> and a 3R arm with links <InlineMath math='(2, 2, 2)'/> sweep
                    the same disk:
                </p>}
                ko={<p>
                    둘 다 C-space와는 다른 개념이다. 7관절 팔이 6-DoF 자세를 잡을 때처럼 end-effector configuration
                    하나에 로봇 configuration이 여러 개 대응할 수 있다. C-space가 <em>다른</em> 로봇들이 <em>같은</em> workspace를 가질 수도 있고, 그 반대도 가능하다. 아래에서 링크 길이가 <InlineMath math='(3, 3)'/>인 2R 팔과{" "}
                    <InlineMath math='(2, 2, 2)'/>인 3R 팔은 workspace가 같은 원판이다:
                </p>}
            />
            <WorkspaceComparison/>
            <T
                en={<p>
                    The disk follows from a short calculation. The tip of a 2R arm is at distance <InlineMath math='r'/>{" "}
                    from the base with <InlineMath math='r^2 = L_1^2 + L_2^2 + 2L_1L_2\cos\theta_2'/>. As{" "}
                    <InlineMath math='\theta_2'/> runs over a full turn, <InlineMath math='r'/> takes every value
                    between <InlineMath math='|L_1 - L_2|'/> and <InlineMath math='L_1 + L_2'/>, and{" "}
                    <InlineMath math='\theta_1'/> rotates the result, so the workspace in{" "}
                    <InlineMath math='\mathbb{R}^2'/> is an annulus. It is a full disk only for{" "}
                    <InlineMath math='L_1 = L_2'/>.
                </p>}
                ko={<p>
                    workspace가 원판이 되는 것은 간단히 계산할 수 있다. 2R 팔의 tip과 base 사이의 거리{" "}
                    <InlineMath math='r'/>은 <InlineMath math='r^2 = L_1^2 + L_2^2 + 2L_1L_2\cos\theta_2'/>를 만족한다.{" "}
                    <InlineMath math='\theta_2'/>가 한 바퀴 도는 동안 <InlineMath math='r'/>은{" "}
                    <InlineMath math='|L_1 - L_2|'/>와 <InlineMath math='L_1 + L_2'/> 사이의 모든 값을 갖고,{" "}
                    <InlineMath math='\theta_1'/>은 그 결과를 회전시킨다. 따라서 <InlineMath math='\mathbb{R}^2'/>에서의
                    workspace는 annulus이고, <InlineMath math='L_1 = L_2'/>일 때만 원판 전체가 된다.
                </p>}
            />
            <Example title={<T en={<>reachable positions and available orientations</>} ko={<>도달할 수 있는 위치와 가능한 방향</>}/>}>
                <T
                    en={<p>
                        The two arms cover the same disk, but only the 3R arm can choose its orientation. Take a planar 3R
                        arm with <InlineMath math='L = (2.5, 2, 1.5)'/> and ask at which distances <InlineMath math='R'/>{" "}
                        from the base the hand can take <em>every</em> orientation <InlineMath math='\varphi'/>. Joint 3
                        lies at a distance <InlineMath math='L_3'/> behind the tip. As <InlineMath math='\varphi'/> varies,
                        it moves on a circle of radius 1.5 around the tip, and its distance from the base takes all values
                        between <InlineMath math='|R - 1.5|'/> and <InlineMath math='R + 1.5'/>. All of them must lie in the
                        annulus <InlineMath math='[0.5, 4.5]'/> of the first two links:
                    </p>}
                    ko={<p>
                        두 팔이 덮는 원판은 같지만, 방향까지 고를 수 있는 것은 3R 팔뿐이다.{" "}
                        <InlineMath math='L = (2.5, 2, 1.5)'/>인 평면 3R 팔에서, base로부터의 거리 <InlineMath math='R'/>이
                        얼마일 때 손이 <em>모든</em> 방향 <InlineMath math='\varphi'/>를 가질 수 있는지 구한다. 관절 3은
                        tip에서 <InlineMath math='L_3'/>만큼 뒤에 있다. <InlineMath math='\varphi'/>가 변하면 관절 3은 tip을
                        중심으로 반지름 1.5인 원 위를 움직이고, base까지의 거리는 <InlineMath math='|R - 1.5|'/>와{" "}
                        <InlineMath math='R + 1.5'/> 사이의 모든 값을 갖는다. 이 값이 모두 앞의 두 링크가 만드는 annulus{" "}
                        <InlineMath math='[0.5, 4.5]'/> 안에 있어야 한다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='R + 1.5 \le 4.5, \quad |R - 1.5| \ge 0.5 \qquad\Longrightarrow\qquad 0 \le R \le 1 \;\text{ or }\; 2 \le R \le 3'/>
                </div>
                <Terms>
                    <Term math='R'
                          en={<>new term: distance of the tip from the base</>}
                          ko={<>새로 추가된 항. base에서 tip까지의 거리</>}/>
                </Terms>
                <T
                    en={<p>
                        The arm reaches every point with <InlineMath math='R \le 6'/>, but every orientation is available
                        only on a disk and a ring that together cover much less. A task that prescribes orientation, such as
                        inserting a peg, has to be placed inside this smaller set, called the dexterous workspace.
                        Requirements on the pose therefore decide where a workpiece is mounted, not the maximum reach.
                    </p>}
                    ko={<p>
                        이 팔은 <InlineMath math='R \le 6'/>인 모든 점에 도달하지만, 모든 방향을 쓸 수 있는 곳은 원판 하나와
                        고리 하나로 훨씬 좁다. 핀을 끼우는 일처럼 방향까지 정해진 task는 dexterous workspace라 부르는 이
                        좁은 영역 안에 두어야 한다. 작업물을 놓을 위치를 정하는 것은 최대 도달 거리가 아니라 필요한 자세다.
                    </p>}
                />
            </Example>
            <T
                en={<p>
                    The <strong>SCARA</strong> arm (RRRP) has end-effector configurations{" "}
                    <InlineMath math='(x, y, z, \phi)'/>, so its task space is{" "}
                    <InlineMath math='\mathbb{R}^3 \times S^1'/> and its workspace the reachable{" "}
                    <InlineMath math='(x, y, z)'/> volume (every <InlineMath math='\phi'/> is available
                    everywhere). A 3R wrist whose axes meet at a point can orient a frame arbitrarily but cannot
                    move its center. Its workspace is the orientation space{" "}
                    <InlineMath math='S^2 \times S^1'/>, distinct from its C-space <InlineMath math='T^3'/>.
                </p>}
                ko={<p>
                    <strong>SCARA</strong> 팔(RRRP)의 end-effector configuration은{" "}
                    <InlineMath math='(x, y, z, \phi)'/>이므로 task space는{" "}
                    <InlineMath math='\mathbb{R}^3 \times S^1'/>이다. workspace는 도달 가능한{" "}
                    <InlineMath math='(x, y, z)'/> 영역이다(<InlineMath math='\phi'/>는 어디서든 모든 값이 가능하다).
                    세 축이 한 점에서 만나는 3R 손목은 frame의 방향은 마음대로 바꾸지만 중심은 옮기지
                    못한다. workspace는 방향 공간 <InlineMath math='S^2 \times S^1'/>이고, C-space{" "}
                    <InlineMath math='T^3'/> 과는 다르다.
                </p>}
            />
        </>
    )
}

export default Chapter2
