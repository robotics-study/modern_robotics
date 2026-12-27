import {BlockMath, InlineMath} from "../../components/math/Tex";
import AnalyticIK2R from "../../components/pages/chapter6/AnalyticIK2R";
import BasinOfAttraction from "../../components/pages/chapter6/BasinOfAttraction";
import NewtonRaphsonIK from "../../components/pages/chapter6/NewtonRaphsonIK";
import {Puma3D, Stanford3D} from "../../components/pages/chapter6/PumaStanford3D";
import RedundantIKFamily from "../../components/pages/chapter6/RedundantIKFamily";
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
            <RedundantIKFamily/>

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
            <T
                en={<p>
                    which yield the two solutions
                </p>}
                ko={<p>
                    이로부터 두 개의 해가 나온다
                </p>}
            />
            <BlockMath math={`\\text{righty:}\\ \\theta_1 = \\gamma - \\alpha,\\ \\theta_2 = \\pi - \\beta \\qquad\\qquad \\text{lefty:}\\ \\theta_1 = \\gamma + \\alpha,\\ \\theta_2 = \\beta - \\pi`}/>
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
                    Closed-form solutions also exist for six-dof arms of special design. For a <strong>PUMA-type</strong> 6R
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
                    <InlineMath math='\theta_1'/> has infinitely many solutions. This is a singularity. The{" "}
                    <strong>inverse-orientation</strong> subproblem comes next. Since{" "}
                    <InlineMath math='\theta_1, \theta_2, \theta_3'/> are known, move them to the other side:
                </p>}
                ko={<p>
                    팔이 놓인 수직 평면에서 평면 2R 해를 적용한 것이다. <InlineMath math='D'/>는
                    코사인 법칙에서 나오고, <InlineMath math='\theta_3'/>의 <InlineMath math='\pm'/>는
                    elbow-up과 elbow-down을 고른다. base를 <InlineMath math='\pi'/>만큼 돌린 두 번째{" "}
                    <InlineMath math='\theta_1'/>도 있으므로(어깨 offset <InlineMath math='d_1'/>이 있으면 둘 다{" "}
                    <InlineMath math='\operatorname{atan2}'/> 보정이 붙는다), PUMA 팔의 inverse position 해는 일반적으로{" "}
                    <strong>네 개</strong>다. <InlineMath math='p_x = p_y = 0'/>이면 wrist center가 base 축 위에
                    있어 <InlineMath math='\theta_1'/>의 해가 무한히 많다. 이것도 singularity다.{" "}
                    다음은 <strong>inverse orientation</strong> 부분 문제다.{" "}
                    <InlineMath math='\theta_1, \theta_2, \theta_3'/>를 이미 구했으므로 반대쪽으로 넘긴다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='e^{[\mathcal{S}_4]\theta_4}e^{[\mathcal{S}_5]\theta_5}e^{[\mathcal{S}_6]\theta_6}
= e^{-[\mathcal{S}_3]\theta_3}e^{-[\mathcal{S}_2]\theta_2}e^{-[\mathcal{S}_1]\theta_1}XM^{-1}'/>
            </div>
            <T
                en={<p>
                    The right side is known. Let <InlineMath math='R'/> be its rotation part. With wrist axes{" "}
                    <InlineMath math='\hat{\mathrm{z}}, \hat{\mathrm{y}}, \hat{\mathrm{x}}'/> the equation{" "}
                    <InlineMath math='\operatorname{Rot}(\hat{\mathrm{z}},\theta_4)\operatorname{Rot}(\hat{\mathrm{y}},\theta_5)\operatorname{Rot}(\hat{\mathrm{x}},\theta_6) = R'/>{" "}
                    is the ZYX Euler-angle problem. A <strong>Stanford-type</strong> arm replaces the
                    elbow with a prismatic joint. The position solution is simpler because the third
                    joint variable is a length:
                </p>}
                ko={<p>
                    우변은 이제 아는 값이다. 그 회전 부분을 <InlineMath math='R'/>이라 한다. 손목 축이{" "}
                    <InlineMath math='\hat{\mathrm{z}}, \hat{\mathrm{y}}, \hat{\mathrm{x}}'/>이면{" "}
                    <InlineMath math='\operatorname{Rot}(\hat{\mathrm{z}},\theta_4)\operatorname{Rot}(\hat{\mathrm{y}},\theta_5)\operatorname{Rot}(\hat{\mathrm{x}},\theta_6) = R'/>{" "}
                    은 ZYX Euler 각을 구하는 문제가 된다. <strong>Stanford형</strong> 팔은 팔꿈치를 prismatic 관절로
                    바꾼 것이다. 셋째 관절 변수가 길이이므로 위치 해가 더 단순하다:
                </p>}
            />
            <Stanford3D/>
            <div className="overflow-x-auto">
                <BlockMath math='\theta_1 = \operatorname{atan2}(p_y, p_x),
\qquad \theta_2 = \operatorname{atan2}(s, r),
\qquad \theta_3 = \sqrt{r^2 + s^2} - a_2'/>
            </div>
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
        </>
    )
}

export default Chapter6
