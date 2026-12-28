import {BlockMath, InlineMath} from "../../components/math/Tex";
import {Example, Proof, Theorem} from "../../components/math/Statement";
import Terms, {Term} from "../../components/math/Terms";
import CSpaceObstacle2R from "../../components/pages/chapter10/CSpaceObstacle2R";
import GridAStar from "../../components/pages/chapter10/GridAStar";
import PathSmoothing from "../../components/pages/chapter10/PathSmoothing";
import PotentialField from "../../components/pages/chapter10/PotentialField";
import SamplingPlanners from "../../components/pages/chapter10/SamplingPlanners";
import WavefrontPlanner from "../../components/pages/chapter10/WavefrontPlanner";
import {T} from "../../libs/i18n";

const Chapter10 = () => {
    return (
        <>
            <T en={<h2>Overview of Motion Planning</h2>} ko={<h2>Motion Planning 개관</h2>}/>
            <T
                en={<p>
                    <strong>Motion planning</strong> asks for a robot motion from a start to a goal that avoids
                    obstacles and respects constraints such as joint or torque limits. The setting is the{" "}
                    <strong>C-space</strong> from Chapter 2: a configuration is a point{" "}
                    <InlineMath math='q'/>, the collision-free part is{" "}
                    <InlineMath math='\mathcal{C}_{\mathrm{free}}'/>, and if dynamics matter the{" "}
                    <strong>state</strong> is <InlineMath math='x = (q, v)'/>. The robot's controls{" "}
                    <InlineMath math='u \in \mathcal{U}'/> drive the equations of motion:
                </p>}
                ko={<p>
                    <strong>Motion planning</strong>은 장애물을 피하고 관절·토크 한계 같은 제약을 지키면서 시작점에서
                    목표점으로 가는 로봇의 운동을 찾는 문제다. 2장의 <strong>C-space</strong>에서 문제를 다룬다.
                    Configuration은 점 <InlineMath math='q'/>이고, 충돌이 없는 부분은{" "}
                    <InlineMath math='\mathcal{C}_{\mathrm{free}}'/>다. Dynamics까지 고려할 때{" "}
                    <strong>상태</strong>는 <InlineMath math='x = (q, v)'/>다. 로봇은 제어 입력{" "}
                    <InlineMath math='u \in \mathcal{U}'/>에 따라 다음 운동 방정식대로 움직인다:
                </p>}
            />
            <BlockMath math={`\\dot x = f(x, u), \\qquad x(T) = x(0) + \\int_0^T f(x(t), u(t))\\,dt`}/>
            <Terms>
                <Term math='x'
                      en={<>state of the robot, <InlineMath math='(q, v)'/></>}
                      ko={<>로봇의 상태 <InlineMath math='(q, v)'/></>}/>
                <Term math='u'
                      en={<>control input from the set <InlineMath math='\mathcal{U}'/></>}
                      ko={<>집합 <InlineMath math='\mathcal{U}'/>에 속하는 제어 입력</>}/>
                <Term math='f'
                      en={<>equations of motion</>}
                      ko={<>운동 방정식</>}/>
                <Term math='T'
                      en={<>duration of the motion</>}
                      ko={<>운동의 길이(시간)</>}/>
            </Terms>
            <T
                en={<p>
                    The general problem: find a time <InlineMath math='T'/> and controls{" "}
                    <InlineMath math='u : [0, T] \to \mathcal{U}'/> so that <InlineMath math='x(T) = x_{\mathrm{goal}}'/>{" "}
                    and <InlineMath math='q(x(t)) \in \mathcal{C}_{\mathrm{free}}'/> for all <InlineMath math='t'/>.
                    Variants of the problem differ in several ways:
                </p>}
                ko={<p>
                    일반적인 문제는 <InlineMath math='x(T) = x_{\mathrm{goal}}'/>이고 모든 <InlineMath math='t'/>에서{" "}
                    <InlineMath math='q(x(t)) \in \mathcal{C}_{\mathrm{free}}'/>인 시간 <InlineMath math='T'/>와 제어{" "}
                    <InlineMath math='u : [0, T] \to \mathcal{U}'/>를 찾는 것이다. 문제는 다음 기준으로 나눌 수 있다:
                </p>}
            />
            <T
                en={<ul className="list-disc pl-6 space-y-1">
                    <li><strong>Path planning vs. motion planning</strong>: path planning is the purely geometric
                        subproblem (find <InlineMath math='q(s)'/>, then time scale it with Chapter 9); motion
                        planning may involve dynamics, time, and control constraints.</li>
                    <li><strong><InlineMath math='m = n'/> vs. <InlineMath math='m < n'/></strong>: with fewer
                        controls than degrees of freedom (a car: <InlineMath math='n = 3'/>,{" "}
                        <InlineMath math='m = 2'/>), many collision-free paths cannot be followed, such as sliding
                        sideways into a parking spot.</li>
                    <li><strong>Online vs. offline</strong>, <strong>optimal vs. satisficing</strong> (minimize a cost{" "}
                        <InlineMath math='J = \int_0^T L(x, u)\,dt'/>, or just reach the goal), <strong>exact vs.
                        approximate</strong>, with or without obstacles.</li>
                </ul>}
                ko={<ul className="list-disc pl-6 space-y-1">
                    <li><strong>Path planning vs. motion planning</strong>: path planning은 기하만 다루는 부분 문제로,{" "}
                        <InlineMath math='q(s)'/>를 찾은 뒤 9장의 time scaling을 적용한다. Motion planning은 dynamics,
                        시간, 제어 제약까지 다룰 수 있다.</li>
                    <li><strong><InlineMath math='m = n'/> vs. <InlineMath math='m < n'/></strong>: 제어 입력이 DoF보다
                        적으면 (자동차: <InlineMath math='n = 3'/>, <InlineMath math='m = 2'/>) 충돌이 없어도 따라갈
                        수 없는 경로가 많다. 옆으로 미끄러져 주차하는 경로가 그 예다.</li>
                    <li><strong>Online vs. offline</strong>, <strong>optimal vs. satisficing</strong> (비용{" "}
                        <InlineMath math='J = \int_0^T L(x, u)\,dt'/>를 최소화할지, 목표에 도달하기만 하면 되는지),{" "}
                        <strong>exact vs. approximate</strong>, 장애물 유무.</li>
                </ul>}
            />
            <T
                en={<p>
                    Planners themselves are judged by <strong>completeness</strong>: a <em>complete</em> planner
                    always finds a solution when one exists (or reports failure); a{" "}
                    <em>resolution-complete</em> planner does so at the resolution of its discretization; a{" "}
                    <em>probabilistically complete</em> planner finds one with probability approaching 1 as running
                    time grows. Other criteria are multiple-query vs. single-query, anytime behavior, and computational
                    complexity (often exponential in the C-space dimension <InlineMath math='n'/>). Complete methods are
                    impractical for most robots. <strong>Grid methods</strong> are resolution-complete but exponential
                    in <InlineMath math='n'/>. <strong>Sampling methods</strong>{" "}
                    (RRT, PRM) scale to high dimensions but only satisfice. <strong>Potential fields</strong> are fast
                    enough for reactive control but suffer from local minima. <strong>Nonlinear optimization</strong>{" "}
                    can refine solutions but needs a good initial guess.
                </p>}
                ko={<p>
                    planner는 먼저 <strong>completeness</strong>로 평가한다. <em>Complete</em> planner는 해가 있으면 반드시
                    찾고 없으면 실패를 보고한다. <em>Resolution-complete</em> planner는 이산화한 해상도에서 해가 있으면
                    찾는다. <em>Probabilistically complete</em> planner는 계산 시간이 늘수록 해를 찾을 확률이 1에
                    가까워진다. 그 밖에 multiple-query와 single-query의 구분, anytime 여부, 계산 복잡도(대개 C-space 차원{" "}
                    <InlineMath math='n'/>에 지수적)도 기준이 된다. Complete 방법은 대부분의 로봇에서 실용적이지 않다.{" "}
                    <strong>Grid 방법</strong>은 resolution-complete지만 계산량이 <InlineMath math='n'/>에 지수적으로
                    늘어난다. <strong>Sampling 방법</strong>(RRT, PRM)은 고차원에도 쓸 수 있지만 최적해보다는 쓸 만한
                    해를 찾는 데 그친다. <strong>Potential field</strong>는 reactive control에 쓸 만큼 빠르지만 local
                    minimum에 빠질 수 있다. <strong>nonlinear optimization</strong>은 해를 다듬을 수 있지만 좋은 initial guess가
                    필요하다.
                </p>}
            />

            <T en={<h2>Configuration Space Obstacles</h2>} ko={<h2>C-space Obstacle</h2>}/>
            <T
                en={<p>
                    Workspace obstacles partition the C-space into{" "}
                    <InlineMath math='\mathcal{C} = \mathcal{C}_{\mathrm{free}} \cup \mathcal{C}_{\mathrm{obs}}'/>,
                    and path planning becomes: move a <em>point</em> (the configuration) through{" "}
                    <InlineMath math='\mathcal{C}_{\mathrm{free}}'/>. C-obstacles look very different from
                    the workspace obstacles that generate them. For the 2R arm below, three round obstacles become
                    distorted regions on the <InlineMath math='(\theta_1, \theta_2)'/> torus. Obstacle C is close enough
                    to block link 1, so it covers a range of <InlineMath math='\theta_1'/> for
                    every <InlineMath math='\theta_2'/>. The left and right edges of the map are the same angle, so{" "}
                    <InlineMath math='\mathcal{C}_{\mathrm{free}}'/> is still connected here. With other obstacle
                    layouts, <InlineMath math='\mathcal{C}_{\mathrm{free}}'/> can split into several disconnected
                    components, and if the start and goal lie in different components, no collision-free path exists.
                </p>}
                ko={<p>
                    workspace의 장애물은 C-space를{" "}
                    <InlineMath math='\mathcal{C} = \mathcal{C}_{\mathrm{free}} \cup \mathcal{C}_{\mathrm{obs}}'/>로
                    나눈다. Path planning은 <em>점</em>(configuration) 하나를{" "}
                    <InlineMath math='\mathcal{C}_{\mathrm{free}}'/> 안에서 옮기는 문제가 된다. C-obstacle의 모양은 원래
                    장애물의 모양과 크게 다르다. 아래 2R 팔에서는 둥근 장애물 셋이{" "}
                    <InlineMath math='(\theta_1, \theta_2)'/> torus 위의 일그러진 영역이 된다. 장애물 C는 링크 1까지 막을
                    만큼 가까워서, 특정 <InlineMath math='\theta_1'/> 구간을 모든 <InlineMath math='\theta_2'/>에 대해
                    막는다. 지도의 왼쪽 끝과 오른쪽 끝은 같은 각도이므로 이 예에서는{" "}
                    <InlineMath math='\mathcal{C}_{\mathrm{free}}'/>가 여전히 하나로 이어져 있다. 장애물 배치에 따라{" "}
                    <InlineMath math='\mathcal{C}_{\mathrm{free}}'/>가 여러 영역으로 끊어질 수도 있다. 시작점과 목표점이
                    서로 다른 영역에 있으면 충돌 없는 경로는 존재하지 않는다.
                </p>}
            />
            <CSpaceObstacle2R/>
            <Theorem title={<T en={<>C-obstacle of a translating robot</>} ko={<>평행이동하는 로봇의 C-obstacle</>}/>}>
                <T
                    en={<p>
                        Let the robot occupy the set <InlineMath math='\mathcal{A}'/> when its reference point is at the
                        origin, and let it only translate. The configurations in which it touches the obstacle{" "}
                        <InlineMath math='\mathcal{B}'/> are
                    </p>}
                    ko={<p>
                        기준점이 원점에 있을 때 로봇이 차지하는 집합을 <InlineMath math='\mathcal{A}'/>라 하고, 로봇은
                        평행이동만 한다고 하자. 장애물 <InlineMath math='\mathcal{B}'/>와 닿는 configuration의 집합은 다음과
                        같다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='\mathcal{CB} = \{\, b - a : b \in \mathcal{B},\ a \in \mathcal{A} \,\}'/>
                </div>
                <Terms>
                    <Term math='\mathcal{A}, \mathcal{B}'
                          en={<>new term: point sets of the robot at <InlineMath math='q = 0'/> and of the obstacle</>}
                          ko={<>새로 추가된 항. <InlineMath math='q = 0'/>일 때 로봇의 점 집합과 장애물의 점 집합</>}/>
                    <Term math='\mathcal{CB}'
                          en={<>new term: C-obstacle of <InlineMath math='\mathcal{B}'/></>}
                          ko={<>새로 추가된 항. <InlineMath math='\mathcal{B}'/>의 C-obstacle</>}/>
                </Terms>
                <T
                    en={<p>
                        If both sets are convex polygons, <InlineMath math='\mathcal{CB}'/> is a convex polygon whose edges
                        are the edges of <InlineMath math='\mathcal{B}'/> and of <InlineMath math='-\mathcal{A}'/>, sorted
                        by direction.
                    </p>}
                    ko={<p>
                        두 집합이 convex 다각형이면 <InlineMath math='\mathcal{CB}'/>도 convex 다각형이고, 그 변은{" "}
                        <InlineMath math='\mathcal{B}'/>의 변과 <InlineMath math='-\mathcal{A}'/>의 변을 방향 순으로
                        늘어놓은 것이다.
                    </p>}
                />
            </Theorem>
            <Proof>
                <T
                    en={<p>
                        At configuration <InlineMath math='q'/> the robot occupies{" "}
                        <InlineMath math='\{a + q : a \in \mathcal{A}\}'/>. It meets <InlineMath math='\mathcal{B}'/>{" "}
                        exactly when <InlineMath math='a + q = b'/> for some <InlineMath math='a'/> and{" "}
                        <InlineMath math='b'/>, that is, when <InlineMath math='q = b - a'/>. For convex sets, the point of{" "}
                        <InlineMath math='\mathcal{CB}'/> farthest in a direction <InlineMath math='n'/> is the farthest
                        point of <InlineMath math='\mathcal{B}'/> in that direction minus the point of{" "}
                        <InlineMath math='\mathcal{A}'/> farthest in direction <InlineMath math='-n'/>. As{" "}
                        <InlineMath math='n'/> turns once around, an edge appears whenever <InlineMath math='n'/> is normal
                        to an edge of <InlineMath math='\mathcal{B}'/> or of <InlineMath math='-\mathcal{A}'/>, in the order
                        of the directions.
                    </p>}
                    ko={<p>
                        configuration <InlineMath math='q'/>에서 로봇은 <InlineMath math='\{a + q : a \in \mathcal{A}\}'/>를
                        차지한다. 어떤 <InlineMath math='a'/>, <InlineMath math='b'/>에 대해 <InlineMath math='a + q = b'/>,
                        즉 <InlineMath math='q = b - a'/>일 때 그리고 그때만 <InlineMath math='\mathcal{B}'/>와 만난다.
                        convex 집합에서 방향 <InlineMath math='n'/>으로 가장 먼 <InlineMath math='\mathcal{CB}'/>의 점은, 그
                        방향으로 가장 먼 <InlineMath math='\mathcal{B}'/>의 점에서 <InlineMath math='-n'/> 방향으로 가장 먼{" "}
                        <InlineMath math='\mathcal{A}'/>의 점을 뺀 것이다. <InlineMath math='n'/>이 한 바퀴 도는 동안{" "}
                        <InlineMath math='n'/>이 <InlineMath math='\mathcal{B}'/>나 <InlineMath math='-\mathcal{A}'/>의 변에
                        수직이 될 때마다 변이 하나씩, 방향 순서대로 생긴다.
                    </p>}
                />
            </Proof>
            <Example title={<T en={<>a triangular robot and a rectangular obstacle</>} ko={<>삼각형 로봇과 직사각형 장애물</>}/>}>
                <T
                    en={<p>
                        <InlineMath math='\mathcal{A}'/> has the vertices <InlineMath math='(0,0), (1,0), (0,1)'/>, with the
                        reference point at the right angle, and <InlineMath math='\mathcal{B} = [2, 4]\times[1, 2]'/>. The
                        four edges of <InlineMath math='\mathcal{B}'/> and the three edges of{" "}
                        <InlineMath math='-\mathcal{A}'/> include two parallel pairs that merge, so the C-obstacle is the
                        pentagon with vertices <InlineMath math='(1,1), (2,0), (4,0), (4,2), (1,2)'/>. The slanted edge
                        comes from the hypotenuse of the robot. The area is 5.5, compared with 2 for the obstacle. If the
                        robot also rotates, this construction gives one slice at a fixed <InlineMath math='\theta'/>.
                    </p>}
                    ko={<p>
                        <InlineMath math='\mathcal{A}'/>의 꼭짓점은 <InlineMath math='(0,0), (1,0), (0,1)'/>이고 기준점은
                        직각 꼭짓점이다. 장애물은 <InlineMath math='\mathcal{B} = [2, 4]\times[1, 2]'/>다.{" "}
                        <InlineMath math='\mathcal{B}'/>의 변 네 개와 <InlineMath math='-\mathcal{A}'/>의 변 세 개 중 방향이
                        같은 두 쌍이 하나로 합쳐져, C-obstacle은 꼭짓점이{" "}
                        <InlineMath math='(1,1), (2,0), (4,0), (4,2), (1,2)'/>인 오각형이다. 비스듬한 변은 로봇의 빗변에서
                        나온다. 넓이는 5.5로, 장애물의 넓이 2보다 크다. 로봇이 회전도 하면 이 방법으로 고정된{" "}
                        <InlineMath math='\theta'/>에서의 단면 하나를 얻는다.
                    </p>}
                />
            </Example>
            <Example title={<T en={<>the band of obstacle C</>} ko={<>장애물 C가 만드는 띠</>}/>}>
                <T
                    en={<p>
                        The vertical band in the figure can be computed by hand. Link 1 has length 1, and obstacle C is a
                        disk of radius <InlineMath math='r = 0.3'/> centered at <InlineMath math='(0.15, -1.25)'/>, at
                        distance <InlineMath math='\rho = 1.259'/> from the base and bearing{" "}
                        <InlineMath math='-83.2^\circ'/>. The disk lies beyond the end of the link, so the closest point of
                        link 1 is its end point, and contact begins when that point is at distance <InlineMath math='r'/>{" "}
                        from the center. The law of cosines gives the half-angle:
                    </p>}
                    ko={<p>
                        그림의 세로 띠는 손으로 계산할 수 있다. 링크 1의 길이는 1이고, 장애물 C는 중심이{" "}
                        <InlineMath math='(0.15, -1.25)'/>, 반지름이 <InlineMath math='r = 0.3'/>인 원판이다. 중심은
                        base에서 거리 <InlineMath math='\rho = 1.259'/>, 방위각 <InlineMath math='-83.2^\circ'/>에 있다.
                        중심이 링크 끝보다 멀리 있으므로 링크 1에서 가장 가까운 점은 끝점이고, 끝점과 중심의 거리가{" "}
                        <InlineMath math='r'/>이 될 때 접촉이 시작된다. 코사인 법칙으로 반각을 구하면
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='\cos\delta = \frac{1 + \rho^2 - r^2}{2\rho} = 0.991 \quad\Longrightarrow\quad \delta = 7.7^\circ, \qquad \theta_1 \in [-90.9^\circ, -75.4^\circ]'/>
                </div>
                <Terms>
                    <Term math='\delta'
                          en={<>new term: half-width of the blocked interval of <InlineMath math='\theta_1'/></>}
                          ko={<>새로 추가된 항. 막힌 <InlineMath math='\theta_1'/> 구간의 절반 폭</>}/>
                    <Term math='\rho'
                          en={<>new term: distance of the disk center from the base</>}
                          ko={<>새로 추가된 항. base에서 원판 중심까지의 거리</>}/>
                    <Term math='r'
                          en={<>radius of the disk</>}
                          ko={<>원판의 반지름</>}/>
                </Terms>
                <T
                    en={<p>
                        The interval does not depend on <InlineMath math='\theta_2'/>, which is why the band is vertical. A
                        path that has to change <InlineMath math='\theta_1'/> from one side of the band to the other must
                        take the other way around the circle.
                    </p>}
                    ko={<p>
                        이 구간은 <InlineMath math='\theta_2'/>와 무관하므로 띠가 세로로 곧다.{" "}
                        <InlineMath math='\theta_1'/>이 띠의 한쪽에서 다른 쪽으로 가야 하면 반대 방향으로 돌아가야 한다.
                    </p>}
                />
            </Example>
            <T
                en={<p>
                    Some simple cases have standard constructions. A <strong>circular mobile robot</strong> can be treated as
                    a point if every obstacle is <strong>grown</strong> by the robot's radius. A translating{" "}
                    <strong>polygonal robot</strong> yields a polygonal C-obstacle traced by sliding the robot around
                    the obstacle boundary. Let the same robot also <strong>rotate</strong> and the C-space becomes{" "}
                    <InlineMath math='(x, y, \theta)'/>: the C-obstacle is a three-dimensional stack of polygon
                    slices, one per angle. Exact representations quickly become complicated, so planners
                    rely on <strong>collision detection</strong> instead. If the robot and the obstacle are covered
                    conservatively by spheres, the distance is
                </p>}
                ko={<p>
                    단순한 경우에는 C-obstacle을 직접 만들 수 있다. <strong>원형 mobile robot</strong>은 모든 장애물을
                    로봇 반지름만큼 <strong>확장(grow)</strong>하면 점으로 취급할 수 있다. 평행이동만 하는{" "}
                    <strong>다각형 로봇</strong>은 로봇을 장애물 경계에 붙여 한 바퀴 돌리며 기준점의 자취를 그리면 다각형
                    C-obstacle이 나온다. 같은 로봇이 <strong>회전</strong>까지 하면 C-space는{" "}
                    <InlineMath math='(x, y, \theta)'/>가 되고, C-obstacle은 각도별 다각형 단면을 쌓은 3차원 영역이 된다.
                    이처럼 정확한 표현은 금방 복잡해지므로 planner는 대신 <strong>collision detection</strong>을 쓴다. 로봇과
                    장애물을 여유 있게 구들로 덮으면 거리는 다음과 같다.
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`d(q, \\mathcal{B}) = \\min_{i,j}\\; \\lVert r_i(q) - b_j \\rVert - R_i - B_j`}/>
            </div>
            <Terms>
                <Term math='d(q, \mathcal{B})'
                      en={<>new term: conservative distance between the robot at <InlineMath math='q'/> and the obstacle</>}
                      ko={<>새로 추가된 항. <InlineMath math='q'/>에 있는 로봇과 장애물 사이의 보수적인 거리</>}/>
                <Term math='r_i(q), R_i'
                      en={<>center and radius of robot sphere <InlineMath math='i'/>, the center from forward kinematics</>}
                      ko={<>로봇 쪽 구 <InlineMath math='i'/>의 중심과 반지름. 중심은 forward kinematics로 구한다</>}/>
                <Term math='b_j, B_j'
                      en={<>center and radius of obstacle sphere <InlineMath math='j'/></>}
                      ko={<>장애물 쪽 구 <InlineMath math='j'/>의 중심과 반지름</>}/>
            </Terms>
            <T
                en={<p>
                    where <InlineMath math='r_i(q), R_i'/> are the robot's sphere centers and radii and{" "}
                    <InlineMath math='b_j, B_j'/> the obstacle's. Positive means clear, zero contact, negative
                    penetration. Because the spheres cover the bodies completely, a configuration reported free is actually free. Checking
                    a motion segment, not just a configuration, is done by sampling the segment finely and growing
                    the robot enough to cover the gaps between samples.
                </p>}
                ko={<p>
                    여기서 <InlineMath math='r_i(q), R_i'/>는 로봇 쪽 구의 중심과 반지름,{" "}
                    <InlineMath math='b_j, B_j'/>는 장애물 쪽 구의 중심과 반지름이다. 양수면 떨어져 있고, 0이면
                    접촉, 음수면 penetration이다. 구들이 물체를 완전히 덮으므로 충돌이 없다고 나오면 실제로도 충돌이 없다. 운동
                    구간 전체를 검사할 때는 구간을 잘게 sample하고, sample 사이의 틈을 덮을 만큼 로봇을 확장해 검사한다.
                </p>}
            />
            <T
                en={<p>
                    The required growth follows from a bound on the motion of the robot. When joint{" "}
                    <InlineMath math='i'/> turns by <InlineMath math='\Delta\theta_i'/>, no point of the arm moves
                    farther than <InlineMath math='\varrho_i|\Delta\theta_i|'/>, where <InlineMath math='\varrho_i'/> is
                    the largest distance from axis <InlineMath math='i'/> to any point beyond it. The contributions of
                    the joints add, so between two samples every point moves at most
                </p>}
                ko={<p>
                    얼마나 확장해야 하는지는 로봇이 움직이는 거리의 상한에서 나온다. 관절 <InlineMath math='i'/>가{" "}
                    <InlineMath math='\Delta\theta_i'/>만큼 돌 때 팔의 어떤 점도{" "}
                    <InlineMath math='\varrho_i|\Delta\theta_i|'/>보다 멀리 움직이지 않는다.{" "}
                    <InlineMath math='\varrho_i'/>는 축 <InlineMath math='i'/>에서 그 바깥쪽의 가장 먼 점까지의 거리다.
                    관절들의 영향을 더하면, 두 sample 사이에서 모든 점이 움직이는 거리는 다음 값 이하다.
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\Delta = \sum_{i=1}^n \varrho_i\,|\Delta\theta_i|'/>
            </div>
            <Terms>
                <Term math='\Delta'
                      en={<>new term: upper bound on the displacement of any point of the robot between two samples</>}
                      ko={<>새로 추가된 항. 두 sample 사이에서 로봇의 점이 움직이는 거리의 상한</>}/>
                <Term math='\varrho_i'
                      en={<>new term: largest distance of a moved point from axis <InlineMath math='i'/>, over all postures</>}
                      ko={<>새로 추가된 항. 모든 자세에 대해, 축 <InlineMath math='i'/>에서 움직이는 점까지의 최대 거리</>}/>
            </Terms>
            <T
                en={<p>
                    Every configuration between the samples is within <InlineMath math='\Delta/2'/> of one of them, so
                    checking the samples with spheres enlarged by <InlineMath math='\Delta/2'/> guarantees a free
                    segment. For the arm in the figure, with link lengths 1 and 0.8, steps of{" "}
                    <InlineMath math='1^\circ'/> in both joints give{" "}
                    <InlineMath math='\Delta = (1.8 + 0.8)\cdot 0.01745 = 0.045'/>. A check without this margin can miss
                    an obstacle thinner than the step.
                </p>}
                ko={<p>
                    sample 사이의 모든 configuration은 둘 중 하나에서 <InlineMath math='\Delta/2'/> 이내에 있다.
                    그러므로 반지름을 <InlineMath math='\Delta/2'/>만큼 키운 구로 sample만 검사해도 구간 전체에 충돌이
                    없음이 보장된다. 그림의 팔은 링크 길이가 1과 0.8이므로 두 관절을 <InlineMath math='1^\circ'/>씩
                    움직이면 <InlineMath math='\Delta = (1.8 + 0.8)\cdot 0.01745 = 0.045'/>다. 이 여유 없이 검사하면
                    간격보다 얇은 장애물을 놓칠 수 있다.
                </p>}
            />

            <T en={<h2>Graph Search: A*</h2>} ko={<h2>Graph Search: A*</h2>}/>
            <T
                en={<p>
                    Most planners eventually represent <InlineMath math='\mathcal{C}_{\mathrm{free}}'/> as a{" "}
                    <strong>graph</strong>: nodes are configurations, edges are feasible motions (weighted by cost),
                    and a motion plan is a path in the graph. <strong>A*</strong> finds a minimum-cost path
                    efficiently. It keeps a sorted list OPEN of frontier nodes, a list CLOSED of finished nodes, the
                    best known cost-so-far <InlineMath math='\texttt{past\_cost}'/>, and parent links. The loop:
                </p>}
                ko={<p>
                    대부분의 planner는 <InlineMath math='\mathcal{C}_{\mathrm{free}}'/>를{" "}
                    <strong>그래프</strong>로 나타낸다. 노드는 configuration, edge는 비용이 붙은 실현 가능한
                    운동이고, motion plan은 그래프 위의 경로다. <strong>A*</strong>는 최소 비용 경로를 효율적으로 찾는
                    알고리즘이다. Frontier 노드를 정렬해 둔 OPEN list, 처리가 끝난 노드의 CLOSED list, 지금까지 찾은
                    최소 비용 <InlineMath math='\texttt{past\_cost}'/>, parent 링크를 유지하면서 다음 과정을 반복한다:
                </p>}
            />
            <ol className="list-decimal pl-6 space-y-1">
                <li>
                    <T
                        en={<span>Pop the OPEN node minimizing the <strong>estimated total cost</strong></span>}
                        ko={<span><strong>estimated total cost</strong>가 가장 작은 OPEN 노드를 꺼낸다</span>}
                    />
                    <BlockMath math={`\\texttt{est\\_total\\_cost} = \\texttt{past\\_cost} + \\texttt{heuristic\\_cost\\_to\\_go}`}/>
                    <T
                        en={<span>where the heuristic is an <strong>optimistic</strong> (never overestimating) guess
                            of the remaining cost, e.g., straight-line distance ignoring obstacles. Because this
                            loop never reopens a CLOSED node, the heuristic must also be consistent, as
                            explained below.</span>}
                        ko={<span>여기서 heuristic은 남은 비용을 <strong>optimistic</strong>으로, 즉 실제보다 크지 않게
                            추정한 값이다. 예를 들어 장애물을 무시한 직선거리를 쓴다. 이 과정은 CLOSED
                            노드를 다시 열지 않으므로 아래에서 설명하는 consistent 조건도 필요하다.</span>}
                    />
                </li>
                <li>
                    <T
                        en={<span>If that node is in the goal set, reconstruct the path from parent links and stop.
                            Otherwise move it to CLOSED.</span>}
                        ko={<span>그 노드가 목표 집합에 속하면 parent 링크로 경로를 복원하고 끝낸다. 아니면 CLOSED로
                            옮긴다.</span>}
                    />
                </li>
                <li>
                    <T
                        en={<span>For each neighbor not in CLOSED, if going through the current node is cheaper than
                            its best known cost, update its cost and parent and (re)insert it into OPEN. If OPEN
                            empties, there is no path.</span>}
                        ko={<span>CLOSED에 없는 각 이웃에 대해, 현재 노드를 거치는 비용이 지금까지 알려진 비용보다
                            작으면 비용과 parent를 갱신하고 OPEN에 (다시) 넣는다. OPEN이 비면 경로가 없다는 뜻이다.</span>}
                    />
                </li>
            </ol>
            <Terms>
                <Term math='\texttt{past\_cost}'
                      en={<>cost of the best path found so far from the start to the node</>}
                      ko={<>시작 노드에서 그 노드까지 지금까지 찾은 최소 비용</>}/>
                <Term math='\texttt{heuristic\_cost\_to\_go}'
                      en={<>estimate of the cost that remains to the goal</>}
                      ko={<>목표까지 남은 비용의 추정</>}/>
            </Terms>
            <T
                en={<p>
                    For the analysis write <InlineMath math='g(n)'/> for the past cost, <InlineMath math='g^*(n)'/> for
                    the true minimum cost of reaching <InlineMath math='n'/>, <InlineMath math='c(n, n^{\prime})'/> for
                    the positive cost of an edge, and <InlineMath math='h(n)'/> for the heuristic, with{" "}
                    <InlineMath math='h = 0'/> at the goal. The heuristic is <strong>admissible</strong> (optimistic) if{" "}
                    <InlineMath math='h(n)'/> never exceeds the true cost to the goal. It is <strong>consistent</strong>{" "}
                    if it obeys the triangle inequality on every edge:
                </p>}
                ko={<p>
                    분석을 위해 past cost를 <InlineMath math='g(n)'/>, <InlineMath math='n'/>까지 가는 실제 최소 비용을{" "}
                    <InlineMath math='g^*(n)'/>, edge의 양수 비용을 <InlineMath math='c(n, n^{\prime})'/>, heuristic을{" "}
                    <InlineMath math='h(n)'/>으로 쓴다. 목표에서는 <InlineMath math='h = 0'/>이다.{" "}
                    <InlineMath math='h(n)'/>이 목표까지의 실제 비용을 넘지 않으면 heuristic이{" "}
                    <strong>admissible</strong>(optimistic)하다고 한다. 모든 edge에서 다음 삼각 부등식을 만족하면{" "}
                    <strong>consistent</strong>하다고 한다.
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='h(n) \le c(n, n^{\prime}) + h(n^{\prime})'/>
            </div>
            <Terms>
                <Term math='h(n)'
                      en={<>new term: heuristic cost-to-go of node <InlineMath math='n'/></>}
                      ko={<>새로 추가된 항. 노드 <InlineMath math='n'/>의 heuristic cost-to-go</>}/>
                <Term math='c(n, n^{\prime})'
                      en={<>new term: cost of the edge from <InlineMath math='n'/> to its neighbor <InlineMath math='n^{\prime}'/></>}
                      ko={<>새로 추가된 항. <InlineMath math='n'/>에서 이웃 <InlineMath math='n^{\prime}'/>으로 가는 edge의 비용</>}/>
            </Terms>
            <T
                en={<p>
                    Adding the inequality along a path to the goal shows that a consistent heuristic is admissible. The
                    converse is false, and the loop above needs the stronger property, as this graph shows. The edges
                    are S–A (1), S–C (3), A–C (1) and C–G (3), and the heuristic is <InlineMath math='h(S) = 0'/>,{" "}
                    <InlineMath math='h(A) = 4'/>, <InlineMath math='h(C) = 0'/>. It is admissible, since the true cost
                    from A is 4. It is not consistent, since <InlineMath math='h(A) > 1 + h(C)'/>.
                </p>}
                ko={<p>
                    목표까지 가는 경로를 따라 이 부등식을 더하면 consistent한 heuristic이 admissible임을 알 수 있다.
                    역은 성립하지 않으며, 위의 과정에는 더 강한 조건인 consistent가 필요하다. 다음 그래프가 그 예다.
                    edge는 S–A (1), S–C (3), A–C (1), C–G (3)이고 heuristic은 <InlineMath math='h(S) = 0'/>,{" "}
                    <InlineMath math='h(A) = 4'/>, <InlineMath math='h(C) = 0'/>이다. A에서 목표까지의 실제 비용이
                    4이므로 admissible이지만, <InlineMath math='h(A) > 1 + h(C)'/>이므로 consistent는 아니다.
                </p>}
            />
            <div className="overflow-x-auto">
                <table className="table-center text-sm">
                    <thead>
                        <tr className="border-b border-border text-muted">
                            <th className="px-3 py-1.5"><T en={<>Heuristic</>} ko={<>Heuristic</>}/></th>
                            <th className="px-3 py-1.5"><T en={<>Nodes popped, with <InlineMath math='g + h'/></>} ko={<>꺼낸 노드와 <InlineMath math='g + h'/></>}/></th>
                            <th className="px-3 py-1.5"><T en={<>Path</>} ko={<>경로</>}/></th>
                            <th className="px-3 py-1.5"><T en={<>Cost</>} ko={<>비용</>}/></th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><T en={<>admissible only</>} ko={<>admissible만 만족</>}/></td>
                            <td className="px-3 py-1.5">S (0), C (3), A (5), G (6)</td>
                            <td className="px-3 py-1.5">S–C–G</td>
                            <td className="px-3 py-1.5"><strong>6</strong></td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><T en={<>consistent: <InlineMath math='h = 4, 3.5, 3'/> at S, A, C</>} ko={<>consistent: S, A, C에서 <InlineMath math='h = 4, 3.5, 3'/></>}/></td>
                            <td className="px-3 py-1.5">S (4), A (4.5), C (5), G (5)</td>
                            <td className="px-3 py-1.5">S–A–C–G</td>
                            <td className="px-3 py-1.5"><strong>5</strong></td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <T
                en={<p>
                    In the first run C is closed with cost 3 before A is expanded, and the better cost 2 found through A
                    is discarded. Two remedies exist: a consistent heuristic, or moving a CLOSED node back to OPEN
                    whenever a cheaper path to it is found. With reopening an admissible heuristic is sufficient.
                    Straight-line and Manhattan distances on a grid are consistent.
                </p>}
                ko={<p>
                    첫째 경우에는 A를 확장하기 전에 C가 비용 3으로 CLOSED에 들어가서, A를 거치는 더 작은 비용 2가
                    버려진다. 해결 방법은 두 가지다. consistent한 heuristic을 쓰거나, 더 싼 경로가 나올 때마다 CLOSED
                    노드를 OPEN으로 되돌리면 된다. 되돌리는 경우에는 admissible이면 충분하다. grid의 직선거리와
                    Manhattan 거리는 consistent하다.
                </p>}
            />
            <Theorem title={<T en={<>cost of the path found</>} ko={<>찾은 경로의 비용</>}/>}>
                <T
                    en={<p>
                        Let <InlineMath math='h'/> be consistent and order OPEN by <InlineMath math='g + \eta h'/> with{" "}
                        <InlineMath math='\eta \ge 1'/>. Whenever a node <InlineMath math='n'/> is popped,{" "}
                        <InlineMath math='g(n) \le \eta\,g^*(n)'/>. In particular, A* (<InlineMath math='\eta = 1'/>)
                        returns an optimal path, and an inflated heuristic returns a path of at most{" "}
                        <InlineMath math='\eta'/> times the optimal cost.
                    </p>}
                    ko={<p>
                        <InlineMath math='h'/>가 consistent하고 OPEN을 <InlineMath math='g + \eta h'/>,{" "}
                        <InlineMath math='\eta \ge 1'/>의 순으로 정렬한다고 하자. 노드 <InlineMath math='n'/>을 꺼낼 때마다{" "}
                        <InlineMath math='g(n) \le \eta\,g^*(n)'/>이다. 특히 A*(<InlineMath math='\eta = 1'/>)는 최적 경로를
                        주고, heuristic을 <InlineMath math='\eta'/>배로 키우면 최적 비용의 <InlineMath math='\eta'/>배
                        이하인 경로를 준다.
                    </p>}
                />
            </Theorem>
            <Proof>
                <T
                    en={<p>
                        Use induction over the order of popping. The start has <InlineMath math='g = g^* = 0'/>. Let{" "}
                        <InlineMath math='n'/> be popped next, take an optimal path from the start to{" "}
                        <InlineMath math='n'/>, and let <InlineMath math='n_i'/> be the first node on it that is not in
                        CLOSED. Its predecessor <InlineMath math='n_{i-1}'/> is in CLOSED, so{" "}
                        <InlineMath math='g(n_{i-1}) \le \eta g^*(n_{i-1})'/> by the induction hypothesis, and expanding it
                        gave
                    </p>}
                    ko={<p>
                        꺼내는 순서에 대한 귀납법을 쓴다. 시작 노드에서는 <InlineMath math='g = g^* = 0'/>이다. 다음에
                        꺼내는 노드를 <InlineMath math='n'/>이라 하고, 시작 노드에서 <InlineMath math='n'/>으로 가는 최적
                        경로에서 CLOSED에 없는 첫 노드를 <InlineMath math='n_i'/>라 한다. 바로 앞의{" "}
                        <InlineMath math='n_{i-1}'/>은 CLOSED에 있으므로 귀납 가정에 따라{" "}
                        <InlineMath math='g(n_{i-1}) \le \eta g^*(n_{i-1})'/>이고, 이 노드를 확장할 때
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='g(n_i) \le g(n_{i-1}) + c(n_{i-1}, n_i) \le \eta\,g^*(n_{i-1}) + c(n_{i-1}, n_i) \le \eta\,g^*(n_i)'/>
                </div>
                <Terms>
                    <Term math='g, g^*'
                          en={<>new term: best known cost and true minimum cost from the start</>}
                          ko={<>새로 추가된 항. 지금까지 알려진 최소 비용과 실제 최소 비용. 시작 노드에서 잰다</>}/>
                    <Term math='\eta'
                          en={<>inflation factor of the heuristic, <InlineMath math='\eta \ge 1'/></>}
                          ko={<>heuristic에 곱하는 계수. <InlineMath math='\eta \ge 1'/></>}/>
                </Terms>
                <T
                    en={<p>
                        So <InlineMath math='n_i'/> is in OPEN. If <InlineMath math='n_i = n'/> the claim holds. Otherwise{" "}
                        <InlineMath math='n'/> was preferred to <InlineMath math='n_i'/>, and applying consistency along the
                        optimal path from <InlineMath math='n_i'/> to <InlineMath math='n'/>,{" "}
                        <InlineMath math='h(n_i) \le g^*(n) - g^*(n_i) + h(n)'/>:
                    </p>}
                    ko={<p>
                        가 성립한다. 따라서 <InlineMath math='n_i'/>는 OPEN에 있다. <InlineMath math='n_i = n'/>이면 증명이
                        끝난다. 아니면 <InlineMath math='n_i'/>보다 <InlineMath math='n'/>을 먼저 꺼낸 것이다.{" "}
                        <InlineMath math='n_i'/>에서 <InlineMath math='n'/>으로 가는 최적 경로를 따라 consistent 조건을
                        적용하면 <InlineMath math='h(n_i) \le g^*(n) - g^*(n_i) + h(n)'/>이므로
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='g(n) + \eta h(n) \le g(n_i) + \eta h(n_i) \le \eta\big(g^*(n_i) + h(n_i)\big) \le \eta\big(g^*(n) + h(n)\big)'/>
                </div>
                <T
                    en={<p>
                        Subtracting <InlineMath math='\eta h(n)'/> gives <InlineMath math='g(n) \le \eta g^*(n)'/>.
                    </p>}
                    ko={<p>
                        양변에서 <InlineMath math='\eta h(n)'/>을 빼면 <InlineMath math='g(n) \le \eta g^*(n)'/>이다.
                    </p>}
                />
            </Proof>
            <T
                en={<p>
                    Special cases follow from the choice of <InlineMath math='h'/>. With <InlineMath math='h = 0'/> the
                    method is <strong>Dijkstra's algorithm</strong>, which expands every node with{" "}
                    <InlineMath math='g^*'/> smaller than the cost of the goal. If all edges also have equal cost, it
                    becomes breadth-first search. A larger consistent <InlineMath math='h'/> expands fewer nodes. With a
                    heap for OPEN the time is <InlineMath math='O(|E|\log|V|)'/> in the worst case, and memory for the
                    visited nodes is usually the limit in practice. Among nodes with equal <InlineMath math='g + h'/> it
                    is advantageous to pop the one with the larger <InlineMath math='g'/>, since it is closer to the
                    goal. The algorithm and its optimality are due to Hart, Nilsson and Raphael
                    (<a href="https://doi.org/10.1109/TSSC.1968.300136" target="_blank" rel="noopener noreferrer">A Formal Basis for the Heuristic Determination of Minimum Cost Paths</a>,
                    1968). Likhachev, Gordon and Thrun use the bound <InlineMath math='\eta'/> in an anytime planner
                    that lowers <InlineMath math='\eta'/> while time remains
                    (<a href="https://papers.nips.cc/paper/2382-ara-anytime-a-with-provable-bounds-on-sub-optimality" target="_blank" rel="noopener noreferrer">ARA*</a>,
                    2003).
                </p>}
                ko={<p>
                    <InlineMath math='h'/>를 어떻게 고르는지에 따라 특수한 경우가 나온다. <InlineMath math='h = 0'/>이면{" "}
                    <strong>Dijkstra 알고리즘</strong>이고, <InlineMath math='g^*'/>가 목표의 비용보다 작은 모든 노드를
                    확장한다. 여기서 edge 비용까지 모두 같으면 breadth-first search가 된다. consistent한 범위에서{" "}
                    <InlineMath math='h'/>가 클수록 확장하는 노드가 적다. OPEN을 heap으로 구현하면 최악의 경우 시간은{" "}
                    <InlineMath math='O(|E|\log|V|)'/>이고, 실제로는 방문한 노드를 저장하는 메모리가 먼저 한계에 이르는
                    경우가 많다. <InlineMath math='g + h'/>가 같은 노드 중에서는 <InlineMath math='g'/>가 큰 쪽이 목표에
                    가까우므로 그쪽을 먼저 꺼내는 것이 유리하다. 이 알고리즘과 최적성은 Hart, Nilsson, Raphael의{" "}
                    <a href="https://doi.org/10.1109/TSSC.1968.300136" target="_blank" rel="noopener noreferrer">A Formal Basis for the Heuristic Determination of Minimum Cost Paths</a>(1968)에서
                    나왔다. Likhachev, Gordon, Thrun은 상한 <InlineMath math='\eta'/>를 이용해, 시간이 남는 동안{" "}
                    <InlineMath math='\eta'/>를 줄여 가는 anytime planner를
                    제안했다(<a href="https://papers.nips.cc/paper/2382-ara-anytime-a-with-provable-bounds-on-sub-optimality" target="_blank" rel="noopener noreferrer">ARA*</a>,
                    2003).
                </p>}
            />
            <T
                en={<p>
                    The figure compares the three choices on the same map. Dijkstra explores 369 cells and A* with the
                    Manhattan distance 80, both with the optimal cost 34. The heuristic inflated by{" "}
                    <InlineMath math='\eta = 3'/> explores 83 cells and returns cost 40, within the bound of 102. On
                    this map inflation does not reduce the work, because the search first runs into a dead end:
                </p>}
                ko={<p>
                    아래 그림은 같은 지도에서 세 가지를 비교한다. Dijkstra는 369칸, Manhattan 거리를 쓴 A*는 80칸을
                    탐색하고 둘 다 최적 비용 34를 준다. <InlineMath math='\eta = 3'/>배로 키운 heuristic은 83칸을
                    탐색하고 비용 40을 주며, 이는 상한 102보다 작다. 이 지도에서는 탐색이 먼저 막다른 곳으로 들어가므로
                    heuristic을 키워도 계산이 줄지 않는다.
                </p>}
            />
            <GridAStar/>

            <T en={<h2>Grid Methods</h2>} ko={<h2>Grid 방법</h2>}/>
            <T
                en={<p>
                    The figure above already used the simplest discretization: an <InlineMath math='n'/>-dimensional
                    grid with <InlineMath math='k'/> points per axis. Several details matter. Neighbors can be{" "}
                    <strong>4-connected</strong> or <strong>8-connected</strong> (diagonals cost{" "}
                    <InlineMath math='\sqrt 2'/>, or costs 5 and 7 if integers are preferred). With axis-aligned motion, the{" "}
                    <strong>Manhattan distance</strong> (city blocks) is a better heuristic than the Euclidean distance. A
                    step is added only if it is collision-free. The result is resolution-complete and, subject to the
                    allowed motions, optimal. If many queries share one goal, a <strong>wavefront</strong> pass
                    labels every free cell once with its distance to the goal, breadth-first. After that, a path from any
                    cell is found by moving to neighbors with lower values. Below, wait until every free cell is labeled, then click
                    any cell:
                </p>}
                ko={<p>
                    위 그림은 가장 단순한 이산화인, 축마다 <InlineMath math='k'/>개의 점을 둔{" "}
                    <InlineMath math='n'/>차원 grid를 썼다. 정해야 할 것이 몇 가지 있다. 이웃은{" "}
                    <strong>4-connected</strong> 또는 <strong>8-connected</strong>로 잡는다. 8-connected에서 대각선
                    비용은 <InlineMath math='\sqrt 2'/>이고, 정수로 쓰려면 직선 5, 대각선 7로 둔다. 축 방향으로만
                    움직인다면 Euclidean 거리보다 <strong>Manhattan 거리</strong>가 더 좋은 heuristic이다. 이웃으로
                    가는 이동은 충돌이 없을 때만 추가한다. 이렇게 하면 resolution-complete이고, 허용된 이동 안에서
                    최적이다. 같은 목표에 대한 query가 많다면 <strong>wavefront</strong> 방법을 쓴다. breadth-first search를 한
                    번 돌려 모든 빈 셀에 목표까지의 거리를 적어 두면, 그다음부터는 어느 셀에서든 값이 작은 이웃으로 따라가기만
                    하면 된다. 아래에서 거리 계산이 끝난 뒤 아무 셀이나 클릭하면 경로가 표시된다:
                </p>}
            />
            <WavefrontPlanner/>
            <T
                en={<p>
                    <strong>Cost of the discretization.</strong> A grid with <InlineMath math='k'/> points per axis has{" "}
                    <InlineMath math='k^n'/> nodes. At a resolution of <InlineMath math='10^\circ'/>,{" "}
                    <InlineMath math='k = 36'/>, a 2R arm needs <InlineMath math='36^2 = 1296'/> nodes and a 6R arm{" "}
                    <InlineMath math='36^6 = 2.2\times10^9'/>, each with a collision check. Halving the spacing
                    multiplies the number by <InlineMath math='2^n'/>, which is 64 for the 6R arm.
                    Resolution-completeness also has a precise meaning that is easy to overread. A narrow passage that
                    contains no grid edge is reported as blocked, and the planner cannot distinguish this from a true
                    absence of paths.
                </p>}
                ko={<p>
                    <strong>이산화의 비용.</strong> 축마다 점이 <InlineMath math='k'/>개인 grid에는 노드가{" "}
                    <InlineMath math='k^n'/>개 있다. 해상도가 <InlineMath math='10^\circ'/>이면{" "}
                    <InlineMath math='k = 36'/>이다. 2R 팔에는 노드가 <InlineMath math='36^2 = 1296'/>개, 6R 팔에는{" "}
                    <InlineMath math='36^6 = 2.2\times10^9'/>개 필요하고, 노드마다 충돌을 검사해야 한다. 간격을 절반으로
                    줄이면 노드 수가 <InlineMath math='2^n'/>배, 6R 팔에서는 64배가 된다. resolution-complete의 의미도
                    정확히 알아 두어야 한다. grid의 edge가 하나도 지나지 않는 좁은 통로는 막힌 것으로 처리되고,
                    planner는 이것을 경로가 정말 없는 경우와 구별하지 못한다.
                </p>}
            />
            <T
                en={<p>
                    There are two common extensions. <strong>Multi-resolution grids</strong> (quadtrees in 2D, octrees
                    in 3D) subdivide cells only near obstacles, representing the same detail with far fewer cells.{" "}
                    <strong>Motion constraints</strong> are handled by discretizing the <em>controls</em> instead
                    of the neighbors: integrate each discrete control (car steering choices, or joint-acceleration
                    grid points inside the feasible set <InlineMath math='A(q, \dot q)'/>) for a short{" "}
                    <InlineMath math='\Delta t'/>, prune nodes that land in an already-occupied cell, and search
                    Dijkstra-style. The plan then respects what the car or arm can actually do, but the complexity
                    still grows exponentially with dimension. The sampling methods in the next section address this.
                </p>}
                ko={<p>
                    Grid 방법은 두 방향으로 확장된다. <strong>multi-resolution grid</strong>(2D는 quadtree, 3D는 octree)는
                    장애물 근처의 셀만 잘게 나누어 같은 정밀도를 훨씬 적은 셀로 표현한다. <strong>motion constraint</strong>가
                    있으면 이웃 대신 <em>제어</em>를 이산화한다. 자동차라면 조향 후보가, 팔이라면 실현 가능 집합{" "}
                    <InlineMath math='A(q, \dot q)'/> 안의 관절 가속도 grid 점이 이산 제어가 된다. 각 제어를 짧은 시간{" "}
                    <InlineMath math='\Delta t'/> 동안 적분하고, 이미 다른 노드가 있는 셀에 도달한 노드는 버리면서
                    Dijkstra 방식으로 탐색한다. 자동차나 팔이 실제로 할 수 있는 운동만으로 계획하지만, 복잡도는 여전히
                    차원에 지수적으로 늘어난다. 다음 절의 sampling 방법은 이 문제를 줄이기 위한 것이다.
                </p>}
            />

            <T en={<h2>Sampling Methods: RRT and PRM</h2>} ko={<h2>Sampling 방법: RRT와 PRM</h2>}/>
            <T
                en={<p>
                    Sampling methods give up the grid's resolution-optimality for speed in high dimensions. They sample the
                    space, keep the free samples, and connect them into a tree or graph. The <strong>RRT</strong> grows a
                    tree from <InlineMath math='x_{\mathrm{start}}'/> by repeating four steps: sample{" "}
                    <InlineMath math='x_{\mathrm{samp}}'/> (nearly uniform, with a slight goal bias), find the{" "}
                    <strong>nearest</strong> tree node, <strong>steer</strong> a small step <InlineMath math='d'/>{" "}
                    toward the sample, and add the new node if the step is collision-free. Uniform samples "pull" the
                    tree into unexplored space, which is why it explores rapidly. Each step involves a design
                    choice. "Nearest" needs a distance metric that respects motion constraints: for a car, a point 2 m
                    behind is easier to reach than one 1 m to the side. The local planner can be a straight line,
                    discretized controls, or car-specific curves. Try the parameters below. Goal bias and step{" "}
                    <InlineMath math='d'/> change the shape of the RRT and how quickly it succeeds. Lowering the PRM's
                    sample count <InlineMath math='N'/> or neighbor count <InlineMath math='k'/> can disconnect the
                    roadmap, so the start-goal query fails:
                </p>}
                ko={<p>
                    Sampling 방법은 grid가 주는 해상도 최적성을 포기하는 대신 고차원에서 빠르다. 공간에서 sample을 뽑아 충돌
                    없는 것만 남기고 트리나 그래프로 연결한다. <strong>RRT</strong>는{" "}
                    <InlineMath math='x_{\mathrm{start}}'/>에서 시작하는 트리를 네 단계의 반복으로 키운다. 먼저 sample{" "}
                    <InlineMath math='x_{\mathrm{samp}}'/>을 뽑는다. 거의 균일하게 뽑되 목표 쪽으로 약간 치우치게 한다(goal
                    bias). 다음으로 트리에서 <strong>가장 가까운</strong> 노드를 찾고, sample 쪽으로 작은 거리{" "}
                    <InlineMath math='d'/>만큼 <strong>steer</strong>한다. 이 이동에 충돌이 없으면 새 노드를 추가한다.
                    균일한 sample이 트리를 아직 탐색하지 않은 공간으로 끌어당기기 때문에 빠르게 퍼져 나간다. 단계마다 정할
                    것이 있다. "가장 가까운" 노드를 고르는 거리는 motion constraint를 반영해야 한다. 자동차라면 1 m 옆보다 2 m
                    뒤가 더 가기 쉬운 곳이다. Local planner로는 직선, 이산 제어, 자동차 전용 곡선 등을 쓸 수 있다.
                    아래에서 파라미터를 바꿀 수 있다. RRT는 goal bias와 step 크기 <InlineMath math='d'/>에 따라 트리 모양과
                    경로를 찾는 속도가 달라진다. PRM은 sample 수 <InlineMath math='N'/>이나 이웃 수{" "}
                    <InlineMath math='k'/>를 줄이면 roadmap이 끊겨 시작점과 목표점을 잇지 못할 수 있다:
                </p>}
            />
            <SamplingPlanners/>
            <T
                en={<p>
                    <strong>Why the RRT spreads.</strong> A node is extended when the random sample is closer to it than
                    to any other node, that is, when the sample falls in its Voronoi cell. With uniform sampling the
                    probability of extending a node is therefore the volume of its Voronoi cell divided by the volume of
                    the space. Nodes at the frontier of the tree have the largest cells and are extended most often. The
                    goal bias shifts some of this probability toward the goal. If it is too large, the tree keeps
                    extending into an obstacle between the tree and the goal.
                </p>}
                ko={<p>
                    <strong>RRT가 퍼지는 이유.</strong> 노드는 무작위 sample이 다른 어떤 노드보다 그 노드에 가까울 때,
                    즉 sample이 그 노드의 Voronoi cell에 떨어질 때 확장된다. 따라서 균일하게 sample하면 노드가 확장될
                    확률은 Voronoi cell의 부피를 공간 전체의 부피로 나눈 값이다. 트리 가장자리의 노드는 cell이 가장
                    크므로 가장 자주 확장된다. goal bias는 이 확률의 일부를 목표 쪽으로 옮긴다. 너무 크게 잡으면 트리와
                    목표 사이에 있는 장애물 쪽으로 계속 확장을 시도하게 된다.
                </p>}
            />
            <T
                en={<p>
                    <strong>Probabilistic completeness, made quantitative.</strong> The statement that the failure
                    probability goes to zero can be proved for the PRM in a few lines, and the proof shows what the
                    convergence rate depends on.
                </p>}
                ko={<p>
                    <strong>Probabilistic completeness의 정량적 표현.</strong> PRM에서는 실패 확률이 0으로 간다는 것을
                    짧게 증명할 수 있고, 증명에서 수렴 속도가 무엇에 달려 있는지도 알 수 있다.
                </p>}
            />
            <Theorem title={<T en={<>failure probability of a PRM</>} ko={<>PRM의 실패 확률</>}/>}>
                <T
                    en={<p>
                        Suppose a path of length <InlineMath math='L'/> from start to goal keeps a distance of at least{" "}
                        <InlineMath math='\delta'/> from all C-obstacles. A PRM draws <InlineMath math='N'/> independent
                        uniform samples from <InlineMath math='\mathcal{C}_{\mathrm{free}}'/> and connects every pair closer
                        than <InlineMath math='3\delta/2'/> by a straight segment if it is free. Then
                    </p>}
                    ko={<p>
                        시작점에서 목표점으로 가는 길이 <InlineMath math='L'/>인 경로가 모든 C-obstacle에서{" "}
                        <InlineMath math='\delta'/> 이상 떨어져 있다고 하자. PRM은{" "}
                        <InlineMath math='\mathcal{C}_{\mathrm{free}}'/>에서 독립인 균일 sample <InlineMath math='N'/>개를
                        뽑고, 거리가 <InlineMath math='3\delta/2'/> 이하인 모든 쌍을 충돌이 없으면 직선으로 연결한다. 그러면
                        다음이 성립한다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='P(\text{failure}) \le m\,(1 - \mu)^N, \qquad m = \Big\lceil\frac{2L}{\delta}\Big\rceil - 1, \qquad \mu = \frac{V_n\,(\delta/2)^n}{\operatorname{vol}(\mathcal{C}_{\mathrm{free}})}'/>
                </div>
                <Terms>
                    <Term math='\delta'
                          en={<>new term: clearance of the path (not the angle used in the obstacle example)</>}
                          ko={<>새로 추가된 항. 경로와 장애물 사이의 clearance. 앞의 장애물 예제에서 쓴 각과는 다른 기호다</>}/>
                    <Term math='L'
                          en={<>new term: length of the path</>}
                          ko={<>새로 추가된 항. 경로의 길이</>}/>
                    <Term math='m'
                          en={<>new term: number of balls placed along the path</>}
                          ko={<>새로 추가된 항. 경로를 따라 놓은 공의 개수</>}/>
                    <Term math='\mu'
                          en={<>new term: probability that one sample falls in a given ball</>}
                          ko={<>새로 추가된 항. sample 하나가 정해진 공에 떨어질 확률</>}/>
                    <Term math='V_n'
                          en={<>new term: volume of the unit ball in dimension <InlineMath math='n'/>, <InlineMath math='\pi'/> for <InlineMath math='n = 2'/></>}
                          ko={<>새로 추가된 항. <InlineMath math='n'/>차원 단위 공의 부피. <InlineMath math='n = 2'/>이면 <InlineMath math='\pi'/></>}/>
                </Terms>
            </Theorem>
            <Proof>
                <T
                    en={<p>
                        Place points <InlineMath math='x_1, \dots, x_m'/> on the path at spacing at most{" "}
                        <InlineMath math='\delta/2'/>, and around each a ball of radius <InlineMath math='\delta/2'/>.
                        Suppose every ball contains a sample <InlineMath math='y_i'/>. Then <InlineMath math='y_i'/> and{" "}
                        <InlineMath math='y_{i+1}'/> are both within <InlineMath math='\delta'/> of{" "}
                        <InlineMath math='x_i'/>: the first by construction, the second because{" "}
                        <InlineMath math='\|y_{i+1} - x_{i+1}\| \le \delta/2'/> and{" "}
                        <InlineMath math='\|x_{i+1} - x_i\| \le \delta/2'/>. The ball of radius <InlineMath math='\delta'/>{" "}
                        about <InlineMath math='x_i'/> is free and convex, so the segment between the two samples is free.
                        Its length is at most <InlineMath math='3\delta/2'/>, so the PRM contains it. The same argument
                        connects start and goal to the first and last sample.
                    </p>}
                    ko={<p>
                        경로 위에 간격이 <InlineMath math='\delta/2'/> 이하가 되게 점 <InlineMath math='x_1, \dots, x_m'/>을
                        놓고, 각 점을 중심으로 반지름 <InlineMath math='\delta/2'/>인 공을 둔다. 모든 공에 sample{" "}
                        <InlineMath math='y_i'/>가 있다고 하자. <InlineMath math='y_i'/>와 <InlineMath math='y_{i+1}'/>은
                        모두 <InlineMath math='x_i'/>에서 <InlineMath math='\delta'/> 이내에 있다. 앞의 것은 공의 정의에서
                        나오고, 뒤의 것은 <InlineMath math='\|y_{i+1} - x_{i+1}\| \le \delta/2'/>,{" "}
                        <InlineMath math='\|x_{i+1} - x_i\| \le \delta/2'/>에서 나온다. <InlineMath math='x_i'/>를 중심으로
                        반지름 <InlineMath math='\delta'/>인 공은 장애물과 만나지 않고 convex이므로 두 sample을 잇는
                        선분에도 충돌이 없다. 길이가 <InlineMath math='3\delta/2'/> 이하이므로 PRM은 이 edge를 갖는다.
                        시작점과 목표점도 같은 이유로 첫 sample과 마지막 sample에 연결된다.
                    </p>}
                />
                <T
                    en={<p>
                        The PRM can therefore fail only if some ball is empty. One ball is empty with probability{" "}
                        <InlineMath math='(1 - \mu)^N'/>, and the probability that at least one of <InlineMath math='m'/> is
                        empty is at most the sum.
                    </p>}
                    ko={<p>
                        따라서 PRM은 어떤 공이 비어 있을 때만 실패할 수 있다. 공 하나가 빌 확률은{" "}
                        <InlineMath math='(1 - \mu)^N'/>이고, <InlineMath math='m'/>개 중 하나라도 빌 확률은 그 합 이하다.
                    </p>}
                />
            </Proof>
            <Example title={<T en={<>how many samples</>} ko={<>필요한 sample 수</>}/>}>
                <T
                    en={<p>
                        In the unit square with free area 0.8, let <InlineMath math='L = 1'/> and{" "}
                        <InlineMath math='\delta = 0.1'/>. Then <InlineMath math='m = 19'/>,{" "}
                        <InlineMath math='\mu = \pi\cdot 0.05^2/0.8 = 0.0098'/>, and a failure probability below 1 % is
                        guaranteed by <InlineMath math='N \ge \ln(0.01/19)/\ln(1 - \mu) = 766'/> samples. In a
                        six-dimensional C-space with the same <InlineMath math='L'/>, <InlineMath math='\delta'/> and free
                        volume, <InlineMath math='\mu = 1.0\times10^{-7}'/> and the bound asks for{" "}
                        <InlineMath math='7.5\times10^7'/>.
                    </p>}
                    ko={<p>
                        빈 영역의 넓이가 0.8인 단위 정사각형에서 <InlineMath math='L = 1'/>,{" "}
                        <InlineMath math='\delta = 0.1'/>이라 하자. <InlineMath math='m = 19'/>,{" "}
                        <InlineMath math='\mu = \pi\cdot 0.05^2/0.8 = 0.0098'/>이고, sample이{" "}
                        <InlineMath math='N \ge \ln(0.01/19)/\ln(1 - \mu) = 766'/>개이면 실패 확률이 1 % 미만임이 보장된다.{" "}
                        <InlineMath math='L'/>, <InlineMath math='\delta'/>, 빈 영역의 부피가 같은 6차원 C-space에서는{" "}
                        <InlineMath math='\mu = 1.0\times10^{-7}'/>이고 상한에 따르면 <InlineMath math='7.5\times10^7'/>개가
                        필요하다.
                    </p>}
                />
                <T
                    en={<p>
                        For fixed <InlineMath math='\mu'/> the bound falls exponentially with <InlineMath math='N'/>, but{" "}
                        <InlineMath math='\mu'/> itself falls as <InlineMath math='\delta^n'/>. Sampling therefore does not
                        remove the dependence on dimension. It pays only for the clearance that the problem actually has,
                        and many problems have wide free regions, whereas a grid pays for its resolution everywhere.
                    </p>}
                    ko={<p>
                        <InlineMath math='\mu'/>가 고정되면 상한은 <InlineMath math='N'/>에 대해 지수적으로 작아지지만,{" "}
                        <InlineMath math='\mu'/> 자체가 <InlineMath math='\delta^n'/>에 비례해 작아진다. 따라서 sampling이
                        차원의 영향을 없애 주는 것은 아니다. sampling에 필요한 계산은 문제가 실제로 가진 clearance에 달려
                        있고, 빈 영역이 넓은 문제에서는 적게 든다. grid는 어디에서나 해상도만큼의 비용이 든다.
                    </p>}
                />
            </Example>
            <T
                en={<p>
                    A narrow passage is the difficult case for both families, because <InlineMath math='\delta'/> is
                    small. If all solutions must pass through a region that holds 1 % of the free volume, the chance
                    that at least one of <InlineMath math='N'/> samples lands there exceeds 99 % only for{" "}
                    <InlineMath math='N \ge 459'/>, and one sample there is usually not enough.
                </p>}
                ko={<p>
                    <InlineMath math='\delta'/>가 작은 좁은 통로는 두 방법 모두에게 어렵다. 모든 해가 빈 영역 부피의 1
                    %를 차지하는 곳을 지나야 한다면, <InlineMath math='N'/>개 중 하나라도 그곳에 떨어질 확률이 99 %를
                    넘으려면 <InlineMath math='N \ge 459'/>여야 하고, 대개 sample 하나로는 부족하다.
                </p>}
            />
            <T
                en={<p>
                    Several variants address specific weaknesses. The <strong>bidirectional RRT</strong> grows trees from both
                    ends and joins them, reaching an exact goal state faster (though for constrained systems the trees may
                    only connect approximately, and smoothing has to close the gap). <strong>RRT*</strong> keeps
                    planning after the first solution and <em>rewires</em>: each new node is connected through
                    whichever nearby node minimizes total path cost, and nearby nodes switch their parent to the new
                    node when that is cheaper, so the solution cost converges toward the optimum as samples
                    accumulate. The <strong>PRM</strong> instead precomputes an undirected <strong>roadmap</strong>{" "}
                    of <InlineMath math='\mathcal{C}_{\mathrm{free}}'/> (sample <InlineMath math='N'/> free
                    configurations, locally connect each to its <InlineMath math='k'/> nearest neighbors), and then
                    answers every query by attaching start and goal and running A*. Sampling more densely near
                    obstacles helps it find narrow passages. Both families are probabilistically complete.
                </p>}
                ko={<p>
                    약점을 보완한 변형도 있다. <strong>Bidirectional RRT</strong>는 양 끝에서 트리를 키워 서로 잇는다.
                    정확한 목표 상태에 더 빨리 도달하지만, motion constraint가 있는 시스템에서는 두 트리가 근사적으로만 이어질 수
                    있다. 그 틈은 smoothing으로 메운다. <strong>RRT*</strong>는 첫 해를 찾은 뒤에도 계속 sample하며{" "}
                    <em>rewire</em>한다. 새 노드는 근처 노드 중 전체 경로 비용이 가장 작아지는 노드에 연결하고, 근처
                    노드도 새 노드를 거치는 편이 싸면 parent를 새 노드로 바꾼다. 그래서 sample이 늘수록 해의 비용이
                    최적값으로 수렴한다. <strong>PRM</strong>은 <InlineMath math='\mathcal{C}_{\mathrm{free}}'/>의
                    무방향 <strong>roadmap</strong>을 미리 만든다. 충돌 없는 configuration{" "}
                    <InlineMath math='N'/>개를 sample하고 각각을 가장 가까운 이웃 <InlineMath math='k'/>개와 연결한다.
                    그다음부터는 query마다 시작점과 목표점을 roadmap에 붙이고 A*를 돌리면 된다. 장애물 근처를 더 촘촘히
                    sample하면 좁은 통로를 찾기 쉬워진다. RRT와 PRM은 모두 probabilistically complete다.
                </p>}
            />
            <T
                en={<p>
                    The path of a plain RRT does not improve with more samples. Karaman and Frazzoli proved that its
                    cost converges to a suboptimal value with probability 1, and that RRT* converges to the optimum if
                    the radius for rewiring shrinks no faster than a sufficiently large constant times{" "}
                    <InlineMath math='(\log N/N)^{1/n}'/>{" "}
                    (<a href="https://arxiv.org/abs/1105.1186" target="_blank" rel="noopener noreferrer">Sampling-based Algorithms for Optimal Motion Planning</a>,
                    2011). With this radius a new node is compared with about <InlineMath math='\log N'/> neighbors, so
                    the extra cost per sample is moderate. The PRM was introduced by Kavraki, Švestka, Latombe and
                    Overmars
                    (<a href="https://doi.org/10.1109/70.508439" target="_blank" rel="noopener noreferrer">Probabilistic Roadmaps for Path Planning in High-Dimensional Configuration Spaces</a>,
                    1996), and the RRT for systems with dynamics by LaValle and Kuffner
                    (<a href="https://doi.org/10.1177/02783640122067453" target="_blank" rel="noopener noreferrer">Randomized Kinodynamic Planning</a>,
                    2001).
                </p>}
                ko={<p>
                    기본 RRT가 찾은 경로는 sample을 늘려도 최적에 가까워지지 않는다. Karaman과 Frazzoli는 RRT의 비용이
                    확률 1로 최적이 아닌 값에 수렴하고, rewiring 반지름이 충분히 큰 상수에{" "}
                    <InlineMath math='(\log N/N)^{1/n}'/>을 곱한 값보다 빨리 줄지 않으면 RRT*의 비용이 최적값에 수렴함을
                    증명했다(<a href="https://arxiv.org/abs/1105.1186" target="_blank" rel="noopener noreferrer">Sampling-based Algorithms for Optimal Motion Planning</a>,
                    2011). 이 반지름을 쓰면 새 노드를 이웃 약 <InlineMath math='\log N'/>개와 비교하게 되므로 sample마다
                    늘어나는 계산이 크지 않다. PRM은 Kavraki, Švestka, Latombe, Overmars의{" "}
                    <a href="https://doi.org/10.1109/70.508439" target="_blank" rel="noopener noreferrer">Probabilistic Roadmaps for Path Planning in High-Dimensional Configuration Spaces</a>(1996)에서,
                    dynamics가 있는 시스템의 RRT는 LaValle과 Kuffner의{" "}
                    <a href="https://doi.org/10.1177/02783640122067453" target="_blank" rel="noopener noreferrer">Randomized Kinodynamic Planning</a>(2001)에서
                    소개되었다.
                </p>}
            />

            <T en={<h2>Virtual Potential Fields</h2>} ko={<h2>Virtual Potential Field</h2>}/>
            <T
                en={<p>
                    Potential fields do not search. They define a virtual potential that is low at the goal and high near
                    obstacles, and the robot follows its negative gradient in real time. The construction has three steps:
                </p>}
                ko={<p>
                    Potential field는 탐색을 하지 않는다. 목표에서 낮고 장애물 근처에서 높은 가상의 potential을 정의하고,
                    로봇이 그 값이 낮아지는 방향으로 실시간으로 움직이게 한다. 만드는 과정은 세 단계다:
                </p>}
            />
            <ol className="list-decimal pl-6 space-y-1">
                <li>
                    <T
                        en={<span>The goal gets a quadratic potential. Differentiating gives a spring-like attractive
                            force, proportional to the distance from the goal:</span>}
                        ko={<span>목표에는 quadratic potential을 둔다. 미분하면 목표까지의 거리에 비례하는, 스프링
                            같은 attractive force가 나온다:</span>}
                    />
                    <div className="overflow-x-auto">
                        <BlockMath math={`\\mathcal{P}_{\\mathrm{goal}}(q) = \\tfrac12 (q - q_{\\mathrm{goal}})^{\\mathsf T} K (q - q_{\\mathrm{goal}})
\\;\\;\\Longrightarrow\\;\\;
F_{\\mathrm{goal}}(q) = -\\frac{\\partial \\mathcal{P}_{\\mathrm{goal}}}{\\partial q} = K(q_{\\mathrm{goal}} - q)`}/>
                    </div>
                </li>
                <li>
                    <T
                        en={<span>Each obstacle <InlineMath math='\mathcal{B}'/> gets a repulsive potential that grows without bound as the
                            distance <InlineMath math='d(q, \mathcal{B})'/> shrinks. The chain rule through{" "}
                            <InlineMath math='d^{-2}'/> gives the force:</span>}
                        ko={<span>장애물 <InlineMath math='\mathcal{B}'/>마다 거리{" "}
                            <InlineMath math='d(q, \mathcal{B})'/>가 0에 가까워질수록 무한히 커지는 repulsive potential을 둔다.{" "}
                            <InlineMath math='d^{-2}'/>를 chain rule로 미분하면 힘이 나온다:</span>}
                    />
                    <div className="overflow-x-auto">
                        <BlockMath math={`\\mathcal{P}_{\\mathcal{B}}(q) = \\frac{k}{2\\,d^2(q, \\mathcal{B})}
\\;\\;\\Longrightarrow\\;\\;
F_{\\mathcal{B}}(q) = -\\frac{\\partial \\mathcal{P}_{\\mathcal{B}}}{\\partial q}
= \\frac{k}{d^3(q, \\mathcal{B})}\\,\\frac{\\partial d}{\\partial q}`}/>
                    </div>
                    <T
                        en={<span>In practice the potential is capped near obstacle boundaries, and obstacles beyond a
                            range of influence <InlineMath math='d_{\mathrm{range}}'/> are ignored.</span>}
                        ko={<span>실제로는 장애물 경계 근처에서 potential에 상한을 두고, 영향 범위{" "}
                            <InlineMath math='d_{\mathrm{range}}'/> 밖의 장애물은 무시한다.</span>}
                    />
                </li>
                <li>
                    <T
                        en={<span>Sum everything, <InlineMath math='F = F_{\mathrm{goal}} + \sum_i F_{\mathcal{B}_i}'/>,
                            and drive the robot with either a commanded force plus damping,{" "}
                            <InlineMath math='u = F(q) + B\dot q'/> (damping, with <InlineMath math='B'/>{" "}
                            negative definite), or a commanded velocity <InlineMath math='\dot q = F(q)'/> (no oscillation).</span>}
                        ko={<span>힘을 모두 더한 <InlineMath math='F = F_{\mathrm{goal}} + \sum_i F_{\mathcal{B}_i}'/>로
                            로봇을 움직인다. 힘에 damping을 더해 <InlineMath math='u = F(q) + B\dot q'/>를 명령하거나
                            (<InlineMath math='B'/>는 negative definite), 속도 <InlineMath math='\dot q = F(q)'/>를
                            직접 명령한다. 속도로 명령하면 진동하지 않는다.</span>}
                    />
                </li>
            </ol>
            <Terms>
                <Term math='q_{\mathrm{goal}}'
                      en={<>goal configuration</>}
                      ko={<>목표 configuration</>}/>
                <Term math='K'
                      en={<>new term: symmetric positive definite stiffness of the goal potential</>}
                      ko={<>새로 추가된 항. 목표 potential의 symmetric positive definite 강성 행렬</>}/>
                <Term math='k'
                      en={<>new term: gain of the repulsive potential</>}
                      ko={<>새로 추가된 항. repulsive potential의 gain</>}/>
                <Term math='d(q, \mathcal{B})'
                      en={<>distance from <InlineMath math='q'/> to the obstacle</>}
                      ko={<><InlineMath math='q'/>에서 장애물까지의 거리</>}/>
                <Term math='F'
                      en={<>sum of the virtual forces</>}
                      ko={<>virtual force의 합</>}/>
            </Terms>
            <T
                en={<p>
                    The vector <InlineMath math='\partial d/\partial q'/> in the repulsive force is the unit vector
                    pointing away from the nearest obstacle point. If <InlineMath math='c(q)'/> is that point,{" "}
                    <InlineMath math='d^2 = \|q - c\|^2'/>. Differentiating gives{" "}
                    <InlineMath math='d\,\frac{\partial d}{\partial q} = (I - \frac{\partial c}{\partial q})^{\mathsf T}(q - c)'/>,
                    and the term with <InlineMath math='\partial c/\partial q'/> vanishes because <InlineMath math='c'/>{" "}
                    can only move along the obstacle surface, orthogonally to <InlineMath math='q - c'/>. Hence{" "}
                    <InlineMath math='\partial d/\partial q = (q - c)/d'/>. The direction jumps where two obstacle
                    points are equally near, and the force is discontinuous there.
                </p>}
                ko={<p>
                    repulsive force에 있는 <InlineMath math='\partial d/\partial q'/>는 가장 가까운 장애물 점에서
                    멀어지는 방향의 단위 벡터다. 그 점을 <InlineMath math='c(q)'/>라 하면{" "}
                    <InlineMath math='d^2 = \|q - c\|^2'/>이다. 미분하면{" "}
                    <InlineMath math='d\,\frac{\partial d}{\partial q} = (I - \frac{\partial c}{\partial q})^{\mathsf T}(q - c)'/>이고,{" "}
                    <InlineMath math='c'/>는 장애물 표면을 따라 <InlineMath math='q - c'/>에 수직으로만 움직이므로{" "}
                    <InlineMath math='\partial c/\partial q'/> 항은 0이다. 따라서{" "}
                    <InlineMath math='\partial d/\partial q = (q - c)/d'/>다. 가장 가까운 점이 두 개인 곳에서는 방향이
                    갑자기 바뀌어 힘이 불연속이 된다.
                </p>}
            />
            <T
                en={<p>
                    Cutting the potential off at <InlineMath math='d_{\mathrm{range}}'/> would leave a jump in the
                    force. A form that goes to zero smoothly was used by Khatib
                    (<a href="https://doi.org/10.1177/027836498600500106" target="_blank" rel="noopener noreferrer">Real-Time Obstacle Avoidance for Manipulators and Mobile Robots</a>,
                    1986):
                </p>}
                ko={<p>
                    <InlineMath math='d_{\mathrm{range}}'/>에서 potential을 그냥 자르면 힘이 불연속이 된다. Khatib은
                    경계에서 매끄럽게 0이 되는 식을
                    썼다(<a href="https://doi.org/10.1177/027836498600500106" target="_blank" rel="noopener noreferrer">Real-Time Obstacle Avoidance for Manipulators and Mobile Robots</a>,
                    1986).
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\begin{gathered} \mathcal{P}_{\mathcal{B}}(q) = \frac k2\Big(\frac1d - \frac1{d_{\mathrm{range}}}\Big)^2 \quad (d \le d_{\mathrm{range}}), \qquad 0 \text{ otherwise} \\[6pt] F_{\mathcal{B}}(q) = k\Big(\frac1d - \frac1{d_{\mathrm{range}}}\Big)\frac1{d^2}\,\frac{\partial d}{\partial q} \end{gathered}'/>
            </div>
            <Terms>
                <Term math='d_{\mathrm{range}}'
                      en={<>new term: range of influence of the obstacle</>}
                      ko={<>새로 추가된 항. 장애물의 영향 범위</>}/>
                <Term math='d'
                      en={<>distance to the obstacle, short for <InlineMath math='d(q, \mathcal{B})'/></>}
                      ko={<>장애물까지의 거리. <InlineMath math='d(q, \mathcal{B})'/>를 줄여 쓴 것</>}/>
            </Terms>
            <T
                en={<p>
                    Both the potential and the force are zero at <InlineMath math='d = d_{\mathrm{range}}'/>, and for{" "}
                    <InlineMath math='d_{\mathrm{range}} \to \infty'/> the formula returns to{" "}
                    <InlineMath math='k/(2d^2)'/>. The range also keeps distant obstacles from displacing the minimum
                    away from the goal. This is the potential evaluated in the figure below.
                </p>}
                ko={<p>
                    <InlineMath math='d = d_{\mathrm{range}}'/>에서 potential과 힘이 모두 0이고,{" "}
                    <InlineMath math='d_{\mathrm{range}} \to \infty'/>이면 <InlineMath math='k/(2d^2)'/>로 돌아간다.
                    영향 범위를 두면 멀리 있는 장애물이 최소점을 목표에서 밀어내는 일도 없다. 아래 그림에서 계산하는
                    potential도 이 식이다.
                </p>}
            />
            <T
                en={<p>
                    The figure below draws the potential as a costmap over an occupancy-grid floorplan. If you raise the
                    range of influence <InlineMath math='d_{\mathrm{range}}'/> and the repulsion
                    gain <InlineMath math='k'/>, the potential blocks the doorway and a new local minimum appears in front of it. If
                    you then raise <InlineMath math='K'/>, the robot gets through the door but stops just short of the
                    goal, because of the repulsive force from the wall behind the goal.
                </p>}
                ko={<p>
                    아래 그림은 이 potential을 occupancy grid 평면도 위에 costmap으로 그린 것이다. 영향 범위{" "}
                    <InlineMath math='d_{\mathrm{range}}'/>와 repulsive potential의 gain <InlineMath math='k'/>를 키우면 문이 막힌 것처럼
                    되어 문 앞에 local minimum이 새로 생긴다. 그 상태에서 <InlineMath math='K'/>를 키우면 문은 통과하지만,
                    목표 뒤쪽 벽의 repulsive force 때문에 목표 바로 앞에서 멈춘다.
                </p>}
            />
            <PotentialField/>
            <T
                en={<p>
                    <strong>Convergence.</strong> With compensated gravity and <InlineMath math='u = F(q) + B\dot q'/>,
                    take the total energy <InlineMath math='E = \frac12\dot q^{\mathsf T}M(q)\dot q + \mathcal{P}(q)'/>.
                    Along the motion{" "}
                    <InlineMath math='\dot E = \dot q^{\mathsf T}(F + B\dot q) + \dot q^{\mathsf T}\frac{\partial\mathcal{P}}{\partial q} = \dot q^{\mathsf T}B\dot q \le 0'/>,
                    since <InlineMath math='F = -\partial\mathcal{P}/\partial q'/> and the velocity-product terms do no
                    net work together with <InlineMath math='\dot M'/> (Chapter 8). The energy decreases until{" "}
                    <InlineMath math='\dot q = 0'/>, and the robot can stay at rest only where{" "}
                    <InlineMath math='F(q) = 0'/>. This shows convergence to a critical point of{" "}
                    <InlineMath math='\mathcal{P}'/> and nothing more. Whether the point is the goal is a separate
                    question. Since <InlineMath math='\mathcal{P} \le E(0)'/> and <InlineMath math='\mathcal{P}'/> is
                    unbounded at the obstacles, the same argument shows that the robot does not collide.
                </p>}
                ko={<p>
                    <strong>수렴.</strong> 중력이 보상되어 있고 <InlineMath math='u = F(q) + B\dot q'/>일 때 전체 에너지{" "}
                    <InlineMath math='E = \frac12\dot q^{\mathsf T}M(q)\dot q + \mathcal{P}(q)'/>를 본다.{" "}
                    <InlineMath math='F = -\partial\mathcal{P}/\partial q'/>이고, velocity-product 항과{" "}
                    <InlineMath math='\dot M'/> 항이 하는 일은 서로 상쇄되므로(8장){" "}
                    <InlineMath math='\dot E = \dot q^{\mathsf T}(F + B\dot q) + \dot q^{\mathsf T}\frac{\partial\mathcal{P}}{\partial q} = \dot q^{\mathsf T}B\dot q \le 0'/>이다.
                    에너지는 <InlineMath math='\dot q = 0'/>이 될 때까지 줄어들고, 로봇이 계속 멈춰 있을 수 있는 곳은{" "}
                    <InlineMath math='F(q) = 0'/>인 점뿐이다. 이 논증은 <InlineMath math='\mathcal{P}'/>의 critical
                    point로 수렴한다는 것만 보인다. 그 점이 목표인지는 별개의 문제다. 한편{" "}
                    <InlineMath math='\mathcal{P} \le E(0)'/>이고 <InlineMath math='\mathcal{P}'/>는 장애물에서 한없이
                    커지므로 로봇이 충돌하지 않는다는 것도 같은 논증에서 나온다.
                </p>}
            />
            <Example title={<T en={<>when the balance point is a trap</>} ko={<>평형점이 local minimum이 되는 경우</>}/>}>
                <T
                    en={<p>
                        Let the goal be the origin, <InlineMath math='K = I'/>, <InlineMath math='k = 1'/>, with the
                        potential <InlineMath math='k/(2d^2)'/>, and let the robot start far out on the positive{" "}
                        <InlineMath math='x'/>-axis. Compare a disk of radius 0.5 centered at <InlineMath math='(2, 0)'/>{" "}
                        with a straight wall that ends at <InlineMath math='x = 2.5'/>. On the axis both have the same
                        distance <InlineMath math='d = x - 2.5'/>, and the forces balance where
                    </p>}
                    ko={<p>
                        목표를 원점, <InlineMath math='K = I'/>, <InlineMath math='k = 1'/>로 두고 potential{" "}
                        <InlineMath math='k/(2d^2)'/>을 쓴다. 로봇은 양의 <InlineMath math='x'/>축 위 먼 곳에서 출발한다.
                        중심이 <InlineMath math='(2, 0)'/>이고 반지름이 0.5인 원판과, 표면이 <InlineMath math='x = 2.5'/>에
                        있는 곧은 벽을 비교한다. 축 위에서 거리는 둘 다 <InlineMath math='d = x - 2.5'/>이고, 힘은 다음
                        점에서 평형을 이룬다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='x = \frac{1}{d^3} \;\Longrightarrow\; (2.5 + d)\,d^3 = 1 \;\Longrightarrow\; d = 0.680,\quad x = 3.180'/>
                </div>
                <Terms>
                    <Term math='x'
                          en={<>position on the axis, equal to the attractive force since <InlineMath math='K = I'/></>}
                          ko={<>축 위의 위치. <InlineMath math='K = I'/>이므로 attractive force의 크기와 같다</>}/>
                    <Term math='d'
                          en={<>distance to the obstacle surface</>}
                          ko={<>장애물 표면까지의 거리</>}/>
                </Terms>
                <T
                    en={<p>
                        The kind of critical point is decided by the second derivative in the <InlineMath math='y'/>{" "}
                        direction. In the <InlineMath math='x'/> direction it is <InlineMath math='1 + 3/d^4 = 15.0'/> for
                        both. In the <InlineMath math='y'/> direction the wall contributes nothing, so the value is{" "}
                        <InlineMath math='1 > 0'/>, and the point is a local minimum. For the disk the repulsive force{" "}
                        <InlineMath math='1/d^3 = x'/> turns with the direction from the center, which is{" "}
                        <InlineMath math='\rho = 1.180'/> away, and the value is{" "}
                        <InlineMath math='1 - x/\rho = 1 - 3.180/1.180 = -1.69 < 0'/>. The point is a saddle.
                    </p>}
                    ko={<p>
                        어떤 critical point인지는 <InlineMath math='y'/> 방향의 이계 미분으로 정해진다.{" "}
                        <InlineMath math='x'/> 방향의 값은 둘 다 <InlineMath math='1 + 3/d^4 = 15.0'/>이다. 벽은{" "}
                        <InlineMath math='y'/> 방향으로 아무 영향을 주지 않으므로 값이 <InlineMath math='1 > 0'/>이고 이
                        점은 local minimum이다. 원판에서는 repulsive force <InlineMath math='1/d^3 = x'/>의 방향이 중심에서
                        본 방향을 따라 돌고, 중심까지의 거리는 <InlineMath math='\rho = 1.180'/>이다. 값은{" "}
                        <InlineMath math='1 - x/\rho = 1 - 3.180/1.180 = -1.69 < 0'/>이므로 이 점은 saddle이다.
                    </p>}
                />
                <T
                    en={<p>
                        A robot started at <InlineMath math='(4, 0.01)'/> with <InlineMath math='\dot q = F(q)'/> passes the
                        disk and stops in front of the wall. It is the flat or concave obstacle facing the goal direction
                        that traps the robot. After passing the disk the robot comes to rest at{" "}
                        <InlineMath math='x = -0.20'/> and not at the origin, because the unlimited potential still pushes.
                        A range of influence smaller than the distance between goal and obstacle removes this error.
                    </p>}
                    ko={<p>
                        <InlineMath math='(4, 0.01)'/>에서 <InlineMath math='\dot q = F(q)'/>로 출발한 로봇은 원판은 돌아
                        지나가고 벽 앞에서는 멈춘다. 로봇을 가두는 것은 목표를 가로막는 평평하거나 오목한 장애물이다. 원판을
                        지난 로봇은 원점이 아니라 <InlineMath math='x = -0.20'/>에서 멈춘다. 영향 범위가 없는 potential이
                        계속 밀기 때문이다. 영향 범위를 목표와 장애물 사이의 거리보다 작게 잡으면 이 오차가 없어진다.
                    </p>}
                />
            </Example>
            <T
                en={<p>
                    The main weakness of the method is <strong>local minima</strong>, where attraction and repulsion cancel
                    away from the goal. There are several ways around it. The distance to the goal computed by
                    the wavefront planner has no local minima by construction. <strong>Navigation functions</strong> are smooth potentials with a
                    single minimum at the goal and nondegenerate critical points, constructible on sphere
                    worlds and extendable to star-shaped obstacles by a deformation. A potential can also serve as the
                    heuristic of a graph search, which does not get permanently stuck. Two practical notes: when{" "}
                    <InlineMath math='d(q, \mathcal{B})'/> is hard to get, put <strong>control points</strong>{" "}
                    <InlineMath math='f_i(q)'/> on the robot, compute the easy point-to-point repulsions{" "}
                    <InlineMath math='F^{\prime}_{ij} \in \mathbb{R}^3'/>, and map them to joint space by
                    virtual work, <InlineMath math='F_{ij} = J_i^{\mathsf T}(q) F^{\prime}_{ij}'/>; and a wheeled
                    robot with rolling constraints <InlineMath math='A(q)\dot q = 0'/> must project the force with
                    the same projection <InlineMath math='P(q)'/> we derived for constrained dynamics in Chapter 8.
                </p>}
                ko={<p>
                    이 방법의 가장 큰 약점은 <strong>local minimum</strong>이다. 목표가 아닌 곳에서 attractive force와 repulsive force가 상쇄되면
                    로봇이 멈춘다. 피하는 방법은 몇 가지 있다. Wavefront planner가 구한 목표까지의 거리에는 local minimum이 없다.{" "}
                    <strong>Navigation function</strong>은 목표에서만 최소가 되고 critical point가 모두 nondegenerate인
                    매끄러운 potential이다. Sphere world에서 구성할 수 있고, 공간을 변형하면 star-shaped 장애물에도 쓸 수
                    있다. Potential을 그래프 탐색의 heuristic으로 쓰는 방법도 있다. 탐색은 한곳에 영영 갇히지 않는다.
                    실제로 쓸 때 참고할 점이 두 가지 더 있다.{" "}
                    <InlineMath math='d(q, \mathcal{B})'/>를 구하기 어려우면 로봇 위에{" "}
                    <strong>control point</strong> <InlineMath math='f_i(q)'/>를 두고, 계산이 쉬운 점과 점 사이의 repulsive force{" "}
                    <InlineMath math='F^{\prime}_{ij} \in \mathbb{R}^3'/>을 구한다. 이를 virtual work로 joint space의 힘{" "}
                    <InlineMath math='F_{ij} = J_i^{\mathsf T}(q) F^{\prime}_{ij}'/>로 바꾼다. Rolling constraint{" "}
                    <InlineMath math='A(q)\dot q = 0'/>이 있는 wheeled mobile robot에서는 8장의 constrained dynamics에서 유도한
                    projection <InlineMath math='P(q)'/>를 힘에 적용해야 한다.
                </p>}
            />

            <T en={<h2>Nonlinear Optimization and Smoothing</h2>} ko={<h2>Nonlinear Optimization과 Smoothing</h2>}/>
            <T
                en={<p>
                    Motion planning can also be posed as an optimization problem:
                </p>}
                ko={<p>
                    Motion planning은 최적화 문제로도 쓸 수 있다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\begin{aligned}
\\text{find } & u(t),\\; q(t),\\; T\\\\
\\text{minimizing } & J(u(t), q(t), T)\\\\
\\text{subject to } & \\dot x = f(x, u),\\quad u(t) \\in \\mathcal{U},\\quad q(t) \\in \\mathcal{C}_{\\mathrm{free}},\\quad
x(0) = x_{\\mathrm{start}},\\quad x(T) = x_{\\mathrm{goal}}
\\end{aligned}`}/>
            </div>
            <Terms>
                <Term math='u(t), q(t), T'
                      en={<>controls, configuration history and final time to be found</>}
                      ko={<>구할 제어 입력, configuration의 시간 함수, 최종 시간</>}/>
                <Term math='J'
                      en={<>new term: cost functional (not the Jacobian)</>}
                      ko={<>새로 추가된 항. 비용 functional. Jacobian과는 다른 기호다</>}/>
                <Term math='f(x, u)'
                      en={<>equations of motion</>}
                      ko={<>운동 방정식</>}/>
                <Term math='\mathcal{U}'
                      en={<>set of admissible controls</>}
                      ko={<>허용되는 제어 입력의 집합</>}/>
            </Terms>
            <T
                en={<p>
                    To make it finite-dimensional, the histories are parametrized (polynomial or Fourier coefficients, splines,
                    piecewise-constant segments) and constraints are enforced at finitely many time points. One can
                    parametrize <InlineMath math='q(t)'/> (controls recovered from the dynamics; needs{" "}
                    <InlineMath math='m = n'/>), or <InlineMath math='u(t)'/> (state recovered by integration), or
                    both with the dynamics as explicit constraints. Gradient methods such as SQP then converge to a
                    local optimum if the initial guess is close enough. The problem is nonconvex, so from an arbitrary
                    start the optimizer may never reach a feasible solution. For this reason optimization works well
                    for <strong>smoothing</strong>: start from a planner's rough solution and minimize, say,{" "}
                    <InlineMath math='J = \tfrac12\int_0^T \dot u^{\mathsf T}\dot u\, dt'/> to soften rapid control
                    changes. The other classic smoother is <strong>subdivide and reconnect</strong>: repeatedly try
                    to replace path segments with shorter collision-free paths found by a local planner. Both turn a feasible
                    plan into one that is easier for a real robot to follow. The figure below applies subdivide and reconnect,
                    and gradient descent on <InlineMath math='\sum\|q_{i+1}-q_i\|^2'/>, to the same zigzag path:
                </p>}
                ko={<p>
                    유한 차원 문제로 만들려면 시간 함수를 다항식·Fourier 계수, spline, piecewise-constant 함수 등으로 parameterize하고,
                    제약은 유한개의 시점에서만 검사한다. parameterize하는 방법은 세 가지다.{" "}
                    <InlineMath math='q(t)'/>를 parameterize하면 제어는 dynamics에서 구하며, 이때{" "}
                    <InlineMath math='m = n'/>이어야 한다. <InlineMath math='u(t)'/>를 parameterize하면 상태는 적분으로
                    구한다. 둘 다 parameterize하고 dynamics를 제약식으로 둘 수도 있다. SQP 같은 gradient 방법은 initial guess가
                    충분히 가까우면 local optimum으로 수렴한다. 문제가 nonconvex이므로 아무 데서나 시작하면 실현 가능한 해에
                    끝내 도달하지 못할 수도 있다. 그래서 최적화는 <strong>smoothing</strong>에 잘 맞는다. planner가 찾은
                    거친 해를 초기값으로 두고, 급격한 제어 변화에 penalty를 주는{" "}
                    <InlineMath math='J = \tfrac12\int_0^T \dot u^{\mathsf T}\dot u\, dt'/> 같은 비용을 최소화한다.
                    또 다른 고전적인 방법은 <strong>subdivide and reconnect</strong>다. 경로의 일부를 local planner로 만든
                    더 짧고 충돌 없는 경로로 바꾸기를 반복한다. 두 방법 모두 실현 가능하기만 한 계획을 실제 로봇이
                    따라가기 쉬운 계획으로 바꾼다. 아래 그림은 같은 지그재그 경로에 subdivide and reconnect와 <InlineMath math='\sum\|q_{i+1}-q_i\|^2'/>에
                    대한 gradient descent를 각각 적용한 것이다:
                </p>}
            />
            <PathSmoothing/>
            <T
                en={<p>
                    The gradient descent in the figure moves each interior point toward the mean of its two neighbors:
                </p>}
                ko={<p>
                    그림의 gradient descent는 중간 점을 이웃한 두 점의 평균 쪽으로 옮긴다.
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='q_i \leftarrow q_i - \alpha\frac{\partial}{\partial q_i}\sum_j\|q_{j+1} - q_j\|^2 = q_i + 2\alpha\,(q_{i-1} - 2q_i + q_{i+1})'/>
            </div>
            <Terms>
                <Term math='q_i'
                      en={<>new term: point <InlineMath math='i'/> of the discretized path, with fixed end points</>}
                      ko={<>새로 추가된 항. 이산화한 경로의 <InlineMath math='i'/>번째 점. 양 끝점은 고정한다</>}/>
                <Term math='\alpha'
                      en={<>new term: step size of the gradient descent</>}
                      ko={<>새로 추가된 항. gradient descent의 step size</>}/>
            </Terms>
            <T
                en={<p>
                    The second-difference matrix has eigenvalues between <InlineMath math='-4'/> and{" "}
                    <InlineMath math='0'/>, so the factor per iteration lies between <InlineMath math='1 - 8\alpha'/>{" "}
                    and 1, and the iteration is stable for <InlineMath math='\alpha < 1/4'/>. Its fixed point is a
                    straight line with equally spaced points, so without obstacles the path is reduced to the straight
                    segment. The figure uses <InlineMath math='\alpha = 1/8'/>. With obstacles the update also has to
                    keep the clearance. The figure moves a point that comes too close back out of the obstacle.
                    Alternatives are to reject an update that collides, or to add a clearance term to the cost. Smooth
                    components of the error, with eigenvalues close to zero, decay slowly. For <InlineMath math='N'/>{" "}
                    points the number of iterations grows as <InlineMath math='N^2'/>. Subdivide and reconnect changes
                    the path by large pieces and is not subject to this limit, but it leaves corners at which the
                    velocity direction is discontinuous.
                </p>}
                ko={<p>
                    second-difference 행렬의 eigenvalue는 <InlineMath math='-4'/>와 <InlineMath math='0'/> 사이에
                    있으므로 한 번 반복할 때 곱해지는 값은 <InlineMath math='1 - 8\alpha'/>와 1 사이이고,{" "}
                    <InlineMath math='\alpha < 1/4'/>이면 안정하다. 고정점은 점들이 같은 간격으로 놓인 직선이므로,
                    장애물이 없으면 경로는 직선이 된다. 그림에서는 <InlineMath math='\alpha = 1/8'/>을 쓴다. 장애물이
                    있으면 갱신할 때 clearance도 유지해야 한다. 그림에서는 장애물에 너무 가까워진 점을 다시 바깥으로
                    옮긴다. 충돌하는 갱신을 버리거나 비용에 clearance 항을 더하는 방법도 있다. eigenvalue가 0에 가까운
                    매끄러운 오차 성분은 천천히 줄어든다. 점이 <InlineMath math='N'/>개이면 반복 횟수는{" "}
                    <InlineMath math='N^2'/>에 비례해 늘어난다. subdivide and reconnect는 경로를 큰 단위로 바꾸므로 이런
                    제한이 없지만, 속도의 방향이 불연속인 모서리를 남긴다.
                </p>}
            />
        </>
    )
}

export default Chapter10
