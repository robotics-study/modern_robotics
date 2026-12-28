import {BlockMath, InlineMath} from "../../components/math/Tex";
import {Example, Proof, Theorem} from "../../components/math/Statement";
import Terms, {Term} from "../../components/math/Terms";
import AnalyticIK2R from "../../components/pages/chapter6/AnalyticIK2R";
import BasinOfAttraction from "../../components/pages/chapter6/BasinOfAttraction";
import NewtonRaphsonIK from "../../components/pages/chapter6/NewtonRaphsonIK";
import {Puma3D, Stanford3D} from "../../components/pages/chapter6/PumaStanford3D";
import RedundantIK from "../../components/pages/chapter6/RedundantIK";
import {T} from "../../libs/i18n";

const Chapter6 = () => {
    return (
        <>
            <T en={<h2>Inverse Kinematics</h2>} ko={<h2>Inverse Kinematics</h2>}/>
            <T
                en={<p>
                    <strong>Definition</strong> : for an open chain with forward kinematics{" "}
                    <InlineMath math='T(\theta)'/>, the inverse kinematics problem is: given a desired end-effector
                    configuration <InlineMath math='X \in SE(3)'/>, find the joint values <InlineMath math='\theta'/>{" "}
                    that satisfy <InlineMath math='T(\theta) = X'/>.
                </p>}
                ko={<p>
                    <strong>정의</strong> : Forward Kinematics가 <InlineMath math='T(\theta)'/>인 Open Chain에 대해, Inverse Kinematics
                    문제는 다음과 같다. 원하는 end-effector configuration <InlineMath math='X \in SE(3)'/>이 주어졌을 때,{" "}
                    <InlineMath math='T(\theta) = X'/>를 만족하는 관절 값 <InlineMath math='\theta'/>를 찾는 것이다.
                </p>}
            />
            <T
                en={<p>
                    Unlike forward kinematics, which has a single unique answer, inverse kinematics may have{" "}
                    <strong>no solution, a finite number, or infinitely many</strong>. Take the 2R arm reaching for a
                    point <InlineMath math='(x, y)'/>. Its reachable set, the <strong>workspace</strong>, is the
                    annulus between radii <InlineMath math='|L_1 - L_2|'/> and <InlineMath math='L_1 + L_2'/>. A target
                    outside the annulus has no solution, one on a boundary circle has one, and one strictly inside
                    has two, the "elbow-up" and "elbow-down" postures.
                </p>}
                ko={<p>
                    Forward Kinematics는 답이 하나뿐이지만, Inverse Kinematics는 <strong>해가 없거나, 유한 개이거나, 무한히
                    많을</strong> 수 있다. 점 <InlineMath math='(x, y)'/>에 도달하려는 2R 팔을 생각한다. tip이 도달할 수 있는
                    영역, 즉 <strong>workspace</strong>는 반지름 <InlineMath math='|L_1 - L_2|'/>와{" "}
                    <InlineMath math='L_1 + L_2'/> 사이의 환형 영역(annulus)이다. 목표점이 이 영역 바깥에 있으면 해가
                    없고, 경계 원 위에 있으면 해가 하나다. 영역 안쪽에 있으면 "elbow-up"과 "elbow-down"
                    자세로 해가 두 개다.
                </p>}
            />
            <T
                en={<p>
                    Infinitely many solutions are also common. Give the planar arm a third joint and specify only the
                    tip position. With three joints and two constraints, one degree of freedom is left over.
                    The arm below keeps its tip at the goal while the rest of the arm moves through a
                    continuous family of solutions. An arm with more joints than the task needs is called{" "}
                    <strong>redundant</strong>:
                </p>}
                ko={<p>
                    해가 무한히 많은 경우도 드물지 않다. 평면 팔에 관절을 하나 더하고
                    tip 위치만 지정하면, 관절 셋에 제약이 둘이므로 DoF 하나가 남는다. 아래 팔은 tip을 목표에 고정한
                    채 연속적으로 이어진 해들을 따라 움직인다. task에 필요한 것보다 관절이 많은 팔을{" "}
                    <strong>redundant</strong> 팔이라 부른다:
                </p>}
            />
            <RedundantIK/>
            <T
                en={<p>
                    The chapter uses two approaches. The analytic approach solves the equations{" "}
                    <InlineMath math='T(\theta) = X'/> exactly, returns all solutions, and runs in constant time, but
                    exists only for arms with special geometry. The numerical approach works for any arm whose forward
                    kinematics is differentiable, but returns one solution that depends on the initial guess, and may
                    fail. In practice the two are combined: the analytic solution of an idealized model serves as the
                    initial guess for a few numerical iterations on the calibrated model.
                </p>}
                ko={<p>
                    이 장에서는 두 가지 방법을 다룬다. analytic 방법은 방정식 <InlineMath math='T(\theta) = X'/>를
                    정확히 풀어 모든 해를 일정한 시간 안에 구하지만, 형상이 특수한 팔에서만 쓸 수 있다. numerical 방법은
                    forward kinematics를 미분할 수 있는 모든 팔에 쓸 수 있지만, initial guess에 따라 정해지는 해 하나만
                    주고 실패할 수도 있다. 실제로는 둘을 함께 쓴다. 이상적인 모델의 analytic 해를 initial guess로 삼아
                    calibration된 모델에서 수치 반복을 몇 번 한다.
                </p>}
            />

            <T en={<h2>Analytic Inverse Kinematics</h2>} ko={<h2>Analytic Inverse Kinematics</h2>}/>
            <T
                en={<p>
                    When the geometry is simple enough, the solution can be written in closed form. For the 2R
                    arm it follows from the law of cosines,{" "}
                    <InlineMath math='c^2 = a^2 + b^2 - 2ab\cos C'/>, applied to the triangle formed by the two
                    links and the line from base to target. Three angles are used, all marked in the figure
                    below: <InlineMath math='\gamma'/> is the bearing of the target measured from the x-axis,{" "}
                    <InlineMath math='\alpha'/> is the angle between that target line and link 1, and{" "}
                    <InlineMath math='\beta'/> is the interior angle at the elbow. With{" "}
                    <InlineMath math='r^2 = x^2 + y^2'/>,
                </p>}
                ko={<p>
                    기하 구조가 충분히 단순하면 해를 closed form으로 적을 수 있다. 2R 팔에서는 두 링크와 base에서 목표점까지의
                    선분이 이루는 삼각형에 코사인 법칙{" "}
                    <InlineMath math='c^2 = a^2 + b^2 - 2ab\cos C'/>를 적용하면 된다. 각 세 개를 쓰며, 아래 그림에 모두 표시해
                    두었다. <InlineMath math='\gamma'/>는 x축에서 잰 목표점의 방위각,{" "}
                    <InlineMath math='\alpha'/>는 그 목표선과 링크 1 사이의 각,{" "}
                    <InlineMath math='\beta'/>는 팔꿈치의 내부각이다.{" "}
                    <InlineMath math='r^2 = x^2 + y^2'/>이라 하면 다음과 같다
                </p>}
            />
            <BlockMath math={`\\beta = \\cos^{-1}\\!\\frac{L_1^2 + L_2^2 - r^2}{2 L_1 L_2}, \\qquad \\alpha = \\cos^{-1}\\!\\frac{r^2 + L_1^2 - L_2^2}{2 L_1 r}, \\qquad \\gamma = \\operatorname{atan2}(y, x)`}/>
            <Terms>
                <Term math='\beta'
                      en={<>new term: interior angle at the elbow, opposite the side <InlineMath math='r'/></>}
                      ko={<>새로 추가된 항. 팔꿈치의 내부각. 변 <InlineMath math='r'/>과 마주 본다</>}/>
                <Term math='\alpha'
                      en={<>new term: angle at the base between link 1 and the line to the target, opposite the side <InlineMath math='L_2'/></>}
                      ko={<>새로 추가된 항. base에서 링크 1과 목표선이 이루는 각. 변 <InlineMath math='L_2'/>와 마주 본다</>}/>
                <Term math='\gamma'
                      en={<>new term: bearing of the target</>}
                      ko={<>새로 추가된 항. 목표점의 방위각</>}/>
                <Term math='r'
                      en={<>distance from the base to the target, <InlineMath math='\sqrt{x^2 + y^2}'/></>}
                      ko={<>base에서 목표점까지의 거리 <InlineMath math='\sqrt{x^2 + y^2}'/></>}/>
                <Term math='L_1, L_2'
                      en={<>link lengths</>}
                      ko={<>링크 길이</>}/>
            </Terms>
            <T
                en={<p>
                    Both expressions are the law of cosines for the triangle with sides <InlineMath math='L_1'/>,{" "}
                    <InlineMath math='L_2'/> and <InlineMath math='r'/>, solved for the angle opposite{" "}
                    <InlineMath math='r'/> and for the angle opposite <InlineMath math='L_2'/>. The joint angle{" "}
                    <InlineMath math='\theta_2'/> is the exterior angle at the elbow, which gives{" "}
                    <InlineMath math='\pi - \beta'/> in size. The elbow may lie on either side of the line to the
                    target, and that choice of sign is the only freedom left.
                </p>}
                ko={<p>
                    두 식은 모두 변이 <InlineMath math='L_1'/>, <InlineMath math='L_2'/>, <InlineMath math='r'/>인
                    삼각형에 코사인 법칙을 쓴 것이다. 하나는 <InlineMath math='r'/>과 마주 보는 각에 대해, 다른 하나는{" "}
                    <InlineMath math='L_2'/>와 마주 보는 각에 대해 풀었다. 관절각 <InlineMath math='\theta_2'/>는
                    팔꿈치의 외각이므로 크기가 <InlineMath math='\pi - \beta'/>다. 팔꿈치는 목표선의 어느 쪽에나 놓일 수
                    있고, 남는 자유는 이 부호를 고르는 것뿐이다.
                </p>}
            />
            <T
                en={<p>
                    which yield the two solutions
                </p>}
                ko={<p>
                    이로부터 두 개의 해가 나온다
                </p>}
            />
            <BlockMath math={`\\text{righty:}\\ \\theta_1 = \\gamma - \\alpha,\\ \\theta_2 = \\pi - \\beta \\qquad\\qquad \\text{lefty:}\\ \\theta_1 = \\gamma + \\alpha,\\ \\theta_2 = \\beta - \\pi`}/>
            <Terms>
                <Term math='\alpha, \beta, \gamma'
                      en={<>the angles defined above</>}
                      ko={<>위에서 정의한 각</>}/>
                <Term math='\theta_1, \theta_2'
                      en={<>joint angles of the 2R arm</>}
                      ko={<>2R 팔의 관절각</>}/>
            </Terms>
            <Theorem title={<T en={<>number of solutions of the 2R arm</>} ko={<>2R 팔의 해의 개수</>}/>}>
                <T
                    en={<p>
                        For <InlineMath math='r > 0'/> the equations have two solutions if{" "}
                        <InlineMath math='|L_1 - L_2| < r < L_1 + L_2'/>, one if <InlineMath math='r'/> equals either bound,
                        and none otherwise. If <InlineMath math='r = 0'/>, which is reachable only for{" "}
                        <InlineMath math='L_1 = L_2'/>, then <InlineMath math='\theta_2 = \pi'/> and{" "}
                        <InlineMath math='\theta_1'/> is arbitrary.
                    </p>}
                    ko={<p>
                        <InlineMath math='r > 0'/>일 때 <InlineMath math='|L_1 - L_2| < r < L_1 + L_2'/>이면 해가 두 개,{" "}
                        <InlineMath math='r'/>이 어느 한 경계와 같으면 한 개, 그 밖에는 없다. <InlineMath math='r = 0'/>은{" "}
                        <InlineMath math='L_1 = L_2'/>일 때만 도달할 수 있고, 이때 <InlineMath math='\theta_2 = \pi'/>이고{" "}
                        <InlineMath math='\theta_1'/>은 임의의 값이다.
                    </p>}
                />
            </Theorem>
            <Proof>
                <T
                    en={<p>
                        Squaring and adding the two position equations eliminates <InlineMath math='\theta_1'/>:
                    </p>}
                    ko={<p>
                        두 위치 방정식을 제곱해 더하면 <InlineMath math='\theta_1'/>이 소거된다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='r^2 = L_1^2 + L_2^2 + 2L_1L_2\cos\theta_2 \quad\Longrightarrow\quad \cos\theta_2 = \frac{r^2 - L_1^2 - L_2^2}{2L_1L_2} = D'/>
                </div>
                <Terms>
                    <Term math='D'
                          en={<>new term: cosine of the elbow angle, determined by the distance <InlineMath math='r'/> alone</>}
                          ko={<>새로 추가된 항. 팔꿈치 각의 cosine. 거리 <InlineMath math='r'/>만으로 정해진다</>}/>
                </Terms>
                <T
                    en={<p>
                        <InlineMath math='|D| \le 1'/> is equivalent to{" "}
                        <InlineMath math='(L_1 - L_2)^2 \le r^2 \le (L_1 + L_2)^2'/>. Strictly inside,{" "}
                        <InlineMath math='\theta_2 = \pm\cos^{-1}D'/> gives two values, and at the bounds they coincide. For
                        fixed <InlineMath math='\theta_2'/> the tip is at distance <InlineMath math='r'/> in some direction{" "}
                        <InlineMath math='\psi(\theta_2)'/> when <InlineMath math='\theta_1 = 0'/>. Turning joint 1 rotates
                        it, so <InlineMath math='\theta_1 = \gamma - \psi(\theta_2)'/> is the unique angle that brings it to
                        the target if <InlineMath math='r > 0'/>.
                    </p>}
                    ko={<p>
                        <InlineMath math='|D| \le 1'/>은 <InlineMath math='(L_1 - L_2)^2 \le r^2 \le (L_1 + L_2)^2'/>과
                        동치다. 부등식이 엄밀히 성립하면 <InlineMath math='\theta_2 = \pm\cos^{-1}D'/>의 값이 두 개이고,
                        경계에서는 둘이 같아진다. <InlineMath math='\theta_2'/>를 정하고{" "}
                        <InlineMath math='\theta_1 = 0'/>으로 두면 tip은 어떤 방향 <InlineMath math='\psi(\theta_2)'/>로
                        거리 <InlineMath math='r'/>인 곳에 있다. 관절 1은 이를 회전시킬 뿐이므로{" "}
                        <InlineMath math='r > 0'/>이면 목표점에 오는 각은{" "}
                        <InlineMath math='\theta_1 = \gamma - \psi(\theta_2)'/> 하나다.
                    </p>}
                />
            </Proof>
            <Example title={<T en={<>both solutions with numbers</>} ko={<>숫자로 구하는 두 해</>}/>}>
                <T
                    en={<p>
                        <InlineMath math='L_1 = 2'/>, <InlineMath math='L_2 = 1.5'/>, target{" "}
                        <InlineMath math='(x, y) = (0.982, 2.299)'/>. Then <InlineMath math='r = 2.5'/> and
                    </p>}
                    ko={<p>
                        <InlineMath math='L_1 = 2'/>, <InlineMath math='L_2 = 1.5'/>이고 목표점은{" "}
                        <InlineMath math='(x, y) = (0.982, 2.299)'/>다. <InlineMath math='r = 2.5'/>이고
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='\begin{gathered} \cos\beta = \frac{4 + 2.25 - 6.25}{6} = 0 \;\Rightarrow\; \beta = 90^\circ \\[6pt] \cos\alpha = \frac{6.25 + 4 - 2.25}{10} = 0.8 \Rightarrow \alpha = 36.87^\circ, \qquad \gamma = \operatorname{atan2}(2.299, 0.982) = 66.87^\circ \end{gathered}'/>
                </div>
                <T
                    en={<p>
                        Righty:{" "}
                        <InlineMath math='\theta = (66.87^\circ - 36.87^\circ,\ 180^\circ - 90^\circ) = (30^\circ, 90^\circ)'/>.
                        Lefty: <InlineMath math='\theta = (103.74^\circ, -90^\circ)'/>. Substituting either into the forward
                        kinematics returns the target.
                    </p>}
                    ko={<p>
                        Righty 해는{" "}
                        <InlineMath math='\theta = (66.87^\circ - 36.87^\circ,\ 180^\circ - 90^\circ) = (30^\circ, 90^\circ)'/>이고,
                        lefty 해는 <InlineMath math='\theta = (103.74^\circ, -90^\circ)'/>다. 어느 쪽을 forward kinematics에
                        넣어도 목표점이 나온다.
                    </p>}
                />
            </Example>
            <T
                en={<p>
                    <strong>Numerical form.</strong> Near a stretched arm <InlineMath math='D \approx 1'/>, and{" "}
                    <InlineMath math='\cos^{-1}'/> amplifies errors, since{" "}
                    <InlineMath math='d\theta_2 = -dD/\sin\theta_2'/>. At <InlineMath math='\theta_2 = 1^\circ'/> an
                    error of <InlineMath math='10^{-6}'/> in <InlineMath math='D'/> becomes{" "}
                    <InlineMath math='6\times 10^{-5}'/> rad. Rounding can also give <InlineMath math='D'/> slightly
                    above 1, for which <InlineMath math='\cos^{-1}'/> is undefined. Implementations therefore test{" "}
                    <InlineMath math='|D|'/> against <InlineMath math='1'/> with a tolerance, clamp it, and use{" "}
                    <InlineMath math='\theta_2 = \operatorname{atan2}(\pm\sqrt{1 - D^2}, D)'/>, which also makes the
                    sign choice explicit. Between control cycles the solution closest to the current joint angles is
                    chosen, so that the arm does not jump from one branch to the other.
                </p>}
                ko={<p>
                    <strong>수치 계산.</strong> 팔이 거의 펴지면 <InlineMath math='D \approx 1'/>이고,{" "}
                    <InlineMath math='d\theta_2 = -dD/\sin\theta_2'/>이므로 <InlineMath math='\cos^{-1}'/>이 오차를
                    키운다. <InlineMath math='\theta_2 = 1^\circ'/>에서 <InlineMath math='D'/>의 오차{" "}
                    <InlineMath math='10^{-6}'/>은 <InlineMath math='6\times 10^{-5}'/> rad이 된다. 반올림 때문에{" "}
                    <InlineMath math='D'/>가 1을 조금 넘으면 <InlineMath math='\cos^{-1}'/>은 정의되지 않는다. 그래서
                    구현에서는 <InlineMath math='|D|'/>를 여유를 두고 <InlineMath math='1'/>과 비교한 뒤 범위 안으로
                    자르고, <InlineMath math='\theta_2 = \operatorname{atan2}(\pm\sqrt{1 - D^2}, D)'/>를 쓴다. 이렇게
                    하면 부호 선택도 식에 드러난다. 제어 주기 사이에는 현재 관절각에 가장 가까운 해를 골라, 팔이 한
                    해에서 다른 해로 갑자기 넘어가지 않게 한다.
                </p>}
            />
            <T
                en={<p>
                    The two-argument arctangent <InlineMath math='\operatorname{atan2}(y, x)'/> is needed here because it
                    returns the correct quadrant over <InlineMath math='(-\pi, \pi]'/>, unlike{" "}
                    <InlineMath math='\tan^{-1}(y/x)'/>. Drag the target below through the workspace and both
                    solutions follow it. Outside the annulus both disappear.
                </p>}
                ko={<p>
                    Two-argument arctangent <InlineMath math='\operatorname{atan2}(y, x)'/>를 쓰는 이유는{" "}
                    <InlineMath math='\tan^{-1}(y/x)'/>와 달리 <InlineMath math='(-\pi, \pi]'/> 범위에서 올바른
                    사분면을 알려 주기 때문이다. 아래 목표점을 workspace 안에서 드래그하면 두 해가 함께 따라 움직인다.
                    workspace 밖으로 끌면 두 해가 모두 사라진다.
                </p>}
            />
            <AnalyticIK2R/>
            <T
                en={<p>
                    Closed-form solutions also exist for six-DoF arms of special design. For a <strong>PUMA-type</strong> 6R
                    arm the three wrist axes intersect at a point, the <em>wrist center</em>{" "}
                    <InlineMath math='p = (p_x, p_y, p_z)'/>, so the problem splits into position and
                    orientation. In the schematic below, the three wrist axes meet at the red point:
                </p>}
                ko={<p>
                    특수하게 설계된 6-DoF 팔에서도 closed-form 해를 구할 수 있다. <strong>PUMA형</strong> 6R 팔은 손목 축
                    셋이 한 점, 곧 <em>wrist center</em> <InlineMath math='p = (p_x, p_y, p_z)'/>에서 교차하므로
                    위치 문제와 방향 문제로 나누어 풀 수 있다. 아래 구조 모식도에서 손목 세 축이
                    빨간 점에서 만나는 것을 볼 수 있다:
                </p>}
            />
            <Puma3D/>
            <Theorem title={<T en={<>decoupling of position and orientation</>} ko={<>위치와 방향의 decoupling</>}/>}>
                <T
                    en={<p>
                        Let the axes of joints 4, 5 and 6 intersect at a point whose position at the home configuration is{" "}
                        <InlineMath math='w'/>. Then the position <InlineMath math='p'/> of this point at the desired pose{" "}
                        <InlineMath math='X'/> is known before any joint angle, and it depends only on{" "}
                        <InlineMath math='\theta_1, \theta_2, \theta_3'/>:
                    </p>}
                    ko={<p>
                        관절 4, 5, 6의 축이 한 점에서 만나고, home position에서 그 점의 위치가 <InlineMath math='w'/>라
                        한다. 그러면 원하는 자세 <InlineMath math='X'/>에서 이 점의 위치 <InlineMath math='p'/>는 관절각을
                        구하기 전에 알 수 있고, <InlineMath math='\theta_1, \theta_2, \theta_3'/>에만 의존한다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='\begin{bmatrix} p \\ 1 \end{bmatrix} = XM^{-1}\begin{bmatrix} w \\ 1 \end{bmatrix} = e^{[\mathcal{S}_1]\theta_1}e^{[\mathcal{S}_2]\theta_2}e^{[\mathcal{S}_3]\theta_3}\begin{bmatrix} w \\ 1 \end{bmatrix}'/>
                </div>
                <Terms>
                    <Term math='p'
                          en={<>new term: wrist center at the desired pose</>}
                          ko={<>새로 추가된 항. 원하는 자세에서의 wrist center</>}/>
                    <Term math='w'
                          en={<>new term: wrist center at the home position</>}
                          ko={<>새로 추가된 항. home position에서의 wrist center</>}/>
                    <Term math='X, M'
                          en={<>desired and home configuration of the end-effector</>}
                          ko={<>end-effector의 목표 configuration과 home configuration</>}/>
                    <Term math='\mathcal{S}_i, \theta_i'
                          en={<>screw axis and value of joint <InlineMath math='i'/></>}
                          ko={<>관절 <InlineMath math='i'/>의 screw axis와 관절 값</>}/>
                </Terms>
            </Theorem>
            <Proof>
                <T
                    en={<p>
                        Solve <InlineMath math='X = e^{[\mathcal{S}_1]\theta_1}\cdots e^{[\mathcal{S}_6]\theta_6}M'/> for{" "}
                        <InlineMath math='XM^{-1}'/> and apply both sides to <InlineMath math='w'/>. A rotation about an
                        axis leaves every point of the axis fixed. Since <InlineMath math='w'/> lies on axes 4, 5 and 6, the
                        last three exponentials return <InlineMath math='w'/> unchanged.
                    </p>}
                    ko={<p>
                        <InlineMath math='X = e^{[\mathcal{S}_1]\theta_1}\cdots e^{[\mathcal{S}_6]\theta_6}M'/>을{" "}
                        <InlineMath math='XM^{-1}'/>에 대해 풀고 양변을 <InlineMath math='w'/>에 적용한다. 축 둘레의 회전은
                        축 위의 점을 움직이지 않는다. <InlineMath math='w'/>는 축 4, 5, 6 위에 있으므로 뒤의 세
                        exponential은 <InlineMath math='w'/>를 그대로 둔다.
                    </p>}
                />
            </Proof>
            <T
                en={<p>
                    The <strong>inverse-position</strong> subproblem places the wrist center with the first
                    three joints. Looking down along the base axis, we get
                </p>}
                ko={<p>
                    <strong>inverse position</strong> 부분 문제는 처음 세 관절로 wrist center를 원하는 위치에 두는 것이다. base
                    축을 따라 내려다보면 다음 식을 얻는다
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\begin{gathered} \theta_1 = \operatorname{atan2}(p_y, p_x),
\\[6pt] \cos\theta_3 = \frac{p_x^2 + p_y^2 + p_z^2 - a_2^2 - a_3^2}{2a_2a_3} = D,
\\[6pt] \theta_3 = \operatorname{atan2}\big(\pm\sqrt{1 - D^2},\, D\big) \end{gathered}'/>
            </div>
            <div className="overflow-x-auto">
                <BlockMath math='\theta_2 = \operatorname{atan2}\Big(p_z, \sqrt{p_x^2 + p_y^2}\Big)
- \operatorname{atan2}\big(a_3\sin\theta_3,\, a_2 + a_3\cos\theta_3\big)'/>
            </div>
            <Terms>
                <Term math='p_x, p_y, p_z'
                      en={<>coordinates of the wrist center, measured from the shoulder</>}
                      ko={<>어깨를 원점으로 잰 wrist center의 좌표</>}/>
                <Term math='a_2, a_3'
                      en={<>new term: lengths of the upper arm and the forearm</>}
                      ko={<>새로 추가된 항. upper arm과 forearm의 길이</>}/>
                <Term math='D'
                      en={<>cosine of the elbow angle <InlineMath math='\theta_3'/></>}
                      ko={<>팔꿈치 각 <InlineMath math='\theta_3'/>의 cosine</>}/>
            </Terms>
            <T
                en={<p>
                    This is the planar 2R solution applied in the vertical plane that contains the arm.{" "}
                    <InlineMath math='D'/> comes from the law of cosines, and the <InlineMath math='\pm'/> in{" "}
                    <InlineMath math='\theta_3'/> selects elbow-up or elbow-down. A base rotated by{" "}
                    <InlineMath math='\pi'/> gives a second <InlineMath math='\theta_1'/> (and a shoulder
                    offset <InlineMath math='d_1'/> shifts both by an{" "}
                    <InlineMath math='\operatorname{atan2}'/> correction), so a PUMA arm generally has{" "}
                    <strong>four</strong> inverse-position solutions. When{" "}
                    <InlineMath math='p_x = p_y = 0'/> the wrist center sits on the base axis, and{" "}
                    <InlineMath math='\theta_1'/> has infinitely many solutions. This is a singularity.
                </p>}
                ko={<p>
                    팔이 놓인 수직 평면에서 평면 2R 해를 적용한 것이다. <InlineMath math='D'/>는
                    코사인 법칙에서 나오고, <InlineMath math='\theta_3'/>의 <InlineMath math='\pm'/>는
                    elbow-up과 elbow-down을 고른다. base를 <InlineMath math='\pi'/>만큼 돌린 두 번째{" "}
                    <InlineMath math='\theta_1'/>도 있으므로(어깨 offset <InlineMath math='d_1'/>이 있으면 둘 다{" "}
                    <InlineMath math='\operatorname{atan2}'/> 보정이 붙는다), PUMA 팔의 inverse position 해는 일반적으로{" "}
                    <strong>네 개</strong>다. <InlineMath math='p_x = p_y = 0'/>이면 wrist center가 base 축 위에
                    있어 <InlineMath math='\theta_1'/>의 해가 무한히 많다. 이것도 singularity다.
                </p>}
            />
            <Example title={<T en={<>four postures for one wrist center</>} ko={<>wrist center 하나에 대한 네 자세</>}/>}>
                <T
                    en={<p>
                        Let <InlineMath math='a_2 = a_3 = 1'/> without shoulder offset, and{" "}
                        <InlineMath math='p = (0.707, 0.707, 1)'/>. The horizontal distance is{" "}
                        <InlineMath math='\sqrt{p_x^2 + p_y^2} = 1'/> and <InlineMath math='D = (1 + 1 - 2)/2 = 0'/>, so{" "}
                        <InlineMath math='\theta_3 = \pm 90^\circ'/>. For the second base angle,{" "}
                        <InlineMath math='\theta_1 + \pi'/>, the horizontal distance enters as <InlineMath math='-1'/> in
                        the formula for <InlineMath math='\theta_2'/>, because the arm now reaches backwards.
                    </p>}
                    ko={<p>
                        어깨 offset 없이 <InlineMath math='a_2 = a_3 = 1'/>이고{" "}
                        <InlineMath math='p = (0.707, 0.707, 1)'/>이라 한다. 수평 거리는{" "}
                        <InlineMath math='\sqrt{p_x^2 + p_y^2} = 1'/>이고 <InlineMath math='D = (1 + 1 - 2)/2 = 0'/>이므로{" "}
                        <InlineMath math='\theta_3 = \pm 90^\circ'/>다. base를 반대로 돌린{" "}
                        <InlineMath math='\theta_1 + \pi'/>에서는 팔이 뒤로 뻗으므로 <InlineMath math='\theta_2'/>의 식에
                        수평 거리를 <InlineMath math='-1'/>로 넣는다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <table className="table-center text-sm">
                        <thead>
                            <tr className="border-b border-border text-muted">
                                <th className="px-3 py-1.5"><InlineMath math='\theta_1'/></th>
                                <th className="px-3 py-1.5"><InlineMath math='\theta_3'/></th>
                                <th className="px-3 py-1.5"><InlineMath math='\theta_2'/></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><InlineMath math='45^\circ'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='90^\circ'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='45^\circ - 45^\circ = 0^\circ'/></td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><InlineMath math='45^\circ'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='-90^\circ'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='45^\circ + 45^\circ = 90^\circ'/></td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><InlineMath math='-135^\circ'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='90^\circ'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='135^\circ - 45^\circ = 90^\circ'/></td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5"><InlineMath math='-135^\circ'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='-90^\circ'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='135^\circ + 45^\circ = 180^\circ'/></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <T
                    en={<p>
                        In the first row the upper arm is horizontal and the forearm vertical. The horizontal reach is 1 and
                        the height is 1, as required.
                    </p>}
                    ko={<p>
                        첫 행에서는 upper arm이 수평이고 forearm이 수직이다. 수평 거리 1, 높이 1로 조건에 맞는다.
                    </p>}
                />
            </Example>
            <T
                en={<p>
                    The <strong>inverse-orientation</strong> subproblem comes next. Since{" "}
                    <InlineMath math='\theta_1, \theta_2, \theta_3'/> are known, move them to the other side:
                </p>}
                ko={<p>
                    다음은 <strong>inverse orientation</strong> 부분 문제다.{" "}
                    <InlineMath math='\theta_1, \theta_2, \theta_3'/>를 이미 구했으므로 반대쪽으로 넘긴다.
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='e^{[\mathcal{S}_4]\theta_4}e^{[\mathcal{S}_5]\theta_5}e^{[\mathcal{S}_6]\theta_6}
= e^{-[\mathcal{S}_3]\theta_3}e^{-[\mathcal{S}_2]\theta_2}e^{-[\mathcal{S}_1]\theta_1}XM^{-1}'/>
            </div>
            <Terms>
                <Term math='X'
                      en={<>desired pose of the end-effector</>}
                      ko={<>end-effector의 원하는 자세</>}/>
                <Term math='M'
                      en={<>home configuration</>}
                      ko={<>home configuration</>}/>
                <Term math='\mathcal{S}_i, \theta_i'
                      en={<>screw axis and angle of joint <InlineMath math='i'/></>}
                      ko={<>관절 <InlineMath math='i'/>의 screw axis와 관절각</>}/>
            </Terms>
            <T
                en={<p>
                    The right side is known. Let <InlineMath math='R'/> be its rotation part. With wrist axes{" "}
                    <InlineMath math='\hat{\mathrm{z}}, \hat{\mathrm{y}}, \hat{\mathrm{x}}'/> the equation{" "}
                    <InlineMath math='\operatorname{Rot}(\hat{\mathrm{z}},\theta_4)\operatorname{Rot}(\hat{\mathrm{y}},\theta_5)\operatorname{Rot}(\hat{\mathrm{x}},\theta_6) = R'/>{" "}
                    is the ZYX Euler-angle problem, solved below. A <strong>Stanford-type</strong> arm replaces the
                    elbow with a prismatic joint. The position solution is simpler because the third
                    joint variable is a length:
                </p>}
                ko={<p>
                    우변은 이제 아는 값이다. 그 회전 부분을 <InlineMath math='R'/>이라 한다. 손목 축이{" "}
                    <InlineMath math='\hat{\mathrm{z}}, \hat{\mathrm{y}}, \hat{\mathrm{x}}'/>이면{" "}
                    <InlineMath math='\operatorname{Rot}(\hat{\mathrm{z}},\theta_4)\operatorname{Rot}(\hat{\mathrm{y}},\theta_5)\operatorname{Rot}(\hat{\mathrm{x}},\theta_6) = R'/>{" "}
                    은 ZYX Euler 각을 구하는 문제가 되며, 해는 아래에 있다. <strong>Stanford형</strong> 팔은 팔꿈치를 prismatic 관절로
                    바꾼 것이다. 셋째 관절 변수가 길이이므로 위치 해가 더 단순하다:
                </p>}
            />
            <Stanford3D/>
            <div className="overflow-x-auto">
                <BlockMath math='\theta_1 = \operatorname{atan2}(p_y, p_x),
\qquad \theta_2 = \operatorname{atan2}(s, r),
\qquad \theta_3 = \sqrt{r^2 + s^2} - a_2'/>
            </div>
            <Terms>
                <Term math='r'
                      en={<>horizontal distance of the wrist center from the base axis</>}
                      ko={<>base 축에서 wrist center까지의 수평 거리</>}/>
                <Term math='s'
                      en={<>height of the wrist center above the shoulder</>}
                      ko={<>어깨에서 wrist center까지의 높이</>}/>
                <Term math='a_2'
                      en={<>fixed length of the arm before the prismatic extension</>}
                      ko={<>prismatic 관절로 늘어나기 전 팔의 길이</>}/>
                <Term math='\theta_3'
                      en={<>extension of the prismatic joint</>}
                      ko={<>prismatic 관절이 늘어난 길이</>}/>
            </Terms>
            <T
                en={<p>
                    with <InlineMath math='r^2 = p_x^2 + p_y^2'/> and <InlineMath math='s = p_z - d_1'/>, where <InlineMath math='d_1'/> is here
                    the height of the shoulder above the base. The
                    orientation subproblem is the same as in the PUMA case.
                </p>}
                ko={<p>
                    여기서 <InlineMath math='r^2 = p_x^2 + p_y^2'/>, <InlineMath math='s = p_z - d_1'/>이다. 이때{" "}
                    <InlineMath math='d_1'/>은 base에서 어깨까지의 높이다. 방향 부분 문제는 PUMA와 같다.
                </p>}
            />
            <T en={<h3>The wrist angles</h3>} ko={<h3>손목 각</h3>}/>
            <T
                en={<p>
                    Multiplying out the three rotations, the first column and the last row of <InlineMath math='R'/>{" "}
                    contain <InlineMath math='\theta_5'/> in a simple way: <InlineMath math='r_{31} = -\sin\theta_5'/>,{" "}
                    <InlineMath math='(r_{11}, r_{21}) = \cos\theta_5\,(\cos\theta_4, \sin\theta_4)'/> and{" "}
                    <InlineMath math='(r_{32}, r_{33}) = \cos\theta_5\,(\sin\theta_6, \cos\theta_6)'/>. Hence, choosing{" "}
                    <InlineMath math='\cos\theta_5 > 0'/>,
                </p>}
                ko={<p>
                    세 회전을 곱하면 <InlineMath math='R'/>의 첫째 열과 마지막 행에 <InlineMath math='\theta_5'/>가
                    간단한 꼴로 나온다. <InlineMath math='r_{31} = -\sin\theta_5'/>,{" "}
                    <InlineMath math='(r_{11}, r_{21}) = \cos\theta_5\,(\cos\theta_4, \sin\theta_4)'/>,{" "}
                    <InlineMath math='(r_{32}, r_{33}) = \cos\theta_5\,(\sin\theta_6, \cos\theta_6)'/>이다.{" "}
                    <InlineMath math='\cos\theta_5 > 0'/>인 쪽을 고르면
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\theta_5 = \operatorname{atan2}\Big(-r_{31}, \sqrt{r_{11}^2 + r_{21}^2}\Big), \qquad \theta_4 = \operatorname{atan2}(r_{21}, r_{11}), \qquad \theta_6 = \operatorname{atan2}(r_{32}, r_{33})'/>
            </div>
            <Terms>
                <Term math='r_{ij}'
                      en={<>entries of the known rotation matrix <InlineMath math='R'/></>}
                      ko={<>이미 아는 회전 행렬 <InlineMath math='R'/>의 성분</>}/>
                <Term math='\theta_4, \theta_5, \theta_6'
                      en={<>wrist joint angles about <InlineMath math='\hat{\mathrm{z}}'/>, <InlineMath math='\hat{\mathrm{y}}'/>, <InlineMath math='\hat{\mathrm{x}}'/></>}
                      ko={<><InlineMath math='\hat{\mathrm{z}}'/>, <InlineMath math='\hat{\mathrm{y}}'/>, <InlineMath math='\hat{\mathrm{x}}'/> 둘레의 손목 관절각</>}/>
            </Terms>
            <T
                en={<p>
                    The choice <InlineMath math='\cos\theta_5 < 0'/> gives the second solution{" "}
                    <InlineMath math='(\theta_4 + \pi,\ \pi - \theta_5,\ \theta_6 + \pi)'/>. Combined with the four
                    position solutions, a PUMA-type arm has up to <InlineMath math='4 \cdot 2 = 8'/> postures for one
                    pose. If <InlineMath math='r_{11} = r_{21} = 0'/>, then{" "}
                    <InlineMath math='\theta_5 = \pm 90^\circ'/>, axes 4 and 6 are collinear, and only the sum or the
                    difference of <InlineMath math='\theta_4'/> and <InlineMath math='\theta_6'/> is determined. This is
                    the wrist singularity of Chapter 5. An implementation fixes one of the two angles, for example at
                    its current value.
                </p>}
                ko={<p>
                    <InlineMath math='\cos\theta_5 < 0'/>인 쪽을 고르면 둘째 해{" "}
                    <InlineMath math='(\theta_4 + \pi,\ \pi - \theta_5,\ \theta_6 + \pi)'/>가 나온다. 위치 해 네 개와
                    합치면 PUMA형 팔은 자세 하나에 대해 최대 <InlineMath math='4 \cdot 2 = 8'/>개의 해를 갖는다.{" "}
                    <InlineMath math='r_{11} = r_{21} = 0'/>이면 <InlineMath math='\theta_5 = \pm 90^\circ'/>이고 축 4와
                    축 6이 collinear가 되어, <InlineMath math='\theta_4'/>와 <InlineMath math='\theta_6'/>의 합이나 차만
                    정해진다. 이것이 5장에서 본 손목의 singularity다. 구현에서는 두 각 중 하나를 현재 값 등으로
                    고정한다.
                </p>}
            />
            <T
                en={<p>
                    A 6R arm without such a structure has at most 16 solutions. They can be computed by eliminating
                    variables down to one polynomial of degree 16, a procedure given by Raghavan and Roth in{" "}
                    <a href="https://doi.org/10.1115/1.2919218" target="_blank" rel="noopener noreferrer">Inverse Kinematics of the General 6R Manipulator and Related Linkages</a>{" "}
                    (1993). Most industrial arms have a spherical wrist or three parallel axes in order to avoid this
                    computation.
                </p>}
                ko={<p>
                    이런 구조가 없는 6R 팔의 해는 최대 16개다. 변수를 소거해 16차 다항식 하나로 만들면 모든 해를 구할 수
                    있으며, 그 절차는 Raghavan과 Roth의{" "}
                    <a href="https://doi.org/10.1115/1.2919218" target="_blank" rel="noopener noreferrer">Inverse Kinematics of the General 6R Manipulator and Related Linkages</a>(1993)에
                    있다. 산업용 팔 대부분은 이런 계산을 피하려고 spherical wrist나 평행한 세 축을 갖는다.
                </p>}
            />

            <T en={<h2>Numerical Inverse Kinematics</h2>} ko={<h2>Numerical Inverse Kinematics</h2>}/>
            <T
                en={<p>
                    Many robots have no closed-form solution. The <strong>Newton–Raphson</strong> method solves{" "}
                    <InlineMath math='x_d - f(\theta) = 0'/> iteratively and is derived from a Taylor
                    expansion. Around a guess <InlineMath math='\theta^0'/> the forward kinematics is
                    approximately linear:
                </p>}
                ko={<p>
                    closed-form 해가 없는 로봇도 많다. <strong>Newton–Raphson</strong> 방법은{" "}
                    <InlineMath math='x_d - f(\theta) = 0'/>을 반복적으로 풀며, Taylor 전개에서
                    유도된다. 추정 <InlineMath math='\theta^0'/> 주변에서 Forward Kinematics는 근사적으로
                    선형이다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='x_d = f(\theta_d) \approx f(\theta^0) + \underbrace{\frac{\partial f}{\partial \theta}(\theta^0)}_{J(\theta^0)}\underbrace{(\theta_d - \theta^0)}_{\Delta\theta}
\quad\Longrightarrow\quad J(\theta^0)\,\Delta\theta = x_d - f(\theta^0)'/>
            </div>
            <Terms>
                <Term math='\theta_d'
                      en={<>new term: joint values that solve the problem</>}
                      ko={<>새로 추가된 항. 문제의 해인 관절 값</>}/>
                <Term math='\theta^0'
                      en={<>new term: initial guess</>}
                      ko={<>새로 추가된 항. initial guess</>}/>
                <Term math='\Delta\theta'
                      en={<>correction <InlineMath math='\theta_d - \theta^0'/></>}
                      ko={<>보정량 <InlineMath math='\theta_d - \theta^0'/></>}/>
            </Terms>
            <T
                en={<p>
                    Discard the higher-order terms and solve the linear equation for{" "}
                    <InlineMath math='\Delta\theta'/>:
                </p>}
                ko={<p>
                    고차항을 버리고 이 선형 방정식을 <InlineMath math='\Delta\theta'/>에 대해 풀면:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\Delta\theta = J^{\dagger}(\theta^0)\big(x_d - f(\theta^0)\big)
\quad\Longrightarrow\quad \theta^1 = \theta^0 + \Delta\theta'/>
            </div>
            <Terms>
                <Term math='J^{\dagger}'
                      en={<>new term: pseudoinverse of the Jacobian, defined below</>}
                      ko={<>새로 추가된 항. Jacobian의 pseudoinverse. 정의는 아래에 있다</>}/>
                <Term math='\theta^1'
                      en={<>estimate after the first step</>}
                      ko={<>첫 단계 뒤의 추정</>}/>
            </Terms>
            <T
                en={<p>
                    If <InlineMath math='\theta^0'/> is close enough to a solution, <InlineMath math='\theta^1'/> is
                    closer still. Repeating this step gives
                </p>}
                ko={<p>
                    <InlineMath math='\theta^0'/>이 해에 충분히 가까우면 <InlineMath math='\theta^1'/>은 해에 더
                    가까워진다. 이 과정을 반복하면 다음과 같다
                </p>}
            />
            <BlockMath math={`\\theta^{k+1} = \\theta^{k} + J^{\\dagger}(\\theta^{k})\\big(x_d - f(\\theta^{k})\\big)`}/>
            <Terms>
                <Term math='\theta^k'
                      en={<>new term: estimate of the solution after <InlineMath math='k'/> iterations</>}
                      ko={<>새로 추가된 항. <InlineMath math='k'/>번 반복한 뒤의 추정</>}/>
                <Term math='x_d'
                      en={<>desired end-effector coordinates</>}
                      ko={<>원하는 end-effector 좌표</>}/>
                <Term math='f'
                      en={<>forward kinematics in the same coordinates</>}
                      ko={<>같은 좌표로 쓴 forward kinematics</>}/>
                <Term math='J^{\dagger}'
                      en={<>pseudoinverse of the Jacobian <InlineMath math='J = \partial f/\partial\theta'/></>}
                      ko={<>Jacobian <InlineMath math='J = \partial f/\partial\theta'/>의 pseudoinverse</>}/>
            </Terms>
            <T
                en={<p>
                    where <InlineMath math='J^{\dagger}'/> is the Moore–Penrose <strong>pseudoinverse</strong>, which
                    reduces to <InlineMath math='J^{-1}'/> when the Jacobian is square and nonsingular. When{" "}
                    <InlineMath math='J \in \mathbb{R}^{m \times n}'/> has full rank but is not square, it is given by
                </p>}
                ko={<p>
                    여기서 <InlineMath math='J^{\dagger}'/>는 Moore–Penrose <strong>pseudoinverse</strong>로,
                    Jacobian이 정사각이고 nonsingular일 때는 <InlineMath math='J^{-1}'/>와 같다.{" "}
                    <InlineMath math='J \in \mathbb{R}^{m \times n}'/>가 full rank이지만 정사각이 아니면 다음과 같다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\begin{gathered}
J^{\dagger} = J^{\mathsf T}(JJ^{\mathsf T})^{-1} \;\;(n > m,\ \text{min-norm solution})\\[4pt]
J^{\dagger} = (J^{\mathsf T}J)^{-1}J^{\mathsf T} \;\;(n < m,\ \text{least-squares solution})
\end{gathered}'/>
            </div>
            <Terms>
                <Term math='m, n'
                      en={<>number of task coordinates and number of joints</>}
                      ko={<>task 좌표의 개수와 관절의 개수</>}/>
                <Term math='J'
                      en={<>Jacobian of full rank</>}
                      ko={<>full rank인 Jacobian</>}/>
            </Terms>
            <T
                en={<p>
                    Both formulas come from a short optimization problem.{" "}
                    <strong>Fat case</strong> (more joints than task coordinates,{" "}
                    <InlineMath math='n > m'/>): infinitely many <InlineMath math='y'/> satisfy{" "}
                    <InlineMath math='Jy = z'/>, so we choose the smallest one.
                </p>}
                ko={<p>
                    두 공식 모두 간단한 최적화 문제를 풀면 나온다. <strong><InlineMath math='J'/>가 fat인 경우</strong>(관절이 task
                    좌표보다 많은 <InlineMath math='n > m'/>): <InlineMath math='Jy = z'/>를 만족하는{" "}
                    <InlineMath math='y'/>가 무한히 많으므로 그중 크기가 가장 작은 것을 고른다.
                </p>}
            />
            <ol className="list-decimal pl-6 space-y-1">
                <li>
                    <T
                        en={<span>Minimize <InlineMath math='\tfrac{1}{2}\|y\|^2'/> subject to{" "}
                            <InlineMath math='Jy = z'/>, with a Lagrange multiplier{" "}
                            <InlineMath math='\lambda'/>:</span>}
                        ko={<span><InlineMath math='Jy = z'/>를 조건으로{" "}
                            <InlineMath math='\tfrac{1}{2}\|y\|^2'/>을 최소화한다. Lagrange multiplier{" "}
                            <InlineMath math='\lambda'/>를 도입한다:</span>}
                    />
                    <BlockMath math='L(y, \lambda) = \tfrac{1}{2}y^{\mathsf T}y - \lambda^{\mathsf T}(Jy - z)'/>
                </li>
                <li>
                    <T
                        en={<span>Set the derivative in <InlineMath math='y'/> to zero:</span>}
                        ko={<span><InlineMath math='y'/>에 대한 미분을 0으로 놓는다:</span>}
                    />
                    <BlockMath math='\frac{\partial L}{\partial y} = y - J^{\mathsf T}\lambda = 0
\;\Rightarrow\; y = J^{\mathsf T}\lambda'/>
                </li>
                <li>
                    <T
                        en={<span>Substitute into the constraint to find <InlineMath math='\lambda'/>:</span>}
                        ko={<span>제약식에 대입해 <InlineMath math='\lambda'/>를 구한다:</span>}
                    />
                    <BlockMath math='z = Jy = (JJ^{\mathsf T})\lambda
\;\Rightarrow\; \lambda = (JJ^{\mathsf T})^{-1}z'/>
                </li>
                <li>
                    <T
                        en={<span>Back-substitute to get the min-norm solution:</span>}
                        ko={<span>다시 대입하면 min-norm 해가 나온다:</span>}
                    />
                    <BlockMath math='y^* = J^{\mathsf T}(JJ^{\mathsf T})^{-1}z
\;\Rightarrow\; J^{\dagger} = J^{\mathsf T}(JJ^{\mathsf T})^{-1}'/>
                </li>
                <li>
                    <T
                        en={<span>To see that it is the smallest, note that any other solution is{" "}
                            <InlineMath math='y^* + n'/> with <InlineMath math='Jn = 0'/>, and{" "}
                            <InlineMath math='y^{*\mathsf T}n = \lambda^{\mathsf T}Jn = 0'/>, so by
                            the Pythagorean theorem:</span>}
                        ko={<span>이 해가 가장 작다는 것도 확인할 수 있다. 다른 해는 모두 <InlineMath math='Jn = 0'/>인{" "}
                            <InlineMath math='n'/>을 더한 <InlineMath math='y^* + n'/> 꼴이다.{" "}
                            <InlineMath math='y^{*\mathsf T}n = \lambda^{\mathsf T}Jn = 0'/>이므로 피타고라스 정리에
                            따라:</span>}
                    />
                    <BlockMath math='\|y^* + n\|^2 = \|y^*\|^2 + \|n\|^2 \;\ge\; \|y^*\|^2'/>
                </li>
            </ol>
            <T
                en={<p>
                    <strong>Tall case</strong> (<InlineMath math='n < m'/>): in general no exact solution exists, so
                    we minimize the error instead.
                </p>}
                ko={<p>
                    <strong><InlineMath math='J'/>가 tall인 경우</strong> (<InlineMath math='n < m'/>): 일반적으로 정확한 해가 없으므로 오차를
                    최소화한다.
                </p>}
            />
            <ol className="list-decimal pl-6 space-y-1">
                <li>
                    <T
                        en={<span>Choose the error to minimize:</span>}
                        ko={<span>최소화할 오차를 잡는다:</span>}
                    />
                    <BlockMath math='E(y) = \|Jy - z\|^2'/>
                </li>
                <li>
                    <T
                        en={<span>Set the gradient to zero to get the normal equation:</span>}
                        ko={<span>gradient를 0으로 놓으면 normal equation이 나온다:</span>}
                    />
                    <BlockMath math='\nabla E = 2J^{\mathsf T}Jy - 2J^{\mathsf T}z = 0
\;\Rightarrow\; J^{\mathsf T}Jy = J^{\mathsf T}z'/>
                </li>
                <li>
                    <T
                        en={<span>Solve to get the least-squares solution:</span>}
                        ko={<span>이를 풀면 least-squares 해가 나온다:</span>}
                    />
                    <BlockMath math='y^* = (J^{\mathsf T}J)^{-1}J^{\mathsf T}z
\;\Rightarrow\; J^{\dagger} = (J^{\mathsf T}J)^{-1}J^{\mathsf T}'/>
                </li>
            </ol>
            <T
                en={<p>
                    Iteration continues until the error{" "}
                    <InlineMath math='\lVert x_d - f(\theta)\rVert'/> falls below a tolerance. Step
                    through the iteration below. The tip moves toward the goal and converges in a few
                    steps.
                </p>}
                ko={<p>
                    오차 <InlineMath math='\lVert x_d - f(\theta)\rVert'/>가 tolerance 아래로 떨어질 때까지
                    반복한다. 아래 그림에서 한 스텝씩 진행하면 tip이 목표 쪽으로 움직이며 몇 스텝 만에
                    수렴한다.
                </p>}
            />
            <NewtonRaphsonIK/>
            <Example title={<T en={<>one iteration by hand</>} ko={<>손으로 하는 반복 한 번</>}/>}>
                <T
                    en={<p>
                        The arm <InlineMath math='L = (2, 1.5)'/> of the figure is to reach{" "}
                        <InlineMath math='x_d = (0.982, 2.299)'/>, whose righty solution is{" "}
                        <InlineMath math='\theta^* = (30^\circ, 90^\circ) = (0.5236, 1.5708)'/> rad. Start at{" "}
                        <InlineMath math='\theta^0 = (0, \pi/2)'/>, where <InlineMath math='f(\theta^0) = (2, 1.5)'/>. The
                        linear equation <InlineMath math='J\Delta\theta = x_d - f(\theta^0)'/> is
                    </p>}
                    ko={<p>
                        그림의 팔 <InlineMath math='L = (2, 1.5)'/>로 <InlineMath math='x_d = (0.982, 2.299)'/>에 도달하려
                        한다. righty 해는 <InlineMath math='\theta^* = (30^\circ, 90^\circ) = (0.5236, 1.5708)'/> rad이다.{" "}
                        <InlineMath math='\theta^0 = (0, \pi/2)'/>에서 시작하면{" "}
                        <InlineMath math='f(\theta^0) = (2, 1.5)'/>이고, 풀어야 할 선형 방정식{" "}
                        <InlineMath math='J\Delta\theta = x_d - f(\theta^0)'/>은 다음과 같다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='\begin{gathered} \begin{bmatrix} -1.5 & -1.5 \\ 2 & 0 \end{bmatrix}\begin{bmatrix} \Delta\theta_1 \\ \Delta\theta_2 \end{bmatrix} = \begin{bmatrix} -1.018 \\ 0.799 \end{bmatrix} \\[8pt] \Delta\theta_1 = \frac{0.799}{2} = 0.3995, \quad \Delta\theta_2 = \frac{1.018}{1.5} - 0.3995 = 0.279 \end{gathered}'/>
                </div>
                <Terms>
                    <Term math='\Delta\theta_1, \Delta\theta_2'
                          en={<>correction of the joint angles, in radians</>}
                          ko={<>관절각의 보정량. 단위 rad</>}/>
                </Terms>
                <T
                    en={<p>
                        So <InlineMath math='\theta^1 = (0.3995, 1.850)'/>, with tip at <InlineMath math='(0.901, 1.946)'/>.
                        Repeating the step gives
                    </p>}
                    ko={<p>
                        따라서 <InlineMath math='\theta^1 = (0.3995, 1.850)'/>이고 tip은{" "}
                        <InlineMath math='(0.901, 1.946)'/>에 있다. 같은 단계를 되풀이하면 다음과 같다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <table className="table-center text-sm">
                        <thead>
                            <tr className="border-b border-border text-muted">
                                <th className="px-3 py-1.5"><InlineMath math='k'/></th>
                                <th className="px-3 py-1.5"><InlineMath math='\theta^k'/> (rad)</th>
                                <th className="px-3 py-1.5"><InlineMath math='\|x_d - f(\theta^k)\|'/></th>
                                <th className="px-3 py-1.5"><InlineMath math='\|\theta^k - \theta^*\|'/></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5">0</td>
                                <td className="px-3 py-1.5"><InlineMath math='(0,\ 1.5708)'/></td>
                                <td className="px-3 py-1.5">1.294</td>
                                <td className="px-3 py-1.5">0.524</td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5">1</td>
                                <td className="px-3 py-1.5"><InlineMath math='(0.3995,\ 1.8499)'/></td>
                                <td className="px-3 py-1.5">0.363</td>
                                <td className="px-3 py-1.5">0.305</td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5">2</td>
                                <td className="px-3 py-1.5"><InlineMath math='(0.5161,\ 1.5861)'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='1.9\times10^{-2}'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='1.7\times10^{-2}'/></td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5">3</td>
                                <td className="px-3 py-1.5"><InlineMath math='(0.5236,\ 1.5709)'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='7.2\times10^{-5}'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='6.4\times10^{-5}'/></td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5">4</td>
                                <td className="px-3 py-1.5"><InlineMath math='(0.5236,\ 1.5708)'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='1.1\times10^{-9}'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='9.9\times10^{-10}'/></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <T
                    en={<p>
                        From <InlineMath math='k = 2'/> on, the number of correct digits roughly doubles in each step.
                    </p>}
                    ko={<p>
                        <InlineMath math='k = 2'/>부터는 맞는 자릿수가 한 단계마다 대략 두 배로 늘어난다.
                    </p>}
                />
            </Example>
            <Theorem title={<T en={<>local quadratic convergence</>} ko={<>국소적인 quadratic convergence</>}/>}>
                <T
                    en={<p>
                        Let <InlineMath math='n = m'/>, <InlineMath math='f(\theta^*) = x_d'/>, and suppose that in a ball
                        of radius <InlineMath math='\rho'/> around <InlineMath math='\theta^*'/> the Jacobian is invertible
                        with <InlineMath math='\|J^{-1}(\theta)\| \le \beta'/> and satisfies{" "}
                        <InlineMath math="\|J(\theta) - J(\theta')\| \le \gamma\|\theta - \theta'\|"/>. If{" "}
                        <InlineMath math='\|\theta^0 - \theta^*\| < \min(\rho,\ 2/(\beta\gamma))'/>, then{" "}
                        <InlineMath math='\theta^k \to \theta^*'/> and
                    </p>}
                    ko={<p>
                        <InlineMath math='n = m'/>이고 <InlineMath math='f(\theta^*) = x_d'/>라 한다.{" "}
                        <InlineMath math='\theta^*'/>를 중심으로 반지름 <InlineMath math='\rho'/>인 공 안에서 Jacobian이
                        invertible이고 <InlineMath math='\|J^{-1}(\theta)\| \le \beta'/>,{" "}
                        <InlineMath math="\|J(\theta) - J(\theta')\| \le \gamma\|\theta - \theta'\|"/>라 한다.{" "}
                        <InlineMath math='\|\theta^0 - \theta^*\| < \min(\rho,\ 2/(\beta\gamma))'/>이면{" "}
                        <InlineMath math='\theta^k \to \theta^*'/>이고 다음이 성립한다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='\|\theta^{k+1} - \theta^*\| \;\le\; \frac{\beta\gamma}{2}\,\|\theta^k - \theta^*\|^2'/>
                </div>
                <Terms>
                    <Term math='\theta^*'
                          en={<>new term: the solution that the iteration approaches</>}
                          ko={<>새로 추가된 항. 반복이 다가가는 해</>}/>
                    <Term math='\beta'
                          en={<>new term: bound on the inverse Jacobian, large near singularities (not the elbow angle used above)</>}
                          ko={<>새로 추가된 항. Jacobian 역행렬의 상한. singularity 근처에서 커진다. 앞에서 쓴 팔꿈치 각과는 다른 기호다</>}/>
                    <Term math='\gamma'
                          en={<>new term: Lipschitz constant of the Jacobian, a measure of the curvature of <InlineMath math='f'/> (not the bearing used above)</>}
                          ko={<>새로 추가된 항. Jacobian의 Lipschitz 상수. <InlineMath math='f'/>가 얼마나 휘어 있는지 나타낸다. 앞에서 쓴 방위각과는 다른 기호다</>}/>
                    <Term math='\rho'
                          en={<>new term: radius of the ball where the assumptions hold</>}
                          ko={<>새로 추가된 항. 가정이 성립하는 공의 반지름</>}/>
                </Terms>
            </Theorem>
            <Proof>
                <T
                    en={<p>
                        Write <InlineMath math='e_k = \theta^* - \theta^k'/>. By the fundamental theorem of calculus{" "}
                        <InlineMath math='x_d - f(\theta^k) = \int_0^1 J(\theta^k + \sigma e_k)\,e_k\,d\sigma'/>. Subtract
                        the update from <InlineMath math='\theta^*'/> and factor out the inverse:
                    </p>}
                    ko={<p>
                        <InlineMath math='e_k = \theta^* - \theta^k'/>로 쓴다. 미적분의 기본 정리에 따라{" "}
                        <InlineMath math='x_d - f(\theta^k) = \int_0^1 J(\theta^k + \sigma e_k)\,e_k\,d\sigma'/>다.{" "}
                        <InlineMath math='\theta^*'/>에서 갱신식을 빼고 역행렬로 묶으면
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='\begin{aligned} e_{k+1} &= e_k - J^{-1}(\theta^k)\int_0^1 J(\theta^k + \sigma e_k)e_k\,d\sigma \\ &= -J^{-1}(\theta^k)\int_0^1\big(J(\theta^k + \sigma e_k) - J(\theta^k)\big)e_k\,d\sigma \end{aligned}'/>
                </div>
                <Terms>
                    <Term math='e_k'
                          en={<>new term: remaining joint error <InlineMath math='\theta^* - \theta^k'/></>}
                          ko={<>새로 추가된 항. 남은 관절 오차 <InlineMath math='\theta^* - \theta^k'/></>}/>
                    <Term math='\sigma'
                          en={<>integration variable between 0 and 1</>}
                          ko={<>0과 1 사이의 적분 변수</>}/>
                </Terms>
                <T
                    en={<p>
                        The difference of Jacobians is at most <InlineMath math='\gamma\sigma\|e_k\|'/>, and{" "}
                        <InlineMath math='\int_0^1\sigma\,d\sigma = 1/2'/>, which gives the bound. If{" "}
                        <InlineMath math='\|e_0\| < 2/(\beta\gamma)'/>, the factor{" "}
                        <InlineMath math='\frac{\beta\gamma}{2}\|e_0\|'/> is a number <InlineMath math='c < 1'/>, so{" "}
                        <InlineMath math='\|e_1\| \le c\|e_0\|'/>. The iterates stay in the ball and by induction{" "}
                        <InlineMath math='\|e_k\| \le c^k\|e_0\| \to 0'/>.
                    </p>}
                    ko={<p>
                        Jacobian의 차이는 <InlineMath math='\gamma\sigma\|e_k\|'/> 이하이고{" "}
                        <InlineMath math='\int_0^1\sigma\,d\sigma = 1/2'/>이므로 부등식이 나온다.{" "}
                        <InlineMath math='\|e_0\| < 2/(\beta\gamma)'/>이면{" "}
                        <InlineMath math='c = \frac{\beta\gamma}{2}\|e_0\| < 1'/>이고{" "}
                        <InlineMath math='\|e_1\| \le c\|e_0\|'/>다. 추정은 공을 벗어나지 않고, 귀납법으로{" "}
                        <InlineMath math='\|e_k\| \le c^k\|e_0\| \to 0'/>이다.
                    </p>}
                />
            </Proof>
            <T
                en={<p>
                    The theorem names the three things that matter: a good initial guess, small curvature, and distance
                    from singularities, where <InlineMath math='\beta'/> grows without bound. It gives no information
                    about guesses outside the ball. There the step can be large and in a wrong direction. The figure
                    above therefore limits <InlineMath math='\|\Delta\theta\|'/> to 0.5 rad per iteration. The start{" "}
                    <InlineMath math='\theta^0 = (0, 0)'/> shows a complete failure: <InlineMath math='J'/> has a zero
                    first row, no correction along the arm is computed, and a target on the <InlineMath math='x'/>-axis
                    inside the workspace is never approached.
                </p>}
                ko={<p>
                    이 정리는 중요한 조건 세 가지를 알려 준다. initial guess가 좋아야 하고, 곡률이 작아야 하고,{" "}
                    <InlineMath math='\beta'/>가 한없이 커지는 singularity에서 떨어져 있어야 한다. 공 바깥의 initial
                    guess에 대해서는 아무것도 말해 주지 않는다. 그곳에서는 한 step이 너무 크거나 방향이 틀릴 수 있다.
                    그래서 위 그림에서는 한 번의 <InlineMath math='\|\Delta\theta\|'/>를 0.5 rad로 제한했다.{" "}
                    <InlineMath math='\theta^0 = (0, 0)'/>에서는 반복이 완전히 실패한다. <InlineMath math='J'/>의 첫
                    행이 0이라 팔이 뻗은 방향으로는 보정이 계산되지 않고, workspace 안쪽의 <InlineMath math='x'/>축 위에
                    있는 목표점에는 전혀 다가가지 못한다.
                </p>}
            />
            <T
                en={<p>
                    When there are several IK solutions, the method finds the one whose{" "}
                    <em>basin of attraction</em> contains the initial guess. In the map below, every
                    pixel is an initial guess <InlineMath math='(\theta_1, \theta_2)'/>, colored
                    by the solution Newton–Raphson reaches from there. Most guesses converge to a nearby
                    solution, but the boundary is complicated. Guesses near it, or near the gray singular
                    band at <InlineMath math='\theta_2 \approx 0'/>, may take many steps or fail to converge. For this reason
                    controllers usually start each IK call from the solution of the previous timestep:
                </p>}
                ko={<p>
                    IK 해가 여러 개일 때 이 방법은 initial guess가 속한 <em>basin of attraction</em>의
                    해를 찾는다. 아래 지도에서 픽셀 하나는 initial guess{" "}
                    <InlineMath math='(\theta_1, \theta_2)'/> 하나이고, 거기서 출발한 Newton–Raphson이 도달한 해의 색으로
                    칠했다. 대부분의 추정은 가까운 해로 수렴하지만 경계는 복잡하다. 경계 근처나{" "}
                    <InlineMath math='\theta_2 \approx 0'/>의 회색 singular 영역 근처에서 출발하면 오래 걸리거나 수렴하지 못할 수 있다.
                    그래서 실제 제어기는 보통 직전 시각의 해를 다음 IK 호출의 initial guess로 쓴다:
                </p>}
            />
            <BasinOfAttraction/>
            <T en={<h3>Damped least squares</h3>} ko={<h3>Damped least squares</h3>}/>
            <T
                en={<p>
                    Near a singularity the pseudoinverse divides by a small singular value and requests very large joint
                    motions. Damped least squares limits them by penalizing the size of the step:
                </p>}
                ko={<p>
                    singularity 근처에서 pseudoinverse는 작은 singular value로 나누게 되어 아주 큰 관절 운동을 요구한다.
                    damped least squares는 step의 크기에 penalty를 주어 이를 제한한다.
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\min_{\Delta\theta}\ \|J\Delta\theta - e\|^2 + \lambda^2\|\Delta\theta\|^2 \quad\Longrightarrow\quad \Delta\theta = J^{\mathsf T}(JJ^{\mathsf T} + \lambda^2 I)^{-1}e'/>
            </div>
            <Terms>
                <Term math='e'
                      en={<>task-space error, <InlineMath math='x_d - f(\theta^k)'/></>}
                      ko={<>task space의 오차 <InlineMath math='x_d - f(\theta^k)'/></>}/>
                <Term math='\lambda'
                      en={<>new term: damping factor, <InlineMath math='\lambda > 0'/></>}
                      ko={<>새로 추가된 항. damping factor. <InlineMath math='\lambda > 0'/></>}/>
            </Terms>
            <Proof>
                <T
                    en={<p>
                        The gradient of the cost is{" "}
                        <InlineMath math='2J^{\mathsf T}(J\Delta\theta - e) + 2\lambda^2\Delta\theta'/>, and the cost is
                        strictly convex, so the minimizer is the unique solution of{" "}
                        <InlineMath math='(J^{\mathsf T}J + \lambda^2I)\Delta\theta = J^{\mathsf T}e'/>. The identity{" "}
                        <InlineMath math='(J^{\mathsf T}J + \lambda^2I)J^{\mathsf T} = J^{\mathsf T}(JJ^{\mathsf T} + \lambda^2I)'/>,
                        multiplied by the two inverses, turns this into the stated form, in which the matrix to invert is{" "}
                        <InlineMath math='m\times m'/> instead of <InlineMath math='n\times n'/>.
                    </p>}
                    ko={<p>
                        비용의 gradient는 <InlineMath math='2J^{\mathsf T}(J\Delta\theta - e) + 2\lambda^2\Delta\theta'/>다.
                        비용이 strictly convex이므로 최소점은{" "}
                        <InlineMath math='(J^{\mathsf T}J + \lambda^2I)\Delta\theta = J^{\mathsf T}e'/>의 유일한 해다.
                        항등식{" "}
                        <InlineMath math='(J^{\mathsf T}J + \lambda^2I)J^{\mathsf T} = J^{\mathsf T}(JJ^{\mathsf T} + \lambda^2I)'/>의
                        양쪽에 두 역행렬을 곱하면 위의 식이 된다. 이 식에서는 <InlineMath math='n\times n'/> 대신{" "}
                        <InlineMath math='m\times m'/> 행렬의 역을 구한다.
                    </p>}
                />
            </Proof>
            <T
                en={<p>
                    With the singular value decomposition <InlineMath math='J = \sum_i\ell_iu_iv_i^{\mathsf T}'/>, the
                    step is{" "}
                    <InlineMath math='\Delta\theta = \sum_i\frac{\ell_i}{\ell_i^2 + \lambda^2}(u_i^{\mathsf T}e)\,v_i'/>.
                    For <InlineMath math='\ell_i \gg \lambda'/> the factor is close to <InlineMath math='1/\ell_i'/>, as
                    in the pseudoinverse. For <InlineMath math='\ell_i \ll \lambda'/> it is close to{" "}
                    <InlineMath math='\ell_i/\lambda^2'/> and goes to zero. Its maximum over all{" "}
                    <InlineMath math='\ell_i'/> is <InlineMath math='1/(2\lambda)'/>, reached at{" "}
                    <InlineMath math='\ell_i = \lambda'/>, so <InlineMath math='\|\Delta\theta\| \le \|e\|/(2\lambda)'/>{" "}
                    in every configuration.
                </p>}
                ko={<p>
                    singular value decomposition <InlineMath math='J = \sum_i\ell_iu_iv_i^{\mathsf T}'/>를 쓰면 step은{" "}
                    <InlineMath math='\Delta\theta = \sum_i\frac{\ell_i}{\ell_i^2 + \lambda^2}(u_i^{\mathsf T}e)\,v_i'/>다.{" "}
                    <InlineMath math='\ell_i \gg \lambda'/>이면 계수가 pseudoinverse와 같이{" "}
                    <InlineMath math='1/\ell_i'/>에 가깝다. <InlineMath math='\ell_i \ll \lambda'/>이면{" "}
                    <InlineMath math='\ell_i/\lambda^2'/>에 가까워져 0으로 간다. <InlineMath math='\ell_i'/>에 대한
                    최댓값은 <InlineMath math='\ell_i = \lambda'/>에서 <InlineMath math='1/(2\lambda)'/>이므로, 어떤
                    configuration에서도 <InlineMath math='\|\Delta\theta\| \le \|e\|/(2\lambda)'/>다.
                </p>}
            />
            <Example title={<T en={<>an almost stretched arm</>} ko={<>거의 펴진 팔</>}/>}>
                <T
                    en={<p>
                        For <InlineMath math='L = (2, 1.5)'/> at <InlineMath math='\theta = (0, 1^\circ)'/> the singular
                        values are 3.808 and 0.01375. The requested correction is <InlineMath math='e = (-0.1, 0)'/>, that
                        is, 0.1 toward the base.
                    </p>}
                    ko={<p>
                        <InlineMath math='L = (2, 1.5)'/>, <InlineMath math='\theta = (0, 1^\circ)'/>에서 singular value는
                        3.808과 0.01375다. 요구하는 보정은 base 쪽으로 0.1, 즉 <InlineMath math='e = (-0.1, 0)'/>이다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <table className="table-center text-sm">
                        <thead>
                            <tr className="border-b border-border text-muted">
                                <th className="px-3 py-1.5"><InlineMath math='\lambda'/></th>
                                <th className="px-3 py-1.5"><InlineMath math='\Delta\theta'/> (rad)</th>
                                <th className="px-3 py-1.5"><InlineMath math='J\Delta\theta'/></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5">0 (Newton)</td>
                                <td className="px-3 py-1.5"><InlineMath math='(-2.86,\ 6.68)'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='(-0.1,\ 0)'/></td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5">0.01</td>
                                <td className="px-3 py-1.5"><InlineMath math='(-1.87,\ 4.37)'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='(-0.0654,\ 0.0003)'/></td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5">0.1</td>
                                <td className="px-3 py-1.5"><InlineMath math='(-0.053,\ 0.124)'/></td>
                                <td className="px-3 py-1.5"><InlineMath math='(-0.0019,\ 0.0009)'/></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <T
                    en={<p>
                        The Newton step asks for more than one full turn of the elbow, far outside the range where the
                        linear model holds. With <InlineMath math='\lambda = 0.1'/> the step is moderate, but it covers only
                        2 % of the requested motion per iteration. The damping factor exchanges accuracy in the singular
                        direction for bounded joint motion.
                    </p>}
                    ko={<p>
                        Newton step은 팔꿈치를 한 바퀴 넘게 돌리라고 요구하며, 이는 선형 근사가 성립하는 범위를 크게
                        벗어난다. <InlineMath math='\lambda = 0.1'/>이면 step의 크기가 적당하지만, 한 번에 요구한 운동의 2
                        %만 이룬다. damping factor는 singular한 방향의 정확도를 줄이는 대신 관절 운동의 크기를 제한한다.
                    </p>}
                />
            </Example>
            <T
                en={<p>
                    A constant <InlineMath math='\lambda'/> slows the convergence everywhere. A common choice is{" "}
                    <InlineMath math='\lambda = 0'/> while the smallest singular value, or{" "}
                    <InlineMath math='\sqrt{\det JJ^{\mathsf T}}'/>, is above a threshold, and a value that increases
                    smoothly below it. The method was introduced for robot arms by Nakamura and Hanafusa
                    (<em>Inverse Kinematic Solutions with Singularity Robustness for Robot Manipulator Control</em>,
                    ASME Journal of Dynamic Systems, Measurement, and Control 108, 1986) and by Wampler
                    (<em>Manipulator Inverse Kinematic Solutions Based on Vector Formulations and Damped Least-Squares Methods</em>,
                    IEEE Transactions on Systems, Man, and Cybernetics 16(1), 1986).
                </p>}
                ko={<p>
                    <InlineMath math='\lambda'/>를 상수로 두면 모든 곳에서 수렴이 느려진다. 그래서 가장 작은 singular
                    value나 <InlineMath math='\sqrt{\det JJ^{\mathsf T}}'/>가 기준값보다 크면{" "}
                    <InlineMath math='\lambda = 0'/>으로 두고, 그 아래에서 매끄럽게 키우는 방식을 흔히 쓴다. 로봇 팔에
                    이 방법을 도입한 것은 Nakamura와
                    Hanafusa(<em>Inverse Kinematic Solutions with Singularity Robustness for Robot Manipulator Control</em>,
                    ASME Journal of Dynamic Systems, Measurement, and Control 108, 1986), 그리고
                    Wampler(<em>Manipulator Inverse Kinematic Solutions Based on Vector Formulations and Damped Least-Squares Methods</em>,
                    IEEE Transactions on Systems, Man, and Cybernetics 16(1), 1986)다.
                </p>}
            />
            <T en={<h3>Iteration on SE(3)</h3>} ko={<h3>SE(3)에서의 반복</h3>}/>
            <T
                en={<p>
                    When the goal is a full pose <InlineMath math='T_{sd} \in SE(3)'/> rather than a coordinate vector, the same
                    algorithm uses the body Jacobian <InlineMath math='J_b'/> and replaces the error with the body twist{" "}
                    <InlineMath math='[\mathcal{V}_b] = \log\!\big(T_{sb}^{-1}(\theta)\,T_{sd}\big)'/> that would carry
                    the current frame to the goal in unit time.
                </p>}
                ko={<p>
                    목표가 좌표 벡터 대신 자세 <InlineMath math='T_{sd} \in SE(3)'/>로 주어져도 같은 알고리즘을 쓴다. 이때는
                    body Jacobian <InlineMath math='J_b'/>를 쓰고, 오차 자리에 body twist{" "}
                    <InlineMath math='[\mathcal{V}_b] = \log\!\big(T_{sb}^{-1}(\theta)\,T_{sd}\big)'/>를 넣는다. 현재 frame을
                    단위 시간 동안 목표로 옮기는 twist다.
                </p>}
            />
            <T
                en={<p>
                    The difference <InlineMath math='T_{sd} - T_{sb}'/> cannot serve as the error, because it is not an
                    element of <InlineMath math='SE(3)'/> or <InlineMath math='\mathfrak{se}(3)'/> and has no meaning as
                    a motion. The body twist is the right replacement for the following reason. For a small joint step
                    the pose changes by{" "}
                    <InlineMath math='T_{sb}(\theta + \Delta\theta) \approx T_{sb}(\theta)\,e^{[J_b(\theta)\Delta\theta]}'/>,
                    since <InlineMath math='J_b\Delta\theta'/> is a small body twist. The goal is reached when the
                    exponential equals <InlineMath math='T_{sb}^{-1}T_{sd}'/>. Taking the logarithm of both sides gives
                    the linear equation
                </p>}
                ko={<p>
                    <InlineMath math='T_{sd} - T_{sb}'/>는 <InlineMath math='SE(3)'/>이나{" "}
                    <InlineMath math='\mathfrak{se}(3)'/>의 원소가 아니고 운동으로서의 의미도 없으므로 오차로 쓸 수
                    없다. body twist가 그 자리에 들어가는 이유는 다음과 같다. <InlineMath math='J_b\Delta\theta'/>는
                    작은 body twist이므로, 작은 관절 step에 대해 자세는{" "}
                    <InlineMath math='T_{sb}(\theta + \Delta\theta) \approx T_{sb}(\theta)\,e^{[J_b(\theta)\Delta\theta]}'/>로
                    변한다. 이 exponential이 <InlineMath math='T_{sb}^{-1}T_{sd}'/>와 같으면 목표에 도달한다. 양변에
                    logarithm을 취하면 선형 방정식이 나온다.
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='J_b(\theta^k)\,\Delta\theta = \mathcal{V}_b, \qquad [\mathcal{V}_b] = \log\big(T_{sb}^{-1}(\theta^k)\,T_{sd}\big), \qquad \theta^{k+1} = \theta^k + J_b^{\dagger}(\theta^k)\,\mathcal{V}_b'/>
            </div>
            <Terms>
                <Term math='\mathcal{V}_b'
                      en={<>new term: body twist <InlineMath math='(\omega_b, v_b)'/> that carries the current frame to the goal in unit time</>}
                      ko={<>새로 추가된 항. 현재 frame을 단위 시간에 목표로 옮기는 body twist <InlineMath math='(\omega_b, v_b)'/></>}/>
                <Term math='T_{sb}(\theta)'
                      en={<>current pose from the forward kinematics</>}
                      ko={<>forward kinematics로 구한 현재 자세</>}/>
                <Term math='T_{sd}'
                      en={<>desired pose</>}
                      ko={<>원하는 자세</>}/>
                <Term math='J_b'
                      en={<>body Jacobian of Chapter 5</>}
                      ko={<>5장의 body Jacobian</>}/>
            </Terms>
            <T
                en={<ol className="list-decimal pl-6 space-y-1">
                    <li>
                        Set <InlineMath math='k = 0'/> and choose <InlineMath math='\theta^0'/>, usually the present
                        joint angles.
                    </li>
                    <li>
                        Compute <InlineMath math='T_{sb}(\theta^k)'/> and{" "}
                        <InlineMath math='\mathcal{V}_b = (\omega_b, v_b)'/> from the matrix logarithm.
                    </li>
                    <li>
                        Stop if <InlineMath math='\|\omega_b\| \le \epsilon_\omega'/> and{" "}
                        <InlineMath math='\|v_b\| \le \epsilon_v'/>. Two tolerances are needed because the units differ,
                        for example 0.001 rad and 0.1 mm.
                    </li>
                    <li>
                        Otherwise update <InlineMath math='\theta^k'/>, increase <InlineMath math='k'/>, and report
                        failure when <InlineMath math='k'/> exceeds a limit, typically 20. At the end, wrap the angles
                        into <InlineMath math='(-\pi, \pi]'/> and check the joint limits, which the iteration does not
                        know.
                    </li>
                </ol>}
                ko={<ol className="list-decimal pl-6 space-y-1">
                    <li>
                        <InlineMath math='k = 0'/>으로 두고 <InlineMath math='\theta^0'/>를 고른다. 보통 현재 관절각을
                        쓴다.
                    </li>
                    <li>
                        <InlineMath math='T_{sb}(\theta^k)'/>를 계산하고 matrix logarithm으로{" "}
                        <InlineMath math='\mathcal{V}_b = (\omega_b, v_b)'/>를 구한다.
                    </li>
                    <li>
                        <InlineMath math='\|\omega_b\| \le \epsilon_\omega'/>이고{" "}
                        <InlineMath math='\|v_b\| \le \epsilon_v'/>이면 끝낸다. 단위가 다르므로 tolerance도 두 개가
                        필요하다. 예를 들어 0.001 rad과 0.1 mm를 쓴다.
                    </li>
                    <li>
                        아니면 <InlineMath math='\theta^k'/>를 갱신하고 <InlineMath math='k'/>를 늘린다.{" "}
                        <InlineMath math='k'/>가 한계(보통 20)를 넘으면 실패로 보고한다. 끝나면 각을{" "}
                        <InlineMath math='(-\pi, \pi]'/>로 바꾸고 관절 한계를 검사한다. 이 반복은 관절 한계를 고려하지
                        않는다.
                    </li>
                </ol>}
            />
            <Example title={<T en={<>a full pose for the planar 3R arm</>} ko={<>평면 3R 팔의 자세</>}/>}>
                <T
                    en={<p>
                        The goal is the pose computed in Chapter 4 for <InlineMath math='L = (2.5, 2, 1.5)'/>: position{" "}
                        <InlineMath math='(3.665, 3.25)'/>, heading <InlineMath math='0^\circ'/>. The start is{" "}
                        <InlineMath math='\theta^0 = (0.4, 1.2, -1.4)'/>, where the tip is at{" "}
                        <InlineMath math='(3.714, 3.271)'/> with heading 0.2 rad. The error twist is{" "}
                        <InlineMath math='(\omega_z; v_x, v_y) = (-0.2; -0.051, -0.016)'/>, and solving with{" "}
                        <InlineMath math='J_b(\theta^0)'/> gives{" "}
                        <InlineMath math='\Delta\theta = (0.117, -0.120, -0.197)'/>.
                    </p>}
                    ko={<p>
                        목표는 4장에서 <InlineMath math='L = (2.5, 2, 1.5)'/>인 팔에 대해 계산한 자세, 즉 위치{" "}
                        <InlineMath math='(3.665, 3.25)'/>, 방향 <InlineMath math='0^\circ'/>다.{" "}
                        <InlineMath math='\theta^0 = (0.4, 1.2, -1.4)'/>에서 시작하면 tip은{" "}
                        <InlineMath math='(3.714, 3.271)'/>에 있고 방향은 0.2 rad이다. 오차 twist는{" "}
                        <InlineMath math='(\omega_z; v_x, v_y) = (-0.2; -0.051, -0.016)'/>이고,{" "}
                        <InlineMath math='J_b(\theta^0)'/>로 풀면{" "}
                        <InlineMath math='\Delta\theta = (0.117, -0.120, -0.197)'/>이다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <table className="table-center text-sm">
                        <thead>
                            <tr className="border-b border-border text-muted">
                                <th className="px-3 py-1.5"><InlineMath math='k'/></th>
                                <th className="px-3 py-1.5"><InlineMath math='\theta^k'/> (rad)</th>
                                <th className="px-3 py-1.5"><InlineMath math='\|\omega_b\|'/></th>
                                <th className="px-3 py-1.5"><InlineMath math='\|v_b\|'/></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5">0</td>
                                <td className="px-3 py-1.5"><InlineMath math='(0.4000,\ 1.2000,\ -1.4000)'/></td>
                                <td className="px-3 py-1.5">0.2</td>
                                <td className="px-3 py-1.5"><InlineMath math='5.4\times10^{-2}'/></td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5">1</td>
                                <td className="px-3 py-1.5"><InlineMath math='(0.5165,\ 1.0801,\ -1.5966)'/></td>
                                <td className="px-3 py-1.5">0</td>
                                <td className="px-3 py-1.5"><InlineMath math='4.6\times10^{-2}'/></td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5">2</td>
                                <td className="px-3 py-1.5"><InlineMath math='(0.5233,\ 1.0477,\ -1.5710)'/></td>
                                <td className="px-3 py-1.5">0</td>
                                <td className="px-3 py-1.5"><InlineMath math='6.9\times10^{-4}'/></td>
                            </tr>
                            <tr className="border-b border-border">
                                <td className="px-3 py-1.5">3</td>
                                <td className="px-3 py-1.5"><InlineMath math='(0.5236,\ 1.0472,\ -1.5708)'/></td>
                                <td className="px-3 py-1.5">0</td>
                                <td className="px-3 py-1.5"><InlineMath math='1.5\times10^{-7}'/></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <T
                    en={<p>
                        The heading error disappears in one step because the heading of a planar arm,{" "}
                        <InlineMath math='\theta_1 + \theta_2 + \theta_3'/>, is linear in the joint angles. The position
                        converges quadratically.
                    </p>}
                    ko={<p>
                        평면 팔의 방향 <InlineMath math='\theta_1 + \theta_2 + \theta_3'/>은 관절각에 대해 선형이므로 방향
                        오차는 한 번에 없어진다. 위치는 quadratic convergence를 보인다.
                    </p>}
                />
            </Example>
            <T
                en={<p>
                    <strong>Cost.</strong> One iteration evaluates the forward kinematics and the Jacobian, which are
                    linear in <InlineMath math='n'/>, and solves a <InlineMath math='6\times 6'/> system. Starting from
                    the solution of the previous control cycle, one or two iterations are usually enough. Forming{" "}
                    <InlineMath math='J^{\dagger}'/> explicitly is unnecessary. For <InlineMath math='n \ge 6'/> it
                    suffices to solve <InlineMath math='(J_bJ_b^{\mathsf T})y = \mathcal{V}_b'/> and set{" "}
                    <InlineMath math='\Delta\theta = J_b^{\mathsf T}y'/>, but this squares the condition number, so near
                    singularities an SVD or QR factorization of <InlineMath math='J_b'/> is preferable.
                </p>}
                ko={<p>
                    <strong>계산량.</strong> 반복 한 번에 forward kinematics와 Jacobian을 계산하고{" "}
                    <InlineMath math='6\times 6'/> 연립방정식을 푼다. 앞의 두 계산량은 <InlineMath math='n'/>에
                    비례한다. 직전 제어 주기의 해에서 시작하면 대개 한두 번이면 된다. <InlineMath math='J^{\dagger}'/>를
                    직접 만들 필요는 없다. <InlineMath math='n \ge 6'/>이면{" "}
                    <InlineMath math='(J_bJ_b^{\mathsf T})y = \mathcal{V}_b'/>를 풀고{" "}
                    <InlineMath math='\Delta\theta = J_b^{\mathsf T}y'/>로 두면 된다. 다만 이렇게 하면 condition
                    number가 제곱이 되므로, singularity 근처에서는 <InlineMath math='J_b'/>의 SVD나 QR 분해를 쓰는 편이
                    낫다.
                </p>}
            />

            <T en={<h2>Inverse Velocity Kinematics</h2>} ko={<h2>Inverse Velocity Kinematics</h2>}/>
            <T
                en={<p>
                    Trajectory following needs a related problem: finding the joint velocities that produce a desired
                    end-effector twist <InlineMath math='\mathcal{V}_d'/>. Inverting{" "}
                    <InlineMath math='J(\theta)\dot\theta = \mathcal{V}_d'/> with the pseudoinverse gives
                </p>}
                ko={<p>
                    trajectory를 tracking하려면 원하는 end-effector twist{" "}
                    <InlineMath math='\mathcal{V}_d'/>를 내는 관절 속도를 구해야 한다.{" "}
                    <InlineMath math='J(\theta)\dot\theta = \mathcal{V}_d'/>를 pseudoinverse로 풀면 다음을 얻는다
                </p>}
            />
            <BlockMath math={`\\dot\\theta = J^{\\dagger}(\\theta)\\,\\mathcal{V}_d`}/>
            <Terms>
                <Term math='\dot\theta'
                      en={<>joint velocity to be commanded</>}
                      ko={<>명령할 관절 속도</>}/>
                <Term math='\mathcal{V}_d'
                      en={<>new term: desired end-effector twist, in the frame of <InlineMath math='J'/></>}
                      ko={<>새로 추가된 항. <InlineMath math='J'/>와 같은 frame에서 표현한 원하는 end-effector twist</>}/>
                <Term math='J^{\dagger}'
                      en={<>pseudoinverse, <InlineMath math='J^{\mathsf T}(JJ^{\mathsf T})^{-1}'/> for a redundant arm of full rank</>}
                      ko={<>pseudoinverse. full rank인 redundant 팔이면 <InlineMath math='J^{\mathsf T}(JJ^{\mathsf T})^{-1}'/></>}/>
            </Terms>
            <Theorem title={<T en={<>all solutions of a redundant arm</>} ko={<>redundant 팔의 모든 해</>}/>}>
                <T
                    en={<p>
                        Let <InlineMath math='J \in \mathbb{R}^{m\times n}'/> with <InlineMath math='n > m'/> have rank{" "}
                        <InlineMath math='m'/>. The solutions of <InlineMath math='J\dot\theta = \mathcal{V}_d'/> are
                        exactly
                    </p>}
                    ko={<p>
                        <InlineMath math='n > m'/>인 <InlineMath math='J \in \mathbb{R}^{m\times n}'/>의 rank가{" "}
                        <InlineMath math='m'/>이라 한다. <InlineMath math='J\dot\theta = \mathcal{V}_d'/>의 해는 정확히
                        다음과 같다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='\dot\theta = J^{\dagger}\mathcal{V}_d + (I - J^{\dagger}J)\,\dot\theta_0, \qquad \dot\theta_0 \in \mathbb{R}^n'/>
                </div>
                <Terms>
                    <Term math='I - J^{\dagger}J'
                          en={<>new term: orthogonal projection onto the null space of <InlineMath math='J'/></>}
                          ko={<>새로 추가된 항. <InlineMath math='J'/>의 null space로 가는 orthogonal projection</>}/>
                    <Term math='\dot\theta_0'
                          en={<>new term: arbitrary joint velocity, of which only the null-space part is used</>}
                          ko={<>새로 추가된 항. 임의의 관절 속도. null space 성분만 쓰인다</>}/>
                </Terms>
                <T
                    en={<p>
                        Among them <InlineMath math='\dot\theta = J^{\dagger}\mathcal{V}_d'/> is the only one of minimum
                        norm.
                    </p>}
                    ko={<p>
                        이 가운데 <InlineMath math='\dot\theta = J^{\dagger}\mathcal{V}_d'/>만이 노름이 최소다.
                    </p>}
                />
            </Theorem>
            <Proof>
                <T
                    en={<p>
                        <InlineMath math='JJ^{\dagger} = JJ^{\mathsf T}(JJ^{\mathsf T})^{-1} = I'/>, so{" "}
                        <InlineMath math='J^{\dagger}\mathcal{V}_d'/> is a solution, and{" "}
                        <InlineMath math='J(I - J^{\dagger}J) = J - J = 0'/>, so adding the second term leaves it one.
                        Conversely, if <InlineMath math='\dot\theta'/> is a solution, choose{" "}
                        <InlineMath math='\dot\theta_0 = \dot\theta'/>. Then the right-hand side is{" "}
                        <InlineMath math='J^{\dagger}\mathcal{V}_d + \dot\theta - J^{\dagger}J\dot\theta = \dot\theta'/>.
                    </p>}
                    ko={<p>
                        <InlineMath math='JJ^{\dagger} = JJ^{\mathsf T}(JJ^{\mathsf T})^{-1} = I'/>이므로{" "}
                        <InlineMath math='J^{\dagger}\mathcal{V}_d'/>는 해다.{" "}
                        <InlineMath math='J(I - J^{\dagger}J) = J - J = 0'/>이므로 둘째 항을 더해도 해다. 거꾸로{" "}
                        <InlineMath math='\dot\theta'/>가 해이면 <InlineMath math='\dot\theta_0 = \dot\theta'/>로 둔다.
                        그러면 우변은{" "}
                        <InlineMath math='J^{\dagger}\mathcal{V}_d + \dot\theta - J^{\dagger}J\dot\theta = \dot\theta'/>가
                        된다.
                    </p>}
                />
                <T
                    en={<p>
                        The matrix <InlineMath math='N = I - J^{\dagger}J'/> satisfies <InlineMath math='N^2 = N'/> and{" "}
                        <InlineMath math='N^{\mathsf T} = N'/>, because{" "}
                        <InlineMath math='J^{\dagger}J = J^{\mathsf T}(JJ^{\mathsf T})^{-1}J'/> is symmetric. The two terms
                        are orthogonal, since{" "}
                        <InlineMath math='(J^{\dagger}\mathcal{V}_d)^{\mathsf T}N\dot\theta_0 = \mathcal{V}_d^{\mathsf T}(JJ^{\mathsf T})^{-1}JN\dot\theta_0 = 0'/>.
                        Therefore{" "}
                        <InlineMath math='\|\dot\theta\|^2 = \|J^{\dagger}\mathcal{V}_d\|^2 + \|N\dot\theta_0\|^2'/>, which
                        is smallest exactly when the second term is zero.
                    </p>}
                    ko={<p>
                        <InlineMath math='J^{\dagger}J = J^{\mathsf T}(JJ^{\mathsf T})^{-1}J'/>는 대칭이므로 행렬{" "}
                        <InlineMath math='N = I - J^{\dagger}J'/>는 <InlineMath math='N^2 = N'/>,{" "}
                        <InlineMath math='N^{\mathsf T} = N'/>을 만족한다.{" "}
                        <InlineMath math='(J^{\dagger}\mathcal{V}_d)^{\mathsf T}N\dot\theta_0 = \mathcal{V}_d^{\mathsf T}(JJ^{\mathsf T})^{-1}JN\dot\theta_0 = 0'/>이므로
                        두 항은 직교한다. 따라서{" "}
                        <InlineMath math='\|\dot\theta\|^2 = \|J^{\dagger}\mathcal{V}_d\|^2 + \|N\dot\theta_0\|^2'/>이고,
                        둘째 항이 0일 때만 가장 작다.
                    </p>}
                />
            </Proof>
            <Example title={<T en={<>minimum-norm rates of the 3R arm</>} ko={<>3R 팔의 최소 노름 관절 속도</>}/>}>
                <T
                    en={<p>
                        Use the configuration of the null-space example in Chapter 5 and ask for a tip velocity{" "}
                        <InlineMath math='v = (1, 0)'/>:
                    </p>}
                    ko={<p>
                        5장의 null space 예제와 같은 configuration에서 tip 속도 <InlineMath math='v = (1, 0)'/>을 내려고
                        한다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='\begin{gathered} J = \begin{bmatrix} -3.25 & -2 & 0 \\ 3.665 & 1.5 & 1.5 \end{bmatrix}, \qquad JJ^{\mathsf T} = \begin{bmatrix} 14.563 & -14.911 \\ -14.911 & 17.933 \end{bmatrix} \\[8pt] \dot\theta = J^{\mathsf T}(JJ^{\mathsf T})^{-1}v = \begin{bmatrix} -0.094 \\ -0.348 \\ 0.577 \end{bmatrix} \end{gathered}'/>
                </div>
                <Terms>
                    <Term math='J'
                          en={<>Jacobian of the tip position, rows <InlineMath math='v_x'/> and <InlineMath math='v_y'/></>}
                          ko={<>tip 위치의 Jacobian. 행은 <InlineMath math='v_x'/>, <InlineMath math='v_y'/></>}/>
                    <Term math='v'
                          en={<>desired tip velocity</>}
                          ko={<>원하는 tip 속도</>}/>
                </Terms>
                <T
                    en={<p>
                        The norm is 0.680. Another solution keeps joint 2 fixed:{" "}
                        <InlineMath math='\dot\theta = (-0.308, 0, 0.752)'/>, with norm 0.812. The difference of the two is{" "}
                        <InlineMath math='-0.214\,(1, -1.625, -0.818)'/>, a multiple of the null vector found in Chapter 5.
                    </p>}
                    ko={<p>
                        노름은 0.680이다. 관절 2를 고정한 <InlineMath math='\dot\theta = (-0.308, 0, 0.752)'/>도 해이지만
                        노름이 0.812로 더 크다. 두 해의 차이는 <InlineMath math='-0.214\,(1, -1.625, -0.818)'/>로, 5장에서
                        구한 null vector의 상수배다.
                    </p>}
                />
            </Example>
            <T
                en={<p>
                    For a redundant robot (<InlineMath math='n > 6'/>) this returns the minimum-norm joint velocity,
                    leaving an <InlineMath math='(n-6)'/>-dimensional family of internal motions free. This
                    treats all joint velocities as equally costly. In practice a base joint moves the whole
                    arm while a wrist joint moves only a small mass, so the kinetic energy can be used as the cost instead:{" "}
                    <InlineMath math='\tfrac{1}{2}\dot\theta^{\mathsf T}M(\theta)\dot\theta'/> with{" "}
                    <InlineMath math='M(\theta)'/> the mass matrix of Chapter 8. Minimizing it subject to{" "}
                    <InlineMath math='J\dot\theta = \mathcal{V}_d'/> gives the <em>weighted</em> pseudoinverse:
                </p>}
                ko={<p>
                    Redundant 로봇(<InlineMath math='n > 6'/>)에서 이 식은 크기가 가장 작은 관절 속도를 준다.{" "}
                    <InlineMath math='(n-6)'/>차원의 내부 운동은 여전히 자유롭다. 이 방법은 모든 관절 속도의
                    비용을 똑같이 본다. 하지만 base 관절은 팔 전체를 움직이고 손목 관절은 작은 질량만
                    움직인다. 그래서 8장의 mass matrix <InlineMath math='M(\theta)'/>로 정의한
                    운동 에너지 <InlineMath math='\tfrac{1}{2}\dot\theta^{\mathsf T}M(\theta)\dot\theta'/>를 비용으로 쓰기도 한다.{" "}
                    <InlineMath math='J\dot\theta = \mathcal{V}_d'/>를 만족하며 이를 최소화하면{" "}
                    <em>weighted</em> pseudoinverse가 나온다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\dot\theta = M^{-1}J^{\mathsf T}\big(JM^{-1}J^{\mathsf T}\big)^{-1}\mathcal{V}_d'/>
            </div>
            <Terms>
                <Term math='M'
                      en={<>new term: symmetric positive definite weight, here the mass matrix <InlineMath math='M(\theta)'/> (not the home configuration)</>}
                      ko={<>새로 추가된 항. symmetric positive definite weight matrix. 여기서는 mass matrix <InlineMath math='M(\theta)'/>이며 home configuration과는 다른 기호다</>}/>
                <Term math='J, \mathcal{V}_d'
                      en={<>Jacobian and desired twist</>}
                      ko={<>Jacobian과 원하는 twist</>}/>
            </Terms>
            <Proof>
                <T
                    en={<p>
                        With a multiplier <InlineMath math='\lambda'/> the Lagrangian is{" "}
                        <InlineMath math='\frac12\dot\theta^{\mathsf T}M\dot\theta - \lambda^{\mathsf T}(J\dot\theta - \mathcal{V}_d)'/>.
                        Setting its derivative to zero gives <InlineMath math='M\dot\theta = J^{\mathsf T}\lambda'/>, so{" "}
                        <InlineMath math='\dot\theta = M^{-1}J^{\mathsf T}\lambda'/>. The constraint then reads{" "}
                        <InlineMath math='JM^{-1}J^{\mathsf T}\lambda = \mathcal{V}_d'/>, which is solved for{" "}
                        <InlineMath math='\lambda'/> and inserted. The stationary point is the minimum because the cost is
                        strictly convex. For <InlineMath math='M = I'/> the formula reduces to the pseudoinverse.
                    </p>}
                    ko={<p>
                        Lagrange multiplier <InlineMath math='\lambda'/>를 쓰면 Lagrangian은{" "}
                        <InlineMath math='\frac12\dot\theta^{\mathsf T}M\dot\theta - \lambda^{\mathsf T}(J\dot\theta - \mathcal{V}_d)'/>다.
                        미분을 0으로 놓으면 <InlineMath math='M\dot\theta = J^{\mathsf T}\lambda'/>, 즉{" "}
                        <InlineMath math='\dot\theta = M^{-1}J^{\mathsf T}\lambda'/>다. 제약에 대입하면{" "}
                        <InlineMath math='JM^{-1}J^{\mathsf T}\lambda = \mathcal{V}_d'/>이고, <InlineMath math='\lambda'/>에
                        대해 풀어 다시 넣는다. 비용이 strictly convex이므로 이 점이 최소점이다.{" "}
                        <InlineMath math='M = I'/>이면 pseudoinverse가 된다.
                    </p>}
                />
            </Proof>
            <T
                en={<p>
                    In the last example with <InlineMath math='M = \operatorname{diag}(4, 2, 1)'/>, the rates become{" "}
                    <InlineMath math='(-0.122, -0.301, 0.600)'/>. The distal joint, which has the smallest inertia, does
                    more of the work, and the kinetic energy falls from 0.305 to 0.301.
                </p>}
                ko={<p>
                    앞의 예제에서 <InlineMath math='M = \operatorname{diag}(4, 2, 1)'/>로 두면 관절 속도는{" "}
                    <InlineMath math='(-0.122, -0.301, 0.600)'/>이 된다. 관성이 가장 작은 끝 쪽 관절이 더 많이 움직이고,
                    운동 에너지는 0.305에서 0.301로 줄어든다.
                </p>}
            />
            <T
                en={<p>
                    A secondary objective can be added, such as descending a potential{" "}
                    <InlineMath math='h(\theta)'/> (gravity, or an artificial obstacle-avoidance field) inside
                    the null space of <InlineMath math='J'/>. One caution for redundant arms: even if the
                    end-effector trajectory is a closed loop (<InlineMath math='T_{sd}(0) = T_{sd}(t_f)'/>),
                    these velocity-level schemes generally bring the <em>joints</em> back somewhere else
                    (<InlineMath math='\theta(0) \ne \theta(t_f)'/>). When a cyclic task is repeated, the joints therefore drift
                    unless extra conditions make the joint path close as well.
                </p>}
                ko={<p>
                    보조 목표를 추가할 수도 있다. 예컨대 <InlineMath math='J'/>의 null space 안에서 potential{" "}
                    <InlineMath math='h(\theta)'/>(중력, 또는 장애물 회피용 virtual potential)를 줄이는
                    식이다. redundant 팔에서는 주의할 점이 있다. end-effector trajectory가 닫혀
                    있어도(<InlineMath math='T_{sd}(0) = T_{sd}(t_f)'/>), 이처럼 속도를 기준으로 푸는 방법을 쓰면 일반적으로{" "}
                    <em>관절</em>은 처음 위치로 돌아오지 않는다(<InlineMath math='\theta(0) \ne \theta(t_f)'/>).
                    주기 작업을 반복하면 관절 값이 계속 drift한다. 관절 경로까지 닫히게 하려면 조건을 더 걸어야
                    한다.
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\dot\theta = J^{\dagger}\mathcal{V}_d - k\,(I - J^{\dagger}J)\nabla h(\theta) \quad\Longrightarrow\quad \nabla h^{\mathsf T}\big(\dot\theta - J^{\dagger}\mathcal{V}_d\big) = -k\,\|(I - J^{\dagger}J)\nabla h\|^2 \le 0'/>
            </div>
            <Terms>
                <Term math='h(\theta)'
                      en={<>new term: potential to be decreased, for example the distance of the joints from mid-range</>}
                      ko={<>새로 추가된 항. 줄이려는 potential. 예를 들어 관절이 가동 범위의 중앙에서 떨어진 정도</>}/>
                <Term math='k'
                      en={<>new term: gain, <InlineMath math='k > 0'/></>}
                      ko={<>새로 추가된 항. gain. <InlineMath math='k > 0'/></>}/>
                <Term math='\nabla h'
                      en={<>gradient of <InlineMath math='h'/> with respect to the joint values</>}
                      ko={<>관절 값에 대한 <InlineMath math='h'/>의 gradient</>}/>
            </Terms>
            <T
                en={<p>
                    The second statement uses <InlineMath math='N = N^{\mathsf T}N'/> for the projection{" "}
                    <InlineMath math='N = I - J^{\dagger}J'/>. The internal motion lowers <InlineMath math='h'/> at the
                    fastest rate that the task permits, and it does not disturb the end-effector.
                </p>}
                ko={<p>
                    둘째 식은 projection <InlineMath math='N = I - J^{\dagger}J'/>가{" "}
                    <InlineMath math='N = N^{\mathsf T}N'/>을 만족한다는 것을 쓴 것이다. 이 internal motion은
                    end-effector를 움직이지 않으면서, task가 허용하는 범위에서 <InlineMath math='h'/>를 줄인다.
                </p>}
            />
        </>
    )
}

export default Chapter6
