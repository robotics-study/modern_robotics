import {BlockMath, InlineMath} from "../../components/math/Tex";
import FiveBarSingularity from "../../components/pages/chapter7/FiveBarSingularity";
import FourBarLinkage from "../../components/pages/chapter7/FourBarLinkage";
import RPRParallel from "../../components/pages/chapter7/RPRParallel";
import StewartGough3D from "../../components/pages/chapter7/StewartGough3D";
import {T} from "../../libs/i18n";

const Chapter7 = () => {
    return (
        <>
            <T en={<h2>Closed Chains and Parallel Mechanisms</h2>} ko={<h2>Closed Chain과 Parallel Mechanism</h2>}/>
            <T
                en={<p>
                    Chapters 4–6 dealt with <strong>open chains</strong>: a single serial string of links
                    running from base to end-effector. A <strong>closed chain</strong> instead contains one or more{" "}
                    <strong>loops</strong>, so a link can be reached by more than one path. The most important closed
                    chains are <strong>parallel mechanisms</strong>: a <strong>fixed platform</strong> and a{" "}
                    <strong>moving platform</strong> joined by several <strong>legs</strong>, each usually a short open
                    chain. Two well-known examples are the Stewart–Gough platform and the Delta robot. The{" "}
                    <strong>Stewart–Gough platform</strong> is used in flight
                    simulators, and also as a six-axis force–torque sensor, since an external load can be computed from the
                    linear forces in its six legs. The <strong>Delta robot</strong> keeps all three motors on
                    the fixed base, so its moving parts are light and it can move very fast.
                </p>}
                ko={<p>
                    4–6장에서는 <strong>Open Chain</strong>을 다뤘다. base에서 end-effector까지 링크가
                    한 줄로 이어진 구조다. <strong>Closed Chain</strong>에는 하나 이상의 <strong>루프</strong>가
                    있어서, 한 링크까지 가는 경로가 둘 이상이다. 대표적인 Closed Chain은{" "}
                    <strong>Parallel Mechanism</strong>이다. <strong>fixed platform</strong>과 <strong>moving platform</strong>을
                    여러 개의 <strong>다리(leg)</strong>로 이은 것이며, 각 다리는 보통 짧은 Open Chain이다. 잘 알려진 예가 두 가지
                    있다. <strong>Stewart–Gough 플랫폼</strong>은 비행 시뮬레이터에 쓰인다. 여섯 다리에
                    걸리는 힘을 재면 외부 하중을 알 수 있어 6축 force–torque sensor로도 쓴다. <strong>Delta 로봇</strong>은
                    모터 세 개가 모두 fixed base에 있어 움직이는 부분이 가볍고 매우 빠르게 움직일 수 있다.
                </p>}
            />
            <T
                en={<p>
                    Two features make closed chains harder than open ones. First, <strong>only some joints are
                    actuated</strong>, and the rest are passive. Second, the joint variables are not independent:
                    they must satisfy <strong>loop-closure constraints</strong> that keep every leg attached to the same
                    rigid platform. The difficulty of the two kinematics problems is also reversed. For an open chain,
                    forward kinematics is a direct evaluation while inverse kinematics is the hard multi-solution
                    problem. For a parallel mechanism, <strong>inverse kinematics is usually easy</strong>{" "}
                    (the actuator values follow directly from the platform pose), <strong>while forward kinematics is
                    hard</strong>. A chosen set of actuator values may be geometrically infeasible, or may correspond to
                    several distinct platform poses at once.
                </p>}
                ko={<p>
                    Closed Chain이 Open Chain보다 어려운 이유는 두 가지다. 첫째, <strong>관절 중 일부만
                    구동</strong>되고 나머지는 passive다. 둘째, 관절 변수들이 서로 독립이 아니다. 모든 다리가 같은
                    강체 플랫폼에 붙어 있어야 하므로 <strong>loop-closure constraint</strong>를 만족해야 한다. 두 kinematics 문제의
                    난이도도 serial 팔과 반대다. Open Chain에서는 Forward Kinematics가 직접 계산이고 Inverse Kinematics가
                    해가 여러 개인 어려운 문제였다. Parallel Mechanism에서는 <strong>Inverse Kinematics가 대개 쉽고</strong>{" "}
                    (actuator 값이 플랫폼 자세에서 곧바로 나온다) <strong>Forward Kinematics가 어렵다</strong>. 선택한
                    actuator 값이 기하학적으로 실현 불가능할 수도 있고, 하나의 actuator 값에 플랫폼 자세가 여러 개 대응할 수도
                    있다.
                </p>}
            />
            <T
                en={<p>
                    Degrees of freedom are counted as in Chapter 2, with <strong>Grübler's formula</strong>. For a mechanism
                    of <InlineMath math='N'/> links (including ground) connected by <InlineMath math='J'/> joints in an{" "}
                    <InlineMath math='m'/>-dof space (<InlineMath math='m=3'/> planar, <InlineMath math='m=6'/> spatial),
                </p>}
                ko={<p>
                    DoF는 2장에서처럼 <strong>Grübler's formula</strong>로 센다.{" "}
                    <InlineMath math='m'/>-DoF 공간(<InlineMath math='m=3'/> 평면, <InlineMath math='m=6'/> 공간)에서{" "}
                    <InlineMath math='N'/>개의 링크(ground 포함)가 <InlineMath math='J'/>개의 관절로 연결된 메커니즘의
                    DoF는 다음과 같다
                </p>}
            />
            <BlockMath math={`\\mathrm{dof} = m(N - 1 - J) + \\sum_{i=1}^{J} f_i`}/>
            <T
                en={<p>
                    where <InlineMath math='f_i'/> is the number of freedoms at joint <InlineMath math='i'/>. The{" "}
                    <strong>four-bar linkage</strong> below is the simplest closed chain: four links (one is ground) and
                    four revolute joints form a single loop. Grübler's formula gives{" "}
                    <InlineMath math='3(4 - 1 - 4) + 4 = 1'/>, so its configuration space is{" "}
                    <strong>one-dimensional</strong>. For a given input crank angle, loop
                    closure leaves at most two possible postures. The output angle can be solved in closed form in four steps. Put the input
                    crank <InlineMath math='L_1'/> at the origin with angle <InlineMath math='\theta'/>, the ground
                    link <InlineMath math='L_4'/> along the x-axis, the output rocker <InlineMath math='L_3'/> at the
                    far ground pivot with angle <InlineMath math='\phi'/>, and the coupler <InlineMath math='L_2'/>{" "}
                    joining the two moving tips:
                </p>}
                ko={<p>
                    여기서 <InlineMath math='f_i'/>는 관절 <InlineMath math='i'/>의 DoF 수다. 아래의{" "}
                    <strong>Four-Bar Linkage</strong>는 가장 단순한 Closed Chain이다. 네 개의 링크(하나는 ground)와 네 개의
                    revolute 관절이 하나의 루프를 이룬다. Grübler's formula는{" "}
                    <InlineMath math='3(4 - 1 - 4) + 4 = 1'/>이므로 configuration space는{" "}
                    <strong>1차원</strong>이다. 입력 crank의 각을 정하면 loop-closure 조건 때문에 가능한 자세는 많아야 두 개다.
                    출력각은 네 단계를 거쳐 closed form으로 구할 수 있다. 입력 crank <InlineMath math='L_1'/>을 원점에 각{" "}
                    <InlineMath math='\theta'/>로, ground link <InlineMath math='L_4'/>를 x축을 따라, 출력 rocker{" "}
                    <InlineMath math='L_3'/>을 반대쪽 ground 피벗에 각 <InlineMath math='\phi'/>로 두고, coupler{" "}
                    <InlineMath math='L_2'/>가 움직이는 두 끝점을 잇는다고 한다:
                </p>}
            />
            <ol className="list-decimal pl-6 space-y-1">
                <li>
                    <T
                        en={<span>Loop closure requires the coupler to connect the two moving tips, whose positions are{" "}
                            <InlineMath math='A = (L_1\cos\theta,\, L_1\sin\theta)'/> and{" "}
                            <InlineMath math='B = (L_4 + L_3\cos\phi,\, L_3\sin\phi)'/>:</span>}
                        ko={<span>루프가 닫히려면 coupler가 움직이는 두 끝점{" "}
                            <InlineMath math='A = (L_1\cos\theta,\, L_1\sin\theta)'/>,{" "}
                            <InlineMath math='B = (L_4 + L_3\cos\phi,\, L_3\sin\phi)'/>을 이어야 한다:</span>}
                    />
                    <BlockMath math={`\\lVert B - A \\rVert^2 = L_2^2`}/>
                </li>
                <li>
                    <T
                        en={<span>Expand the squares. The cross terms{" "}
                            <InlineMath math='\cos\phi\cos\theta + \sin\phi\sin\theta'/> collect, and the terms separate
                            into those multiplying <InlineMath math='\cos\phi'/>, those multiplying{" "}
                            <InlineMath math='\sin\phi'/>, and those without <InlineMath math='\phi'/>:</span>}
                        ko={<span>제곱을 전개한다. 교차항{" "}
                            <InlineMath math='\cos\phi\cos\theta + \sin\phi\sin\theta'/>을 모으면 전체가{" "}
                            <InlineMath math='\cos\phi'/>가 붙은 항, <InlineMath math='\sin\phi'/>가 붙은 항,{" "}
                            <InlineMath math='\phi'/>가 없는 항으로 정리된다:</span>}
                    />
                    <div className="overflow-x-auto">
                        <BlockMath math={`\\begin{gathered} \\underbrace{(2L_3L_4 - 2L_1L_3\\cos\\theta)}_{\\alpha}\\cos\\phi
+ \\underbrace{(-2L_1L_3\\sin\\theta)}_{\\beta}\\sin\\phi
\\\\[6pt] {}= \\underbrace{L_2^2 - L_4^2 - L_3^2 - L_1^2 + 2L_1L_4\\cos\\theta}_{\\gamma} \\end{gathered}`}/>
                    </div>
                    <T
                        en={<span>The coefficients <InlineMath math='\alpha, \beta, \gamma'/> depend only on{" "}
                            <InlineMath math='\theta'/> and the link lengths, so this is one equation{" "}
                            <InlineMath math='\alpha\cos\phi + \beta\sin\phi = \gamma'/> in the single unknown{" "}
                            <InlineMath math='\phi'/>.</span>}
                        ko={<span>계수 <InlineMath math='\alpha, \beta, \gamma'/>는{" "}
                        <InlineMath math='\theta'/>와 링크 길이로만 정해진다. 따라서 이 식은 미지수{" "}
                            <InlineMath math='\phi'/> 하나에 대한 방정식{" "}
                            <InlineMath math='\alpha\cos\phi + \beta\sin\phi = \gamma'/>다.</span>}
                    />
                </li>
                <li>
                    <T
                        en={<span>A weighted sum of cosine and sine is a single shifted cosine. Writing{" "}
                            <InlineMath math='\alpha = r\cos\delta'/>, <InlineMath math='\beta = r\sin\delta'/> with{" "}
                            <InlineMath math='r = \sqrt{\alpha^2+\beta^2}'/> and{" "}
                            <InlineMath math='\delta = \operatorname{atan2}(\beta, \alpha)'/>, the cosine difference
                            identity gives:</span>}
                        ko={<span>코사인과 사인의 가중합은 phase가 이동한 코사인 하나로 쓸 수 있다.{" "}
                            <InlineMath math='r = \sqrt{\alpha^2+\beta^2}'/>,{" "}
                            <InlineMath math='\delta = \operatorname{atan2}(\beta, \alpha)'/>로{" "}
                            <InlineMath math='\alpha = r\cos\delta'/>, <InlineMath math='\beta = r\sin\delta'/>라 쓰면
                            코사인의 덧셈 정리에서:</span>}
                    />
                    <BlockMath math={`\\alpha\\cos\\phi + \\beta\\sin\\phi = r\\cos(\\phi - \\delta) = \\gamma
\\;\\;\\Longrightarrow\\;\\; \\cos(\\phi - \\delta) = \\frac{\\gamma}{\\sqrt{\\alpha^2+\\beta^2}}`}/>
                </li>
                <li>
                    <T
                        en={<span>Invert the cosine. It is an even function, so there are two solutions:</span>}
                        ko={<span>arccosine을 취한다. 코사인은 짝함수이므로 해가 두 개다:</span>}
                    />
                    <BlockMath math={`\\phi = \\operatorname{atan2}(\\beta, \\alpha) \\pm \\cos^{-1}\\!\\Big(\\frac{\\gamma}{\\sqrt{\\alpha^2+\\beta^2}}\\Big)`}/>
                </li>
            </ol>
            <T
                en={<p>
                    The <InlineMath math='\pm'/> selects one of the{" "}
                    <strong>two assembly branches</strong>. No solution exists when{" "}
                    <InlineMath math='\gamma^2 > \alpha^2 + \beta^2'/> (the loop cannot close at that crank angle). Sweep
                    the driving angle below and press the branch button. In the C-space panel, the mechanism follows
                    the curve of the selected branch.
                </p>}
                ko={<p>
                    <InlineMath math='\pm'/>는 <strong>두 assembly branch</strong>{" "}
                    중 하나를 고른다. <InlineMath math='\gamma^2 > \alpha^2 + \beta^2'/>이면 그 crank 각에서는
                    루프가 닫히지 않으므로 해가 없다. 아래에서 구동각을 바꾸고 branch 버튼으로 해를 선택할 수 있다. C-space 패널에서 메커니즘은
                    선택한 branch의 곡선을 따라간다.
                </p>}
            />
            <FourBarLinkage/>

            <T en={<h2>Forward and Inverse Kinematics</h2>} ko={<h2>Forward Kinematics와 Inverse Kinematics</h2>}/>
            <T
                en={<p>
                    Take the planar <strong>3&times;RPR</strong> mechanism as an example. A moving platform is held by
                    three legs, each with a passive <strong>R</strong>evolute base joint, an actuated{" "}
                    <strong>P</strong>rismatic leg, and a passive <strong>R</strong>evolute platform joint. It has three
                    degrees of freedom, as many as the variables of the planar pose <InlineMath math='(p_x, p_y, \phi)'/> of the platform.
                    The notation is as follows:
                </p>}
                ko={<p>
                    평면 <strong>3&times;RPR</strong> 메커니즘을 예로 든다. moving platform을 세 다리가 받치고, 각
                    다리는 passive <strong>R</strong>evolute base 관절, actuated <strong>P</strong>rismatic 다리, passive{" "}
                    <strong>R</strong>evolute 플랫폼 관절로 이뤄진다. DoF는 3이고, 플랫폼의 평면 자세{" "}
                    <InlineMath math='(p_x, p_y, \phi)'/>의 변수 개수와 같다. 기호는 다음과 같다:
                </p>}
            />
            <T
                en={<ul className="list-disc pl-6 space-y-1">
                    <li><InlineMath math='p'/>: vector from the fixed frame <InlineMath math='\{s\}'/> origin to the
                        platform frame <InlineMath math='\{b\}'/> origin, <InlineMath math='\phi'/>: angle from{" "}
                        <InlineMath math='\hat x_s'/> to <InlineMath math='\hat x_b'/></li>
                    <li><InlineMath math='a_i'/>: position of base joint <InlineMath math='i'/> (constant, in{" "}
                        <InlineMath math='\{s\}'/> coordinates)</li>
                    <li><InlineMath math='b_i'/>: platform attachment point <InlineMath math='i'/> (constant, in{" "}
                        <InlineMath math='\{b\}'/> coordinates)</li>
                    <li><InlineMath math='d_i'/>: vector along leg <InlineMath math='i'/>, from base joint to platform
                        joint; its length is the leg extension <InlineMath math='s_i'/></li>
                </ul>}
                ko={<ul className="list-disc pl-6 space-y-1">
                    <li><InlineMath math='p'/>: fixed frame <InlineMath math='\{s\}'/> 원점에서 플랫폼 frame{" "}
                        <InlineMath math='\{b\}'/> 원점까지의 벡터, <InlineMath math='\phi'/>:{" "}
                        <InlineMath math='\hat x_s'/>에서 <InlineMath math='\hat x_b'/>까지 잰 각</li>
                    <li><InlineMath math='a_i'/>: base 관절 <InlineMath math='i'/>의 위치 (상수,{" "}
                        <InlineMath math='\{s\}'/> 좌표)</li>
                    <li><InlineMath math='b_i'/>: 플랫폼 부착점 <InlineMath math='i'/> (상수,{" "}
                        <InlineMath math='\{b\}'/> 좌표)</li>
                    <li><InlineMath math='d_i'/>: 다리 <InlineMath math='i'/>를 따라 base 관절에서 플랫폼 관절로 가는
                        벡터. 그 길이가 다리 길이 <InlineMath math='s_i'/>다</li>
                </ul>}
            />
            <T
                en={<p>
                    Going from base to platform along leg <InlineMath math='i'/> must end at the same point as going
                    through the platform pose. Rotating <InlineMath math='b_i'/> into{" "}
                    <InlineMath math='\{s\}'/> coordinates with <InlineMath math='R(\phi)'/> gives
                </p>}
                ko={<p>
                    다리 <InlineMath math='i'/>를 따라 base에서 플랫폼으로 가든 플랫폼 자세를 거쳐 가든 같은 점에
                    도착해야 한다. <InlineMath math='R(\phi)'/>로 <InlineMath math='b_i'/>를{" "}
                    <InlineMath math='\{s\}'/> 좌표로 바꾸면 다음 식을 얻는다:
                </p>}
            />
            <BlockMath math={`d_i = p + R(\\phi)\\,b_i - a_i, \\qquad s_i^2 = d_i^{\\mathsf T} d_i`}/>
            <T
                en={<p>
                    Written out in components,
                </p>}
                ko={<p>
                    성분으로 풀어 쓰면 다음과 같다
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`s_i^2 = \\big(p_x + b_{ix}\\cos\\phi - b_{iy}\\sin\\phi - a_{ix}\\big)^2 + \\big(p_y + b_{ix}\\sin\\phi + b_{iy}\\cos\\phi - a_{iy}\\big)^2`}/>
            </div>
            <T
                en={<p>
                    <strong>Inverse kinematics is therefore a direct evaluation</strong>. Substitute the pose to get
                    the three leg lengths, with no iteration and no multiple solutions. Drag the pose sliders below and{" "}
                    <InlineMath math='s_1, s_2, s_3'/> update immediately.
                </p>}
                ko={<p>
                    <strong>따라서 Inverse Kinematics는 직접 계산할 수 있다</strong>. 자세를 대입하면 세 다리 길이가
                    나오며, 반복 계산도 해가 여러 개인 경우도 없다. 아래의 자세 슬라이더를 끌면{" "}
                    <InlineMath math='s_1, s_2, s_3'/>가 바로 갱신된다.
                </p>}
            />
            <RPRParallel/>
            <T
                en={<p>
                    The <strong>forward</strong> problem is harder. Given the three lengths{" "}
                    <InlineMath math='s_1, s_2, s_3'/>, finding the pose <InlineMath math='(p_x, p_y, \phi)'/> means
                    solving the three constraint equations simultaneously. The standard approach uses the{" "}
                    <strong>tangent half-angle substitution</strong>, which turns every trigonometric term into a
                    rational function of <InlineMath math='t'/>:
                </p>}
                ko={<p>
                    <strong>Forward</strong> 문제는 더 어렵다. 세 길이{" "}
                    <InlineMath math='s_1, s_2, s_3'/>가 주어졌을 때 자세{" "}
                    <InlineMath math='(p_x, p_y, \phi)'/>를 구하려면 세 제약 방정식을 동시에 풀어야 한다. 보통은{" "}
                    <strong>tangent half-angle 치환</strong>을 써서 모든 삼각함수 항을 <InlineMath math='t'/>의 유리식으로 바꾼다:
                </p>}
            />
            <BlockMath math={`t = \\tan\\frac{\\phi}{2}, \\qquad \\sin\\phi = \\frac{2t}{1+t^2}, \\qquad \\cos\\phi = \\frac{1-t^2}{1+t^2}`}/>
            <T
                en={<p>
                    This leads to a <strong>sixth-order polynomial</strong> as follows:
                </p>}
                ko={<p>
                    다음 과정을 거치면 <strong>6차 다항식</strong>이 나온다:
                </p>}
            />
            <ol className="list-decimal pl-6 space-y-1">
                <li>
                    <T
                        en={<span>Expanding each constraint, the quadratic part is always the same{" "}
                            <InlineMath math='p_x^2 + p_y^2'/>; only the linear coefficients and the constant depend on{" "}
                            <InlineMath math='\phi'/> (and on the constants <InlineMath math='a_i, b_i, s_i'/>):</span>}
                        ko={<span>각 제약식을 전개하면 2차 부분은 항상 같은{" "}
                            <InlineMath math='p_x^2 + p_y^2'/>이고, 1차 계수와 상수만{" "}
                            <InlineMath math='\phi'/> (그리고 상수 <InlineMath math='a_i, b_i, s_i'/>)에 의존한다:</span>}
                    />
                    <BlockMath math={`p_x^2 + p_y^2 + c_{i1}(\\phi)\\,p_x + c_{i2}(\\phi)\\,p_y + c_{i3}(\\phi) = 0, \\qquad i = 1,2,3`}/>
                </li>
                <li>
                    <T
                        en={<span>Subtract equation 1 from equations 2 and 3. The common{" "}
                            <InlineMath math='p_x^2 + p_y^2'/> cancels, leaving two equations that are{" "}
                            <strong>linear</strong> in <InlineMath math='p_x, p_y'/>, with coefficients built from{" "}
                            <InlineMath math='\cos\phi'/> and <InlineMath math='\sin\phi'/>.</span>}
                        ko={<span>식 1을 식 2, 식 3에서 뺀다. 공통의{" "}
                            <InlineMath math='p_x^2 + p_y^2'/>이 소거되고, <InlineMath math='p_x, p_y'/>에 대해{" "}
                            <strong>선형</strong>인 두 식이 남는다. 계수는 <InlineMath math='\cos\phi'/>와{" "}
                            <InlineMath math='\sin\phi'/>로 이루어진다.</span>}
                    />
                </li>
                <li>
                    <T
                        en={<span>Solve that 2&times;2 linear system: <InlineMath math='p_x'/> and{" "}
                            <InlineMath math='p_y'/> become rational functions of <InlineMath math='\cos\phi'/> and{" "}
                            <InlineMath math='\sin\phi'/>. The
                            half-angle substitution turns them into rational functions of{" "}
                            <InlineMath math='t'/>.</span>}
                        ko={<span>그 2&times;2 선형계를 푼다. <InlineMath math='p_x'/>와{" "}
                            <InlineMath math='p_y'/>는 <InlineMath math='\cos\phi'/>와 <InlineMath math='\sin\phi'/>의 유리식이 되고, half-angle 치환을 하면{" "}
                            <InlineMath math='t'/>의 유리식이 된다.</span>}
                    />
                </li>
                <li>
                    <T
                        en={<span>Substitute back into equation 1 and clear denominators. What remains is a single
                            polynomial in <InlineMath math='t'/>, and counting degrees shows it is of{" "}
                            <strong>degree six</strong>. Each real root is one platform pose, so a given set of leg
                            lengths can correspond to <strong>up to six distinct poses</strong>.</span>}
                        ko={<span>식 1에 다시 대입하고 분모를 곱해 없앤다. <InlineMath math='t'/>의 다항식
                        하나가 남고, 그 차수는 <strong>6차</strong>다. 실근 하나가 플랫폼 자세 하나에 대응하므로,
                        같은 다리 길이에서 <strong>최대 여섯 개의 서로 다른 자세</strong>가 나올 수
                        있다.</span>}
                    />
                </li>
            </ol>
            <T
                en={<p>
                    A symmetric mechanism also shows a singular configuration. When all legs are equal and as short as
                    possible, extending them makes the platform rotate, but it may turn clockwise or counterclockwise, and
                    which one cannot be predicted. Closed-chain singularities are covered below.
                </p>}
                ko={<p>
                    대칭인 메커니즘에서는 singular configuration도 볼 수 있다. 세 다리의 길이가 모두 같고 가장 짧은 상태에서
                    다리를 늘리면 플랫폼이 회전한다. 이때 시계 방향으로 돌지 반시계 방향으로 돌지
                    예측할 수 없다. closed-chain singularity는 아래에서 다룬다.
                </p>}
            />
            <T
                en={<p>
                    The spatial version is the <strong>6&times;SPS Stewart–Gough platform</strong>: six actuated legs,
                    each a <strong>S</strong>pherical&ndash;<strong>P</strong>rismatic&ndash;<strong>S</strong>pherical
                    chain between the fixed and moving platforms. The same vector relation gives{" "}
                    <InlineMath math='d_i = p + R b_i - a_i'/>, where <InlineMath math='R \in SO(3)'/> is now a 3D
                    rotation. The inverse kinematics is again a direct evaluation:
                </p>}
                ko={<p>
                    공간에서 이에 해당하는 것이 <strong>6&times;SPS Stewart–Gough 플랫폼</strong>이다. fixed platform과 moving platform 사이를{" "}
                    <strong>S</strong>pherical&ndash;<strong>P</strong>rismatic&ndash;<strong>S</strong>pherical 체인인
                    actuated 다리 여섯 개가 잇는다. 같은 벡터 관계에서 <InlineMath math='d_i = p + R b_i - a_i'/>가 나오고,
                    여기서 <InlineMath math='R \in SO(3)'/>은 3차원 회전이다. Inverse Kinematics는 이번에도
                    바로 계산된다:
                </p>}
            />
            <BlockMath math={`s_i = \\lVert p + R\\,b_i - a_i \\rVert, \\qquad i = 1,\\dots,6`}/>
            <StewartGough3D/>
            <T
                en={<p>
                    Forward kinematics is much harder. Given the six lengths we must solve for{" "}
                    <InlineMath math='p \in \mathbb{R}^3'/> and <InlineMath math='R \in SO(3)'/>: the six leg equations
                    plus the six independent constraints in <InlineMath math='R^{\mathsf T}R = I'/> (a symmetric
                    3&times;3 matrix equation, hence six independent entries) give{" "}
                    <strong>12 equations in 12 unknowns</strong> (three for <InlineMath math='p'/>, nine for{" "}
                    <InlineMath math='R'/>). No closed form is known in general, and the general 6&ndash;6 platform
                    admits <strong>up to 40 forward-kinematics solutions</strong>.
                </p>}
                ko={<p>
                    Forward Kinematics는 훨씬 어렵다. 여섯 길이가 주어지면{" "}
                    <InlineMath math='p \in \mathbb{R}^3'/>와 <InlineMath math='R \in SO(3)'/>을 풀어야 한다. 다리 방정식
                    여섯 개에 <InlineMath math='R^{\mathsf T}R = I'/>에 들어 있는 독립 제약 여섯 개(대칭 3&times;3 행렬
                    방정식이라 독립 성분이 6개다)를 더하면{" "}
                    <strong>미지수 12개에 방정식 12개</strong>다 (<InlineMath math='p'/>가 3개,{" "}
                    <InlineMath math='R'/>이 9개). 일반적인 closed-form 해는 알려져 있지 않고, 일반 6&ndash;6 플랫폼은{" "}
                    <strong>최대 40개의 Forward Kinematics 해</strong>를 가질 수 있다.
                </p>}
            />
            <T
                en={<p>
                    Now consider a <strong>general parallel mechanism</strong>, with no special geometry to use.
                    Suppose the two platforms are joined by three open-chain legs whose forward kinematics are{" "}
                    <InlineMath math='T_1(\theta)'/>, <InlineMath math='T_2(\phi)'/>,{" "}
                    <InlineMath math='T_3(\psi)'/> with <InlineMath math='\theta \in \mathbb{R}^m'/>,{" "}
                    <InlineMath math='\phi \in \mathbb{R}^n'/>, <InlineMath math='\psi \in \mathbb{R}^p'/>. Every leg
                    must give the same platform frame <InlineMath math='T_{sb}'/>, so eliminating{" "}
                    <InlineMath math='T_{sb}'/> gives
                </p>}
                ko={<p>
                    이용할 만한 특수한 구조가 없는 <strong>일반 Parallel Mechanism</strong>에서는 두 플랫폼을 세 개의 Open
                    Chain 다리가 잇고, 각 다리의 Forward Kinematics가 <InlineMath math='T_1(\theta)'/>,{" "}
                    <InlineMath math='T_2(\phi)'/>, <InlineMath math='T_3(\psi)'/>{" "}
                    (<InlineMath math='\theta \in \mathbb{R}^m'/>, <InlineMath math='\phi \in \mathbb{R}^n'/>,{" "}
                    <InlineMath math='\psi \in \mathbb{R}^p'/>)라고 한다. 어느 다리로 가도 같은 플랫폼 frame{" "}
                    <InlineMath math='T_{sb}'/>에 도착해야 하므로, <InlineMath math='T_{sb}'/>를 소거하면:
                </p>}
            />
            <BlockMath math={`T_1(\\theta) = T_2(\\phi), \\qquad T_2(\\phi) = T_3(\\psi)`}/>
            <T
                en={<p>
                    Each matrix equation looks like 12 scalar equations (nine rotation entries, three position entries),
                    but only <strong>six are independent</strong>: <InlineMath math='R^{\mathsf T}R = I'/> leaves only
                    three of the nine rotation entries independent. So the two loop equations impose{" "}
                    <InlineMath math='12'/> independent constraints on <InlineMath math='m+n+p'/> joint variables, and
                    the mechanism has
                </p>}
                ko={<p>
                    각 행렬 방정식은 스칼라 방정식 12개처럼 보이지만 (회전 성분 9개, 위치 성분 3개){" "}
                    <strong>독립인 것은 6개</strong>뿐이다. <InlineMath math='R^{\mathsf T}R = I'/>때문에 회전 성분 9개 중
                    독립인 것은 3개다. 따라서 loop-closure equation 두 개는 관절 변수{" "}
                    <InlineMath math='m+n+p'/>개에 독립 제약 <InlineMath math='12'/>개를 걸고, DoF는 다음과 같다
                </p>}
            />
            <BlockMath math={`d = m + n + p - 12`}/>
            <T
                en={<p>
                    For forward kinematics, given <InlineMath math='d'/> actuated joint values, solve the loop
                    equations for the remaining passive ones, then evaluate any one leg's forward kinematics. For inverse
                    kinematics, set <InlineMath math='T_1 = T_2 = T_3 = T_{sb}'/> and solve for all joint
                    variables. Both directions generally have multiple solutions, and practical analyses use
                    the structure of the particular mechanism, as with the straight-line legs of the
                    Stewart&ndash;Gough platform.
                </p>}
                ko={<p>
                    Forward Kinematics에서는 actuated 관절 값 <InlineMath math='d'/>개가 주어졌을 때 loop-closure
                    equation을 풀어 나머지 passive 관절을 구하고, 아무 다리나 하나 골라 Forward Kinematics를 계산한다. Inverse
                    Kinematics에서는 <InlineMath math='T_1 = T_2 = T_3 = T_{sb}'/>로 놓고 모든 관절 변수를 푼다. 두
                    문제 모두 일반적으로 해가 여러 개다. 실제로는 Stewart&ndash;Gough 플랫폼의 직선 다리처럼
                    메커니즘 고유의 구조를 이용해 푼다.
                </p>}
            />

            <T en={<h2>Differential Kinematics</h2>} ko={<h2>Differential Kinematics</h2>}/>
            <T
                en={<p>
                    Velocity kinematics for a closed chain must satisfy the loop constraints. Only the <strong>actuated</strong>{" "}
                    joints receive commanded velocities, and the <strong>passive</strong> joint velocities follow from the
                    constraints. Take three legs with five joints
                    each, so <InlineMath math='d = 5+5+5-12 = 3'/>, with actuated joints{" "}
                    <InlineMath math='q_a = (\theta_1, \phi_1, \psi_1)'/>. The derivation has four steps:
                </p>}
                ko={<p>
                    Closed Chain의 속도 kinematics는 loop-closure constraint를 만족해야 한다. 속도 명령은 <strong>actuated</strong> 관절만 받고,{" "}
                    <strong>passive</strong> 관절의 속도는 제약에서 정해진다. 다리가 셋이고 다리마다 관절이 다섯인
                    경우를 예로 든다. <InlineMath math='d = 5+5+5-12 = 3'/>이고, actuated 관절은{" "}
                    <InlineMath math='q_a = (\theta_1, \phi_1, \psi_1)'/>이다. 유도는 네 단계다:
                </p>}
            />
            <ol className="list-decimal pl-6 space-y-1">
                <li>
                    <T
                        en={<span>Differentiate the loop equations in time. Since{" "}
                            <InlineMath math='\dot T_i T_i^{-1} = [\mathcal{V}_i]'/> is each leg's spatial twist and the frames are equal,
                            the twists must be equal too. In terms of each leg's Jacobian:</span>}
                        ko={<span>loop-closure equation을 시간 미분한다. <InlineMath math='\dot T_i T_i^{-1} = [\mathcal{V}_i]'/>가
                            각 다리의 spatial twist이므로, frame이 같으면 twist도 같아야 하고, 이를 각 다리의 Jacobian으로
                            쓰면:</span>}
                    />
                    <BlockMath math={`J_1(\\theta)\\,\\dot\\theta = J_2(\\phi)\\,\\dot\\phi, \\qquad J_2(\\phi)\\,\\dot\\phi = J_3(\\psi)\\,\\dot\\psi`}/>
                </li>
                <li>
                    <T
                        en={<span>Stack the two equations into one homogeneous linear system in all 15 joint
                            rates:</span>}
                        ko={<span>두 식을 관절 속도 15개 전체에 대한 하나의 homogeneous linear system으로 쌓는다:</span>}
                    />
                    <div className="overflow-x-auto">
                        <BlockMath math={`\\begin{bmatrix} J_1(\\theta) & -J_2(\\phi) & 0 \\\\ 0 & -J_2(\\phi) & J_3(\\psi) \\end{bmatrix}
\\begin{bmatrix} \\dot\\theta \\\\ \\dot\\phi \\\\ \\dot\\psi \\end{bmatrix} = 0`}/>
                    </div>
                </li>
                <li>
                    <T
                        en={<span>Reorder the columns into actuated <InlineMath math='q_a \in \mathbb{R}^3'/> and
                            passive <InlineMath math='q_p \in \mathbb{R}^{12}'/> parts.{" "}
                            <InlineMath math='H = [\,H_a \; H_p\,]'/> is the{" "}
                            <strong>constraint Jacobian</strong>, which has no open-chain counterpart:</span>}
                        ko={<span>열을 actuated <InlineMath math='q_a \in \mathbb{R}^3'/>과 passive{" "}
                            <InlineMath math='q_p \in \mathbb{R}^{12}'/> 부분으로 재배열한다.{" "}
                            <InlineMath math='H = [\,H_a \; H_p\,]'/>가 <strong>constraint Jacobian</strong>이고, Open Chain에는
                            없는 개념이다:</span>}
                    />
                    <BlockMath math={`H_a(q)\\,\\dot q_a + H_p(q)\\,\\dot q_p = 0, \\qquad H_a \\in \\mathbb{R}^{12\\times 3},\\; H_p \\in \\mathbb{R}^{12\\times 12}`}/>
                </li>
                <li>
                    <T
                        en={<span>Wherever <InlineMath math='H_p'/> is invertible, the passive rates are uniquely
                            determined by the actuated ones:</span>}
                        ko={<span><InlineMath math='H_p'/>가 invertible인 곳에서는 passive 관절 속도가 actuated 관절 속도로 유일하게
                            결정된다:</span>}
                    />
                    <BlockMath math={`\\dot q_p = -H_p^{-1}(q)\\,H_a(q)\\,\\dot q_a`}/>
                </li>
            </ol>
            <T
                en={<p>
                    The platform twist can then be computed from any single leg. Using leg 1,{" "}
                    <InlineMath math='\mathcal{V}_s = J_1(\theta)\dot\theta'/>, and step 4 expresses every{" "}
                    <InlineMath math='\dot\theta_i'/> as a row vector times <InlineMath math='\dot q_a'/>{" "}
                    (<InlineMath math='\dot\theta_1 = e_1^{\mathsf T}\dot q_a'/> for the actuated joint, and for the passive ones{" "}
                    <InlineMath math='\dot\theta_i = g_i^{\mathsf T}\dot q_a'/>, where{" "}
                    <InlineMath math='g_i^{\mathsf T}'/> is the corresponding row of{" "}
                    <InlineMath math='-H_p^{-1}H_a'/>). Stacking those rows gives the forward-kinematics Jacobian with
                    respect to the actuators:
                </p>}
                ko={<p>
                    플랫폼 twist는 아무 다리나 하나 골라 계산하면 된다. 다리 1을 쓰면{" "}
                    <InlineMath math='\mathcal{V}_s = J_1(\theta)\dot\theta'/>이고, 4단계의 결과로 모든{" "}
                    <InlineMath math='\dot\theta_i'/>를 행벡터와 <InlineMath math='\dot q_a'/>의 곱으로 쓸 수 있다.
                    actuated 관절은 <InlineMath math='\dot\theta_1 = e_1^{\mathsf T}\dot q_a'/>, passive 관절은{" "}
                    <InlineMath math='\dot\theta_i = g_i^{\mathsf T}\dot q_a'/>다. 여기서{" "}
                    <InlineMath math='g_i^{\mathsf T}'/>는 <InlineMath math='-H_p^{-1}H_a'/>의 해당 행이다. 이 행들을
                    쌓으면 actuated 관절에 대한 Forward Kinematics Jacobian이 된다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\mathcal{V}_s = J_a(q)\\,\\dot q_a, \\qquad J_a(q) = J_1(\\theta)
\\begin{bmatrix} e_1^{\\mathsf T} \\\\ g_2^{\\mathsf T} \\\\ \\vdots \\\\ g_5^{\\mathsf T} \\end{bmatrix}`}/>
            </div>
            <T
                en={<p>
                    For the Stewart&ndash;Gough platform there is a shorter way. A{" "}
                    <strong>static analysis</strong> gives the inverse Jacobian directly, in three steps:
                </p>}
                ko={<p>
                    Stewart&ndash;Gough 플랫폼에는 더 간단한 방법이 있다. <strong>statics</strong>를 이용하면 세 단계로 inverse
                    Jacobian을 바로 구할 수 있다:
                </p>}
            />
            <ol className="list-decimal pl-6 space-y-1">
                <li>
                    <T
                        en={<span>A leg's two spherical joints cannot transmit any torque, so the force each leg applies
                            to the platform must act <strong>along the leg line</strong>:{" "}
                            <InlineMath math='f_i = \hat n_i \tau_i'/>, where <InlineMath math='\hat n_i'/> is the unit
                            vector along leg <InlineMath math='i'/> and <InlineMath math='\tau_i'/> the force
                            magnitude.</span>}
                        ko={<span>다리 양 끝의 spherical 관절은 토크를 전혀 전달하지 못한다. 그래서 다리가 플랫폼에
                            가하는 힘은 <strong>다리 직선을 따라</strong> 작용해야 한다:{" "}
                            <InlineMath math='f_i = \hat n_i \tau_i'/>. 여기서 <InlineMath math='\hat n_i'/>는 다리{" "}
                            <InlineMath math='i'/> 방향 단위벡터, <InlineMath math='\tau_i'/>는 힘의 크기다.</span>}
                    />
                </li>
                <li>
                    <T
                        en={<span>Because the force's line of action is the leg itself, its moment about the fixed
                        origin can be computed at <em>either</em> end of the leg. The base end is more convenient
                        because the base joint position <InlineMath math='q_i'/> is constant:{" "}
                            <InlineMath math='m_i = q_i \times f_i'/>.</span>}
                        ko={<span>힘의 line of action이 다리 그 자체이므로, 고정 원점에 대한 모멘트는 다리의 <em>어느</em> 끝에서
                            계산해도 같다. base 쪽 관절 위치 <InlineMath math='q_i'/>가 상수라서 그쪽이 편하다:{" "}
                            <InlineMath math='m_i = q_i \times f_i'/>.</span>}
                    />
                </li>
                <li>
                    <T
                        en={<span>Sum the six leg wrenches <InlineMath math='\mathcal{F}_i = (m_i, f_i)'/> and compare
                            with the open-chain relation <InlineMath math='\tau = J^{\mathsf T}\mathcal{F}'/>:</span>}
                        ko={<span>여섯 다리의 wrench <InlineMath math='\mathcal{F}_i = (m_i, f_i)'/>를 더하고, Open
                        Chain의 관계식 <InlineMath math='\tau = J^{\mathsf T}\mathcal{F}'/>와 비교한다:</span>}
                    />
                    <div className="overflow-x-auto">
                        <BlockMath math={`\\mathcal{F}_s = \\sum_{i=1}^{6}
\\begin{bmatrix} -\\hat n_i \\times q_i \\\\ \\hat n_i \\end{bmatrix} \\tau_i
= J_s^{-\\mathsf T}\\,\\tau
\\;\\;\\Longrightarrow\\;\\;
J_s^{-1} = \\begin{bmatrix} (-\\hat n_1 \\times q_1)^{\\mathsf T} & \\hat n_1^{\\mathsf T} \\\\ \\vdots & \\vdots \\\\ (-\\hat n_6 \\times q_6)^{\\mathsf T} & \\hat n_6^{\\mathsf T} \\end{bmatrix}`}/>
                    </div>
                </li>
            </ol>
            <T
                en={<p>
                    Each row of <InlineMath math='J_s^{-1}'/> is the screw of one leg line, so{" "}
                    <InlineMath math='\dot s = J_s^{-1}\mathcal{V}_s'/> can be written from the leg geometry without
                    differentiating the forward kinematics.
                </p>}
                ko={<p>
                    <InlineMath math='J_s^{-1}'/>의 각 행은 다리 직선 하나의 screw다. 따라서 Forward Kinematics를 미분하지 않아도{" "}
                    <InlineMath math='\dot s = J_s^{-1}\mathcal{V}_s'/>를 다리의 기하에서 바로 쓸 수 있다.
                </p>}
            />

            <T en={<h2>Singularities</h2>} ko={<h2>Singularity</h2>}/>
            <T
                en={<p>
                    Closed chains have three distinct kinds of singularity. Write the differential loop constraints as{" "}
                    <InlineMath math='H(q)\dot q = [\,H_a \; H_p\,](\dot q_a, \dot q_p) = 0'/> with{" "}
                    <InlineMath math='a'/> actuated and <InlineMath math='p'/> passive joints, so{" "}
                    <InlineMath math='H \in \mathbb{R}^{p \times (a+p)}'/> and{" "}
                    <InlineMath math='H_p \in \mathbb{R}^{p \times p}'/>.
                </p>}
                ko={<p>
                    Closed Chain의 singularity는 세 종류로 나눌 수 있다. 미분 loop-closure constraint를{" "}
                    <InlineMath math='H(q)\dot q = [\,H_a \; H_p\,](\dot q_a, \dot q_p) = 0'/>로 쓴다. actuated 관절{" "}
                    <InlineMath math='a'/>개, passive 관절 <InlineMath math='p'/>개이면{" "}
                    <InlineMath math='H \in \mathbb{R}^{p \times (a+p)}'/>,{" "}
                    <InlineMath math='H_p \in \mathbb{R}^{p \times p}'/>다.
                </p>}
            />
            <T
                en={<ul className="list-disc pl-6 space-y-1">
                    <li>
                        <strong>Configuration-space singularities</strong> (<InlineMath math='\operatorname{rank} H < p'/>):
                        points where the constraint surface is not smooth, such as
                        self-intersections and bifurcations. They depend only on the geometry and are{" "}
                        <strong>independent of which joints are actuated</strong>. Every such point is also an actuator
                        singularity for every possible actuator choice.
                    </li>
                    <li>
                        <strong>Actuator singularities</strong> (<InlineMath math='\operatorname{rank} H_p < p'/>):
                        configurations where the actuated joints no longer determine the passive ones. In a{" "}
                        <em>nondegenerate</em> actuator singularity the actuators can no longer be commanded
                        independently: driving them apart may break the mechanism, and driving them together makes it
                        buckle in an unpredictable direction. In a <em>degenerate</em> one, even locking every actuator leaves internal links
                        free to move. These depend on the <strong>choice of actuated joints</strong> and can often be
                        removed by relocating an actuator.
                    </li>
                    <li>
                        <strong>End-effector singularities</strong>: the moving platform loses the ability to move
                        instantaneously in some direction, as for an open chain. To find them, check the rank of the
                        Jacobian of <InlineMath math='f(q_a) = T_{sb}'/> away from actuator singularities. These depend
                        on the <strong>placement of the end-effector frame</strong>, not on the actuator choice.
                    </li>
                </ul>}
                ko={<ul className="list-disc pl-6 space-y-1">
                    <li>
                        <strong>Configuration-space singularity</strong> (<InlineMath math='\operatorname{rank} H < p'/>):
                        자기 교차나 bifurcation point처럼 제약 곡면이 매끄럽지 않은 점이다. 기하 구조로만
                        정해지며 <strong>어느 관절을 구동하는지와 무관하다</strong>. 이런 점은 어느 관절을 구동하든
                        actuator singularity이기도 하다.
                    </li>
                    <li>
                        <strong>Actuator singularity</strong> (<InlineMath math='\operatorname{rank} H_p < p'/>): passive
                        관절의 움직임이 actuated 관절만으로 정해지지 않는 configuration이다. <em>nondegenerate</em>{" "}
                        actuator singularity에서는 actuator를 서로 독립적으로 움직일 수 없다. 서로 벌리면 메커니즘이 부서질 수 있고,
                        모으면 어느 쪽으로 꺾일지 예측할 수 없다. <em>degenerate</em> actuator singularity에서는 actuator를 전부 잠가도 내부 링크가
                        움직일 수 있다. 어느 관절을 구동하는지에 따라 달라지므로, actuator를 다른 관절로
                        옮기면 없앨 수 있는 경우가 많다.
                    </li>
                    <li>
                        <strong>End-effector singularity</strong>: Open Chain에서처럼 moving platform이 어떤 방향으로
                        순간적으로 움직이지 못한다. actuator singularity가 아닌 곳에서{" "}
                        <InlineMath math='f(q_a) = T_{sb}'/>의 Jacobian rank를 검사하면 된다. 어느 관절을 구동하는지와는 무관하고{" "}
                        <strong>end-effector frame의 위치</strong>에 따라 달라진다.
                    </li>
                </ul>}
            />
            <T
                en={<p>
                    The <strong>five-bar linkage</strong> illustrates actuator singularities. Its loop closure, with{" "}
                    <InlineMath math='\theta_5'/> eliminated in advance, is two equations in four unknowns:
                </p>}
                ko={<p>
                    Actuator singularity의 예로 <strong>five-bar linkage</strong>를 든다. <InlineMath math='\theta_5'/>를 미리
                    소거하면 loop-closure 조건은 미지수 4개에 대한 방정식 2개다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math={`\\begin{aligned}
L_1\\cos\\theta_1 + L_2\\cos(\\theta_1{+}\\theta_2) + L_3\\cos(\\theta_1{+}\\theta_2{+}\\theta_3) + L_4\\cos(\\theta_1{+}\\cdots{+}\\theta_4) &= L_5\\\\
L_1\\sin\\theta_1 + L_2\\sin(\\theta_1{+}\\theta_2) + L_3\\sin(\\theta_1{+}\\theta_2{+}\\theta_3) + L_4\\sin(\\theta_1{+}\\cdots{+}\\theta_4) &= 0
\\end{aligned}`}/>
            </div>
            <T
                en={<p>
                    Writing this as <InlineMath math='f(\theta_1,\dots,\theta_4) = 0'/> with{" "}
                    <InlineMath math='f : \mathbb{R}^4 \to \mathbb{R}^2'/>, the C-space is a two-dimensional surface in{" "}
                    <InlineMath math='\mathbb{R}^4'/>, and points where{" "}
                    <InlineMath math='\operatorname{rank}(\partial f/\partial\theta) < 2'/> are its configuration-space
                    singularities. Now actuate the two ground joints and drive the cranks until the two passive couplers line up.
                    This is an actuator singularity. The two candidate
                    positions for the middle joint merge, and it may buckle either up or down.
                </p>}
                ko={<p>
                    이를 <InlineMath math='f(\theta_1,\dots,\theta_4) = 0'/>,{" "}
                    <InlineMath math='f : \mathbb{R}^4 \to \mathbb{R}^2'/>로 쓰면 C-space는{" "}
                    <InlineMath math='\mathbb{R}^4'/> 안의 2차원 곡면이고,{" "}
                    <InlineMath math='\operatorname{rank}(\partial f/\partial\theta) < 2'/>인 점이 configuration-space
                    singularity다. 이제 ground의 두 관절을 구동해서 두
                    passive coupler가 일직선이 될 때까지 crank를 돌린 자세가 actuator singularity다. 가운데 관절이 있을 수 있는
                    위치 둘이 하나로 합쳐지고, 위로 꺾일지 아래로 꺾일지 정해지지 않는다.
                </p>}
            />
            <FiveBarSingularity/>
            <T
                en={<p>
                    If the two couplers have equal lengths and the actuated cranks
                    fold them onto each other, the singularity is <em>degenerate</em>: even with both
                    actuators locked, the overlapped couplers can still swing freely. Placing an end-effector
                    frame on the five-bar gives end-effector singularities. When the two-link chain from a ground
                    pivot to the end-effector straightens out, the end-effector cannot move along the line of those
                    links at that instant, as with a straightened 2R arm.
                </p>}
                ko={<p>
                    두 coupler의 길이가 같고 actuated crank가 둘을 완전히 겹치게
                    접으면 <em>degenerate</em> singularity가 된다. actuator 둘을 다 잠가도 겹쳐진 두 coupler가
                    자유롭게 흔들린다. five-bar linkage에 end-effector frame을 붙이면 end-effector singularity도 생긴다. ground
                    피벗에서 end-effector까지의 2링크 체인이 일직선으로 펴지는 순간, end-effector는 그 링크
                    방향으로 움직일 수 없다. 곧게 편 2R 팔과 같은 상황이다.
                </p>}
            />
            <T
                en={<p>
                    The four-bar figure at the top of this chapter shows configuration-space singularities. In its C-space panel the two
                    curves are the two assembly branches, and the marked points where they meet are the{" "}
                    <strong>configuration-space singularities</strong>. At these bifurcation points all four links are
                    collinear, the two circle intersections merge, and the mechanism can switch branches. They are
                    determined by the loop-closure equations, so they do not depend on which joint we
                    choose to drive.
                </p>}
                ko={<p>
                    이 챕터 맨 위의 Four-Bar Linkage 그림에서는 configuration-space singularity를 볼 수 있다. C-space 패널의 두 곡선이 두 assembly
                    branch이고, 두 곡선이 만나는 곳에 표시된 점이 <strong>configuration-space singularity</strong>다.
                    이 bifurcation point에서는 네 링크가 모두 일직선이 되고, 두 원의 교점이 합쳐지며, 메커니즘이 다른 branch로 넘어갈 수 있다.
                    bifurcation point는 loop-closure equation으로 정해지므로 어느 관절을 구동하든 달라지지 않는다.
                </p>}
            />
        </>
    )
}

export default Chapter7
