import {BlockMath, InlineMath} from "../../components/math/Tex";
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
                            of the remaining cost, e.g., straight-line distance ignoring obstacles.</span>}
                        ko={<span>여기서 heuristic은 남은 비용을 <strong>optimistic</strong>으로, 즉 실제보다 크지 않게
                            추정한 값이다. 예를 들어 장애물을 무시한 직선거리를 쓴다.</span>}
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
            <T
                en={<p>
                    The result is optimal for the following reason. When a goal node is popped its heuristic is zero, so its estimated
                    total equals its actual cost; every other OPEN node has an estimated total at least as large, and
                    since edge costs are positive and heuristics are optimistic, no future path can beat it. Setting
                    the heuristic to zero gives <strong>Dijkstra's algorithm</strong> (optimal but explores more);
                    equal edge costs reduce it further to breadth-first search; and <em>inflating</em> the heuristic
                    (multiply by <InlineMath math='\eta > 1'/>) biases the search toward the goal, which is usually faster but no longer
                    guaranteed optimal. The figure compares Dijkstra, A*, and an inflated heuristic on the same map by the
                    number of explored cells and the path length:
                </p>}
                ko={<p>
                    결과가 최적인 이유는 다음과 같다. 목표 노드를 꺼내는 순간 heuristic은 0이므로 estimated total cost가 실제 비용과
                    같다. OPEN에 남은 다른 노드의 estimated total cost는 모두 그 이상이다. edge 비용이 양수이고 heuristic이
                    optimistic이므로, 나중에 찾는 경로가 이보다 쌀 수는 없다. Heuristic을 0으로 두면{" "}
                    <strong>Dijkstra 알고리즘</strong>이 된다. 최적이지만 더 많은 노드를 탐색한다. 여기서 edge 비용까지
                    모두 같으면 breadth-first search가 된다. 반대로 heuristic을 <em>실제보다 크게</em> 잡으면{" "}
                    (<InlineMath math='\eta > 1'/>배) 목표 쪽으로 치우친 greedy 탐색이 되어 대개 더 빠르지만 최적은
                    보장되지 않는다. 아래 그림에서 Dijkstra, A*, <InlineMath math='\eta'/>배 한 heuristic이 탐색한 셀 수와 경로 길이를 같은
                    지도에서 비교한다:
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
                    유한 차원 문제로 만들려면 시간 함수를 다항식·Fourier 계수, spline, piecewise-constant 함수 등으로 매개변수화하고,
                    제약은 유한개의 시점에서만 검사한다. 매개변수화하는 방법은 세 가지다.{" "}
                    <InlineMath math='q(t)'/>를 매개변수화하면 제어는 dynamics에서 구하며, 이때{" "}
                    <InlineMath math='m = n'/>이어야 한다. <InlineMath math='u(t)'/>를 매개변수화하면 상태는 적분으로
                    구한다. 둘 다 매개변수화하고 dynamics를 제약식으로 둘 수도 있다. SQP 같은 gradient 방법은 initial guess가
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
        </>
    )
}

export default Chapter10
