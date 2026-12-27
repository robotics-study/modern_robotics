import {BlockMath, InlineMath} from "../../components/math/Tex";
import {T} from "../../libs/i18n";
import RotatingFrame from "../../components/pages/chapter3/RotatingFrame";
import ExponentialRotation from "../../components/pages/chapter3/ExponentialRotation";
import FixedVsBodyRotation from "../../components/pages/chapter3/FixedVsBodyRotation";
import HomogeneousTransform from "../../components/pages/chapter3/HomogeneousTransform";
import PlanarTwistCenter from "../../components/pages/chapter3/PlanarTwistCenter";
import ScrewMotion from "../../components/pages/chapter3/ScrewMotion";
import WrenchBalance from "../../components/pages/chapter3/WrenchBalance";
import WrenchIntuition from "../../components/pages/chapter3/WrenchIntuition";

const Chapter3 = () => {
    return (
        <>
            <T
                en={<p>
                    Chapter 2 showed that a rigid body needs six numbers. This chapter builds the tools for
                    working with them. We attach a frame to the body and represent its configuration as a{" "}
                    <InlineMath math='4 \times 4'/> matrix. This <em>implicit</em> representation has more
                    numbers than DOF but no singularities. The same matrices represent configurations, change
                    reference frames, and displace bodies. The C-space is curved, but velocities are vectors in{" "}
                    <InlineMath math='\mathbb{R}^6'/>: angular and linear velocity form a <strong>twist</strong>, and
                    moment and force form a <strong>wrench</strong>. We will also see that every rigid-body motion
                    is a <strong>screw motion</strong>. The later chapters all build on this geometry.
                </p>}
                ko={<p>
                    2장에서 강체를 나타내려면 수 여섯 개가 필요하다는 것을 보았다. 이 장에서는 그 수들을 다루는 도구를
                    소개한다. 물체에 frame을 붙이고 그 configuration을 <InlineMath math='4 \times 4'/> 행렬로
                    나타낸다. DoF보다 수가 많지만 singularity가 없는 <em>implicit</em> 표현이다. 이 행렬로
                    configuration을 표현하고, reference frame을 바꾸고, 강체를 이동시킨다.
                    C-space는 굽어 있지만 속도는 <InlineMath math='\mathbb{R}^6'/>의 벡터로 나타낼 수 있다.
                    각속도와 선속도를 묶은 것이 <strong>twist</strong>, 모멘트와 힘을 묶은 것이 <strong>wrench</strong>다. 모든
                    강체 운동이 <strong>screw motion</strong>이라는 것도 보게 된다. 이후의 모든 장은 이 기하를 바탕으로 한다.
                </p>}
            />

            <T en={<h2>Rigid-Body Motion</h2>} ko={<h2>Rigid-Body Motion</h2>}/>
            <T
                en={<p>
                    Start in the plane. Fix a frame <InlineMath math='\{s\}'/> and attach a frame{" "}
                    <InlineMath math='\{b\}'/> to the body. The configuration of <InlineMath math='\{b\}'/> is
                    its origin <InlineMath math='p'/> plus the directions of its axes, packaged as columns:
                </p>}
                ko={<p>
                    먼저 평면을 다룬다. fixed frame <InlineMath math='\{s\}'/>를 두고 물체에 frame{" "}
                    <InlineMath math='\{b\}'/>를 붙인다. <InlineMath math='\{b\}'/>의 configuration은 원점{" "}
                    <InlineMath math='p'/>와 축의 방향들이다. 축들을 열로 묶으면 다음과 같다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='P = [\hat{\mathrm{x}}_b \;\; \hat{\mathrm{y}}_b] =
\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}'/>
            </div>
            <T
                en={<p>
                    There are four numbers and three constraints (unit columns, orthogonality), so one DOF remains,
                    parametrized by <InlineMath math='\theta'/>. This is our first <strong>rotation matrix</strong>. The pair{" "}
                    <InlineMath math='(P, p)'/> serves three purposes: it <em>represents</em>{" "}
                    <InlineMath math='\{b\}'/> in <InlineMath math='\{s\}'/>; it <em>changes reference
                    frames</em> (<InlineMath math='R = PQ,\; r = Pq + p'/> converts a frame expressed in{" "}
                    <InlineMath math='\{b\}'/> to <InlineMath math='\{s\}'/>); and it <em>displaces</em> rigid
                    bodies (<InlineMath math="R' = PR,\; r' = Pr + p"/>). Any
                    such planar displacement, except a pure translation, equals a single rotation of some angle{" "}
                    <InlineMath math='\beta'/> about some fixed point <InlineMath math='s'/>. This is a planar{" "}
                    <strong>screw motion</strong> with coordinates <InlineMath math='(\beta, s_x, s_y)'/>, and the
                    spatial version comes later in this chapter.
                </p>}
                ko={<p>
                    수 넷에 제약이 셋(단위 열, 직교)이므로 DoF는 하나이고, <InlineMath math='\theta'/>로 나타낸다. 이것이 처음 만나는{" "}
                    <strong>회전 행렬</strong>이다. 쌍 <InlineMath math='(P, p)'/>의 용도는 세 가지다.{" "}
                    <InlineMath math='\{s\}'/>에서 본 <InlineMath math='\{b\}'/>를 <em>표현</em>하고, <em>reference
                    frame을 바꾸며</em>(<InlineMath math='R = PQ,\; r = Pq + p'/>가 <InlineMath math='\{b\}'/>{" "}
                    표현을 <InlineMath math='\{s\}'/> 표현으로 바꾼다), 강체를 <em>이동</em>시킨다
                    (<InlineMath math="R' = PR,\; r' = Pr + p"/>). 순수 병진을 빼면
                    이런 평면 이동은 모두 어떤 고정점 <InlineMath math='s'/> 둘레로 각 <InlineMath math='\beta'/>만큼 한 번 회전한 것과 같다.
                    이것이 좌표 <InlineMath math='(\beta, s_x, s_y)'/>로 나타내는 평면 <strong>screw motion</strong>이다. 공간의 경우는
                    이 장 뒤에서 다룬다.
                </p>}
            />
            <T
                en={<p>
                    In space we need <InlineMath math='R = [\hat{\mathrm{x}}_b \;
                    \hat{\mathrm{y}}_b \; \hat{\mathrm{z}}_b] \in \mathbb{R}^{3\times 3}'/>. Each column is a unit vector (3 equations) and the columns are
                    mutually orthogonal (3 more). These six constraints on nine numbers are written compactly as{" "}
                    <InlineMath math='R^T R = I'/>. That still allows left-handed frames: taking determinants
                    gives <InlineMath math='\det R = \pm 1'/>, and demanding right-handedness{" "}
                    (<InlineMath math='\hat{\mathrm{x}}_b \times \hat{\mathrm{y}}_b = \hat{\mathrm{z}}_b'/>)
                    picks <InlineMath math='\det R = +1'/>. Hence:
                </p>}
                ko={<p>
                    공간에서는 <InlineMath math='R = [\hat{\mathrm{x}}_b \; \hat{\mathrm{y}}_b \;
                    \hat{\mathrm{z}}_b] \in \mathbb{R}^{3\times 3}'/>이 필요하다. 각
                    열은 단위 벡터이고(방정식 3개) 열들은 서로 직교한다(방정식 3개). 수 아홉 개에 제약이 여섯 개이며, 이를
                    묶어 쓰면 <InlineMath math='R^T R = I'/>다. 이것만으로는 왼손 frame도 허용된다. 행렬식을
                    취하면 <InlineMath math='\det R = \pm 1'/>이 나오는데, 오른손 조건{" "}
                    (<InlineMath math='\hat{\mathrm{x}}_b \times \hat{\mathrm{y}}_b = \hat{\mathrm{z}}_b'/>)이{" "}
                    <InlineMath math='\det R = +1'/>을 고른다. 따라서 다음과 같이 정의한다:
                </p>}
            />
            <T
                en={<p><strong>Definition</strong> : the special orthogonal group <InlineMath math='SO(3)'/>,
                    the group of rotation matrices, is the set of all <InlineMath math='3 \times 3'/> real
                    matrices <InlineMath math='R'/> satisfying
                </p>}
                ko={<p><strong>정의</strong> : special orthogonal group <InlineMath math='SO(3)'/>, 곧 회전 행렬의 group은
                    다음을 만족하는 모든 <InlineMath math='3 \times 3'/> 실수 행렬 <InlineMath math='R'/>의
                    집합이다
                </p>}
            />
            <BlockMath math='R^TR=I \ \text{and}\ \det R = 1'/>
            <T
                en={<p>
                    <strong>Group properties</strong>, each a one-line check: the inverse is{" "}
                    <InlineMath math='R^{-1} = R^T \in SO(3)'/> (from <InlineMath math='R^TR = I'/>); products
                    stay in the group (<InlineMath math='(R_1R_2)^T R_1 R_2 = R_2^T R_2 = I'/>,{" "}
                    <InlineMath math='\det R_1 R_2 = 1'/>); multiplication is associative but{" "}
                    <em>not commutative</em> (except in <InlineMath math='SO(2)'/>); and rotations preserve
                    lengths: <InlineMath math='\|Rx\|^2 = x^TR^TRx = \|x\|^2'/>.
                </p>}
                ko={<p>
                    <strong>Group의 성질</strong>은 모두 한 줄로 확인할 수 있다. <InlineMath math='R^TR = I'/>에서 역행렬은{" "}
                    <InlineMath math='R^{-1} = R^T \in SO(3)'/>이다. 회전 행렬끼리 곱한 결과도 group에
                    속한다(<InlineMath math='(R_1R_2)^T R_1 R_2 = R_2^T R_2 = I'/>,{" "}
                    <InlineMath math='\det R_1 R_2 = 1'/>). 곱셈에는 결합 법칙이 성립하지만 <em>교환 법칙은 성립하지 않는다</em>{" "}
                    (<InlineMath math='SO(2)'/>는 예외). 그리고 회전은 길이를 보존한다:{" "}
                    <InlineMath math='\|Rx\|^2 = x^TR^TRx = \|x\|^2'/>.
                </p>}
            />
            <T
                en={<p>
                    Like <InlineMath math='(P, p)'/>, a rotation matrix has <strong>three uses</strong>:
                    representing an orientation (<InlineMath math='R_{sb}'/>), changing reference frames by the{" "}
                    <strong>subscript cancellation rule</strong>{" "}
                    <InlineMath math='R_{ab}R_{bc} = R_{ac},\; R_{ab}\,p_b = p_a'/>, and rotating. As an
                    operator, <InlineMath math='R = \operatorname{Rot}(\hat\omega, \theta)'/> rotates by{" "}
                    <InlineMath math='\theta'/> about the axis <InlineMath math='\hat\omega'/>, e.g.
                </p>}
                ko={<p>
                    <InlineMath math='(P, p)'/>처럼 회전 행렬의 <strong>용도도 세 가지</strong>다. 방향을
                    표현하고(<InlineMath math='R_{sb}'/>), <strong>subscript cancellation rule</strong>{" "}
                    <InlineMath math='R_{ab}R_{bc} = R_{ac},\; R_{ab}\,p_b = p_a'/>에 따라 reference frame을 바꾸고,
                    벡터나 frame을 회전시킨다. 연산자로 볼 때{" "}
                    <InlineMath math='R = \operatorname{Rot}(\hat\omega, \theta)'/>는 축{" "}
                    <InlineMath math='\hat\omega'/> 둘레로 <InlineMath math='\theta'/>만큼 돌린다. 예를 들면
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\operatorname{Rot}(\hat{\mathrm{z}}, \theta) =
\begin{bmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{bmatrix}'/>
            </div>
            <T
                en={<p>
                    The multiplication order decides in which frame the axis is read.{" "}
                    <InlineMath math='RR_{sb}'/> (pre-multiply) rotates <InlineMath math='\{b\}'/> about{" "}
                    <InlineMath math='\hat\omega'/> read in the <strong>fixed frame</strong>;{" "}
                    <InlineMath math='R_{sb}R'/> (post-multiply) rotates about the same numeric axis read in
                    the <strong>body frame</strong>. Sweep θ below and compare the two results:
                </p>}
                ko={<p>
                    이때 축을 어느 frame에서 읽는지는 곱하는 순서에 달려 있다. 앞에 곱한 <InlineMath math='RR_{sb}'/>는{" "}
                    <InlineMath math='\hat\omega'/>를 <strong>fixed frame</strong>에서 읽어{" "}
                    <InlineMath math='\{b\}'/>를 돌린다. 뒤에 곱한 <InlineMath math='R_{sb}R'/>은 같은 수치의
                    축을 <strong>body frame</strong>에서 읽어 돌린다. 아래에서 θ를 바꾸면 두 결과를 비교할 수 있다:
                </p>}
            />
            <FixedVsBodyRotation/>
            <T
                en={<p><strong>Skew-symmetric matrices</strong> : for{" "}
                    <InlineMath math='x = (x_1, x_2, x_3)'/> define
                </p>}
                ko={<p><strong>Skew-symmetric 행렬</strong> : <InlineMath math='x = (x_1, x_2, x_3)'/>에 대해 다음과
                    같이 정의한다
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='[x] = \begin{bmatrix} 0 & -x_3 & x_2 \\ x_3 & 0 & -x_1 \\ -x_2 & x_1 & 0 \end{bmatrix},
\qquad [x]\,y = x \times y'/>
            </div>
            <T
                en={<p>
                    The bracket turns cross products into matrix products. The set of all such matrices is{" "}
                    <InlineMath math='\mathfrak{so}(3)'/>. The following identity comes up often: for any <InlineMath math='\omega \in \mathbb{R}^3'/>,{" "}
                    <InlineMath math='R \in SO(3)'/>,
                </p>}
                ko={<p>
                    즉 괄호 표기는 외적을 행렬 곱으로 바꾼다. 이런 행렬 전체의 집합이{" "}
                    <InlineMath math='\mathfrak{so}(3)'/>이다. 다음 항등식은 앞으로 자주 쓴다.
                    임의의 <InlineMath math='\omega \in \mathbb{R}^3'/>, <InlineMath math='R \in SO(3)'/>에
                    대해
                </p>}
            />
            <BlockMath math='R[\omega]R^T = [R\omega]'/>

            <T en={<h2>Angular velocities</h2>} ko={<h2>각속도</h2>}/>
            <T
                en={<p>
                    Angular velocity <InlineMath math='\omega'/> (orange) is a vector. Its direction is the rotation
                    axis and its length is the rate <InlineMath math='\dot{\theta}'/>. Every point of the body then moves
                    with velocity <InlineMath math='v = \omega \times r'/>, always <strong>tangent</strong> to the
                    circle it traces (cyan arrows at the axis tips). A point lying on the axis itself, like the{" "}
                    <InlineMath math='\hat{y}'/> tip along <InlineMath math='\omega'/>, has{" "}
                    <InlineMath math='\omega \times r = 0'/> and stays put. The same rule gives the axis
                    velocities used below, such as <InlineMath math='\dot{\hat{x}} = \omega \times \hat{x}'/>.
                </p>}
                ko={<p>
                    각속도 <InlineMath math='\omega'/>(주황)는 벡터이며, 방향은 회전축이고 크기는 회전 속도{" "}
                    <InlineMath math='\dot{\theta}'/>이다. 물체의 모든 점은 속도{" "}
                    <InlineMath math='v = \omega \times r'/>로 움직이며, 그 점이 그리는 원에 항상{" "}
                    <strong>접선</strong> 방향이다(축 끝의 청록 화살표). 축 위에 놓인 점, 예컨대{" "}
                    <InlineMath math='\omega'/> 방향의 <InlineMath math='\hat{y}'/> 끝점은{" "}
                    <InlineMath math='\omega \times r = 0'/>이므로 제자리에 머문다. 아래에서 축의 속도를{" "}
                    <InlineMath math='\dot{\hat{x}} = \omega \times \hat{x}'/>처럼 쓰는 것도 이 때문이다.
                </p>}
            />
            <RotatingFrame/>
            <T
                en={<p>
                    Write <InlineMath math='\omega = \hat\omega\dot\theta'/> and apply{" "}
                    <InlineMath math='\dot{\hat{x}} = \omega \times \hat{x}'/> to the three columns{" "}
                    <InlineMath math='r_i'/> of <InlineMath math='R'/> (the body axes expressed in{" "}
                    <InlineMath math='\{s\}'/>). Collecting the three column equations gives one matrix equation,
                    and the bracket turns the cross product into a matrix product:
                </p>}
                ko={<p>
                    <InlineMath math='\omega = \hat\omega\dot\theta'/>로 쓰고,{" "}
                    <InlineMath math='\dot{\hat{x}} = \omega \times \hat{x}'/>를 <InlineMath math='R'/>의 세
                    열 <InlineMath math='r_i'/> (<InlineMath math='\{s\}'/>로 표현한 물체 축들)에 적용한다. 세
                    열의 방정식을 모으면 행렬 방정식 하나가 되고, 괄호 표기를 쓰면 외적이 행렬 곱으로 바뀐다:
                </p>}
            />
            <BlockMath
                math={`\\begin{gathered}
                    \\dot{R} =
                    \\begin{bmatrix}
                    \\omega_s \\times r_1, & \\omega_s \\times r_2, & \\omega_s \\times r_3
                    \\end{bmatrix} = \\omega_s \\times R \\\\[6pt]
                    [\\omega_s] R = \\dot{R}
                    \\quad\\Longrightarrow\\quad
                    [\\omega_s] = \\dot{R} R^{-1}
                    \\end{gathered}`}/>
            <T
                en={<p>
                    For the body-frame version, write <InlineMath math='R'/> explicitly as{" "}
                    <InlineMath math='R_{sb}'/>; subscript cancellation gives{" "}
                    <InlineMath math='\omega_b = R_{sb}^{-1}\omega_s = R^T\omega_s'/>, and with{" "}
                    <InlineMath math='R[\omega]R^T = [R\omega]'/>:
                </p>}
                ko={<p>
                    body frame에서 표현하려면 <InlineMath math='R'/>을 <InlineMath math='R_{sb}'/>로 쓰고 아래첨자를
                    소거한다. 그러면 <InlineMath math='\omega_b = R_{sb}^{-1}\omega_s = R^T\omega_s'/>가 되고,{" "}
                    <InlineMath math='R[\omega]R^T = [R\omega]'/>를 적용하면 다음을 얻는다:
                </p>}
            />
            <BlockMath math={`[\\omega_b] = [R^T \\omega_s]
                    = R^T [\\omega_s] R
                    = R^T (\\dot{R} R^{-1}) R = R^T \\dot{R}
                    = R^{-1} \\dot{R} `}/>
            <T
                en={<p>
                    The two results are symmetric: <InlineMath math='\dot RR^{-1} = [\omega_s]'/> and{" "}
                    <InlineMath math='R^{-1}\dot R = [\omega_b]'/>. Note that{" "}
                    <InlineMath math='\omega_b'/> is not the angular velocity relative to a
                    moving frame. It is the same physical angular velocity <InlineMath math='\mathrm{w}'/>, expressed
                    in the stationary frame that momentarily coincides with the body frame.
                </p>}
                ko={<p>
                    <InlineMath math='\dot RR^{-1} = [\omega_s]'/>와{" "}
                    <InlineMath math='R^{-1}\dot R = [\omega_b]'/>는 서로 대칭이다. <InlineMath math='\omega_b'/>를
                    움직이는 frame에 대한 상대 각속도로 오해하기 쉽다. 실제로는 같은 각속도{" "}
                    <InlineMath math='\mathrm{w}'/>를, 그 순간 body frame과 겹쳐 있는 정지 frame에서 표현한
                    값이다.
                </p>}
            />

            <T
                en={<h2>Exponential Coordinate Representation of Rotation</h2>}
                ko={<h2>회전의 Exponential Coordinate 표현</h2>}
            />
            <T
                en={<p><strong>Definition</strong> : The exponential coordinates parametrize
                    a rotation matrix in terms of a rotation axis (represented by a unit vector <InlineMath
                        math='\hat{\omega}'/>)
                    and an angle of rotation <InlineMath math='\theta'/> about that axis. The vector <InlineMath math='\hat{\omega}\theta \in \mathbb{R}^3'/> then
                    serves as the three-parameter exponential coordinate representation of the rotation.
                </p>}
                ko={<p><strong>정의</strong> : Exponential Coordinates는 회전 행렬을 회전축(단위 벡터 <InlineMath
                        math='\hat{\omega}'/>로 표현)과
                    그 축 둘레의 회전각 <InlineMath math='\theta'/>로 매개변수화한다. 이때 벡터 <InlineMath
                        math='\hat{\omega}\theta \in \mathbb{R}^3'/>가
                    회전의 세 파라미터 Exponential Coordinate 표현이 된다.
                </p>}
            />
            <T
                en={<p>
                    To see why the name is "exponential", rotate a vector <InlineMath math='p'/> about{" "}
                    <InlineMath math='\hat\omega'/> at 1 rad/s. Its tip traces a circle, so its velocity is{" "}
                    <InlineMath math='\dot p = \hat\omega \times p = [\hat\omega]\,p'/>, a <em>linear</em>{" "}
                    ODE. The scalar equation <InlineMath math='\dot x = ax'/> has solution{" "}
                    <InlineMath math='x(t) = e^{at}x_0'/>; for the matrix version we <em>define</em>
                </p>}
                ko={<p>
                    이름에 "exponential"이 붙은 이유는 다음과 같다. 벡터 <InlineMath math='p'/>를 <InlineMath math='\hat\omega'/> 둘레로
                    1 rad/s로 돌리면 끝점이 원을 그리고, 그 속도는{" "}
                    <InlineMath math='\dot p = \hat\omega \times p = [\hat\omega]\,p'/>이다. 이것은 <em>선형</em>{" "}
                    미분방정식이다. 스칼라 방정식 <InlineMath math='\dot x = ax'/>의 해가{" "}
                    <InlineMath math='x(t) = e^{at}x_0'/> 이듯, 행렬 버전에서는 다음과 같이 <em>정의</em>한다
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='e^{At} = I + At + \frac{(At)^2}{2!} + \frac{(At)^3}{3!} + \cdots
\quad\Longrightarrow\quad p(\theta) = e^{[\hat\omega]\theta} p(0)'/>
            </div>
            <T
                en={<p>
                    The series is infinite, but the powers of <InlineMath math='[\hat\omega]'/> repeat. A
                    direct computation gives <InlineMath math='[\hat\omega]^3 = -[\hat\omega]'/>, so every
                    higher power reduces to <InlineMath math='\pm[\hat\omega]'/> or{" "}
                    <InlineMath math='\pm[\hat\omega]^2'/>. Grouping the terms gives
                </p>}
                ko={<p>
                    급수의 항은 무한히 많지만 <InlineMath math='[\hat\omega]'/>의 거듭제곱은 반복된다. 직접
                    계산하면 <InlineMath math='[\hat\omega]^3 = -[\hat\omega]'/>이므로 모든 고차항은{" "}
                    <InlineMath math='\pm[\hat\omega]'/> 아니면 <InlineMath math='\pm[\hat\omega]^2'/>로 줄어든다. 항을
                    둘로 묶으면 다음과 같다
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='e^{[\hat\omega]\theta} = I +
\underbrace{\left(\theta - \frac{\theta^3}{3!} + \frac{\theta^5}{5!} - \cdots\right)}_{\sin\theta}[\hat\omega] +
\underbrace{\left(\frac{\theta^2}{2!} - \frac{\theta^4}{4!} + \cdots\right)}_{1 - \cos\theta}[\hat\omega]^2'/>
            </div>
            <T
                en={<p>
                    The two parenthesized series are <InlineMath math='\sin\theta'/> and{" "}
                    <InlineMath math='1 - \cos\theta'/>, so the infinite series reduces to{" "}
                    <strong>Rodrigues' formula</strong>:
                </p>}
                ko={<p>
                    괄호 안의 두 급수는 각각 <InlineMath math='\sin\theta'/>와{" "}
                    <InlineMath math='1 - \cos\theta'/>다. 따라서 무한 급수가{" "}
                    <strong>Rodrigues' formula</strong>로 정리된다:
                </p>}
            />
            <BlockMath math='R = e^{[\hat{\omega}]\theta} = I + \sin\theta\,[\hat\omega] + (1 - \cos\theta)\,[\hat\omega]^2 \in SO(3)'/>
            <T
                en={<p>
                    Drag the slider to sweep the angle <InlineMath math='\theta'/> about a fixed axis{" "}
                    <InlineMath math='\hat{\omega}'/> (orange). The nine entries of{" "}
                    <InlineMath math='R'/> are computed live from Rodrigues' formula and change with the frame.
                </p>}
                ko={<p>
                    슬라이더로 고정축 <InlineMath math='\hat{\omega}'/>(주황) 둘레의 각{" "}
                    <InlineMath math='\theta'/>를 바꿀 수 있다. Rodrigues' formula로 실시간 계산한{" "}
                    <InlineMath math='R'/>의 아홉 성분이 frame과 함께 변한다.
                </p>}
            />
            <ExponentialRotation/>
            <T
                en={<p>
                    <strong>Matrix logarithm</strong> is the inverse problem: given <InlineMath math='R'/>,
                    recover <InlineMath math='\hat\omega\theta'/>. Subtract the transpose of Rodrigues'
                    formula from itself: the <InlineMath math='I'/> and{" "}
                    <InlineMath math='[\hat\omega]^2'/> terms are symmetric and cancel, leaving{" "}
                    <InlineMath math='R - R^T = 2\sin\theta\,[\hat\omega]'/>. Take the trace of Rodrigues'
                    formula: <InlineMath math='\operatorname{tr} R = 1 + 2\cos\theta'/>. Hence the algorithm,
                    for <InlineMath math='\theta \in [0, \pi]'/>:
                </p>}
                ko={<p>
                    <strong>Matrix logarithm</strong>은 그 역문제로, <InlineMath math='R'/>이 주어졌을 때{" "}
                    <InlineMath math='\hat\omega\theta'/>를 구한다. Rodrigues' formula에서 그 전치를 빼면{" "}
                    <InlineMath math='I'/>와 <InlineMath math='[\hat\omega]^2'/> 항은 대칭이라 소거되고{" "}
                    <InlineMath math='R - R^T = 2\sin\theta\,[\hat\omega]'/>만 남는다. trace를 취하면{" "}
                    <InlineMath math='\operatorname{tr} R = 1 + 2\cos\theta'/>다. 여기서{" "}
                    <InlineMath math='\theta \in [0, \pi]'/>에 대한 알고리즘이 나온다:
                </p>}
            />
            <ul className="list-disc pl-6 space-y-1">
                <T
                    en={<li>If <InlineMath math='R = I'/>: <InlineMath math='\theta = 0'/>,{" "}
                        <InlineMath math='\hat\omega'/> undefined.</li>}
                    ko={<li><InlineMath math='R = I'/>이면: <InlineMath math='\theta = 0'/>,{" "}
                        <InlineMath math='\hat\omega'/>는 정의되지 않는다.</li>}
                />
                <T
                    en={<li>If <InlineMath math='\operatorname{tr} R = -1'/>:{" "}
                        <InlineMath math='\theta = \pi'/> and, from{" "}
                        <InlineMath math='R = I + 2[\hat\omega]^2'/>,{" "}
                        <InlineMath math='\hat\omega = \frac{1}{\sqrt{2(1+r_{33})}}(r_{13}, r_{23}, 1+r_{33})'/>{" "}
                        (or the analogous formula on another column); both{" "}
                        <InlineMath math='\pm\hat\omega'/> work.</li>}
                    ko={<li><InlineMath math='\operatorname{tr} R = -1'/>이면:{" "}
                        <InlineMath math='\theta = \pi'/>이고,{" "}
                        <InlineMath math='R = I + 2[\hat\omega]^2'/>에서{" "}
                        <InlineMath math='\hat\omega = \frac{1}{\sqrt{2(1+r_{33})}}(r_{13}, r_{23}, 1+r_{33})'/>{" "}
                        (또는 다른 열 기준의 대응식). <InlineMath math='\pm\hat\omega'/> 둘 다 답이다.</li>}
                />
                <T
                    en={<li>Otherwise:{" "}
                        <InlineMath math='\theta = \cos^{-1}\!\big(\tfrac{1}{2}(\operatorname{tr} R - 1)\big)'/>{" "}
                        and <InlineMath math='[\hat\omega] = \frac{1}{2\sin\theta}(R - R^T)'/>.</li>}
                    ko={<li>그 밖에는:{" "}
                        <InlineMath math='\theta = \cos^{-1}\!\big(\tfrac{1}{2}(\operatorname{tr} R - 1)\big)'/>,{" "}
                        <InlineMath math='[\hat\omega] = \frac{1}{2\sin\theta}(R - R^T)'/>.</li>}
                />
            </ul>
            <T
                en={<p>
                    The log always returns <InlineMath math='\|\hat\omega\theta\| \le \pi'/>, so we can
                    picture <InlineMath math='SO(3)'/> as a <strong>solid ball of radius{" "}
                    <InlineMath math='\pi'/></strong>: a point <InlineMath math='r'/> in the ball is the
                    rotation by <InlineMath math='\|r\|'/> about <InlineMath math='r/\|r\|'/>, and antipodal
                    surface points are the <em>same</em> rotation (the <InlineMath math='\theta = \pi'/>{" "}
                    ambiguity above). Every three-parameter representation, Euler angles included, has
                    singularities like this, so we compute with{" "}
                    <InlineMath math='R'/> itself.
                </p>}
                ko={<p>
                    Matrix logarithm의 결과는 항상 <InlineMath math='\|\hat\omega\theta\| \le \pi'/>이므로{" "}
                    <InlineMath math='SO(3)'/>를 <strong>반지름 <InlineMath math='\pi'/>인 속이 찬 공</strong>으로
                    그릴 수 있다. 공 안의 점 <InlineMath math='r'/>은 축 <InlineMath math='r/\|r\|'/> 둘레로{" "}
                    <InlineMath math='\|r\|'/>만큼 도는 회전이다. 표면에서 서로 마주 보는 두 점은 <em>같은</em> 회전을 나타내며, 위에서
                    본 <InlineMath math='\theta = \pi'/>의 모호성에 해당한다. Euler angle을 포함해 파라미터 세 개로 된 표현에는
                    항상 이런 singularity가 있다. 그래서 여기서는 <InlineMath math='R'/> 자체로 계산한다.
                </p>}
            />

            <T en={<h2>Homogeneous Transformation</h2>} ko={<h2>Homogeneous Transformation</h2>}/>
            <T
                en={<p><strong>Definition</strong> : The special Euclidean group <InlineMath math='SE(3)'/>, also known as
                    the group of rigid-body motions or homogeneous transformation matrices in <InlineMath
                        math='\mathbb{R}^3'/>, is the set of all <InlineMath math='4 \times 4'/> real matrices <InlineMath
                        math='T'/> of the form
                </p>}
                ko={<p><strong>정의</strong> : special Euclidean group <InlineMath math='SE(3)'/>는 <InlineMath
                        math='\mathbb{R}^3'/> 에서의 Rigid-Body Motion 또는 Homogeneous Transformation 행렬의 group이라고도 하며, 다음 형태의 모든{" "}
                    <InlineMath math='4 \times 4'/> 실수 행렬 <InlineMath
                        math='T'/>의 집합이다
                </p>}
            />
            <BlockMath math={`T = \\begin{bmatrix} R & p \\\\ 0 & 1 \\end{bmatrix}, \\quad R \\in SO(3), \\ p \\in \\mathbb{R}^3`}/>
            <T
                en={<p>
                    In the figure below the body frame moves as a rigid body. At every instant it has a position{" "}
                    <InlineMath math='p'/> (violet vector from the origin) and an orientation <InlineMath math='R'/>,
                    and a single <InlineMath math='T'/> captures both. Drag to orbit.
                </p>}
                ko={<p>
                    아래 그림의 body frame은 강체처럼 움직인다. 매 순간 위치{" "}
                    <InlineMath math='p'/>(원점에서 나온 보라색 벡터)와 방향 <InlineMath math='R'/>이 있고,
                    행렬 <InlineMath math='T'/> 하나가 둘을 모두 담는다. 드래그하면 시점이 돌아간다.
                </p>}
            />
            <HomogeneousTransform/>
            <T
                en={<p>
                    The last row lets one matrix product apply both rotation and translation. Append a 1 to a point,{" "}
                    <InlineMath math='\tilde{x} = (x, 1)'/>, and{" "}
                    <InlineMath math='T\tilde{x} = (Rx + p,\, 1)'/>. With these{" "}
                    <strong>homogeneous coordinates</strong>, composition and inversion also become matrix operations:
                </p>}
                ko={<p>
                    마지막 행이 있으면 행렬 곱 한 번으로 회전과 병진을 함께 적용할 수 있다. 점에 1을 덧붙여{" "}
                    <InlineMath math='\tilde{x} = (x, 1)'/>로 만들면{" "}
                    <InlineMath math='T\tilde{x} = (Rx + p,\, 1)'/>이 된다. 이런 <strong>homogeneous coordinates</strong>를 쓰면 합성과 역변환도
                    행렬 연산으로 처리할 수 있다:
                </p>}
            />
            <BlockMath math={`T^{-1} = \\begin{bmatrix} R^T & -R^T p \\\\ 0 & 1 \\end{bmatrix},
\\qquad T_{ab}T_{bc} = T_{ac}, \\qquad T_{ab}\\,v_b = v_a`}/>
            <T
                en={<p>
                    <InlineMath math='T'/> preserves distances and angles, which is what
                    "rigid" means. Like <InlineMath math='R'/>, it has <strong>three uses</strong>:
                    represent, change frames, displace. For the displacement operator{" "}
                    <InlineMath math='T = \operatorname{Trans}(p)\operatorname{Rot}(\hat\omega, \theta)'/>, the
                    multiplication order again decides which frame is used:
                </p>}
                ko={<p>
                    <InlineMath math='T'/>는 거리와 각을 보존한다. "강체"라는 말의 뜻이 그것이다.{" "}
                    <InlineMath math='R'/>과 마찬가지로 <strong>세 가지 용도</strong>(표현, frame 변경, 이동)가
                    있다. 이동 연산자{" "}
                    <InlineMath math='T = \operatorname{Trans}(p)\operatorname{Rot}(\hat\omega, \theta)'/>로
                    쓸 때도 곱하는 순서에 따라 기준이 되는 frame이 달라진다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='TT_{sb}\;(\text{fixed frame: rotate about } \hat\omega \text{ in } \{s\}\text{, translate in } \{s\})
\qquad
T_{sb}T\;(\text{body frame})'/>
            </div>
            <T
                en={<p>
                    A typical use is chaining frames. A camera <InlineMath math='\{d\}'/> sees a wheeled base{" "}
                    <InlineMath math='\{b\}'/> and an object <InlineMath math='\{e\}'/>{" "}
                    (<InlineMath math='T_{db}, T_{de}'/>); joint angles give the hand pose{" "}
                    <InlineMath math='T_{bc}'/>; the camera pose <InlineMath math='T_{ad}'/> is known. To find the pose of
                    the object relative to the hand, chain the transforms and cancel subscripts:
                </p>}
                ko={<p>
                    여러 frame을 이어 붙이면 실제 문제를 풀 수 있다. 카메라 <InlineMath math='\{d\}'/>가 mobile base{" "}
                    <InlineMath math='\{b\}'/>와 물체 <InlineMath math='\{e\}'/>를 보고{" "}
                    (<InlineMath math='T_{db}, T_{de}'/>), 손의 자세 <InlineMath math='T_{bc}'/>는 관절각으로 구한다.
                    카메라 자세 <InlineMath math='T_{ad}'/>는 이미 안다. 손에 대한 물체의 자세는 변환을 차례로 곱하고
                    아래첨자를 소거하면 나온다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='T_{ce} = T_{bc}^{-1} T_{db}^{-1} T_{de}
= (T_{ad}T_{db}T_{bc})^{-1}\,T_{ad}T_{de}'/>
            </div>

            <T en={<h2>Rigid-Body Motions and Twists</h2>} ko={<h2>Rigid-Body Motion과 Twist</h2>}/>
            <T
                en={<p>
                    For rotations, <InlineMath math='R^{-1}\dot R'/> was the angular velocity. What is{" "}
                    <InlineMath math='T^{-1}\dot T'/>? Multiply the blocks:
                </p>}
                ko={<p>
                    회전에서는 <InlineMath math='R^{-1}\dot R'/>이 각속도였다.{" "}
                    <InlineMath math='T^{-1}\dot T'/>는 무엇일까? 블록끼리 곱하면 다음과 같다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='T^{-1}\dot T =
\begin{bmatrix} R^T & -R^Tp \\ 0 & 1 \end{bmatrix}
\begin{bmatrix} \dot R & \dot p \\ 0 & 0 \end{bmatrix} =
\begin{bmatrix} R^T\dot R & R^T\dot p \\ 0 & 0 \end{bmatrix} =
\begin{bmatrix} [\omega_b] & v_b \\ 0 & 0 \end{bmatrix} = [\mathcal{V}_b] \in \mathfrak{se}(3)'/>
            </div>
            <T
                en={<p>
                    The top-left block is the body angular velocity we already know, and{" "}
                    <InlineMath math='v_b = R^T\dot p'/> is the velocity of the frame origin expressed in{" "}
                    <InlineMath math='\{b\}'/>. Stacked, <InlineMath
                    math='\mathcal{V}_b = (\omega_b, v_b) \in \mathbb{R}^6'/> is the <strong>body
                    twist</strong>. The other order gives the <strong>spatial twist</strong>:
                </p>}
                ko={<p>
                    왼쪽 위 블록은 앞에서 본 물체 각속도이고, <InlineMath math='v_b = R^T\dot p'/>는 frame
                    원점의 속도를 <InlineMath math='\{b\}'/>로 표현한 것이다. 둘을 쌓은{" "}
                    <InlineMath math='\mathcal{V}_b = (\omega_b, v_b) \in \mathbb{R}^6'/>이{" "}
                    <strong>body twist</strong>다. 곱 순서를 바꾸면 <strong>spatial twist</strong>가 나온다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\dot TT^{-1} =
\begin{bmatrix} [\omega_s] & v_s \\ 0 & 0 \end{bmatrix} = [\mathcal{V}_s],
\qquad v_s = \dot p - \omega_s \times p = \dot p + \omega_s \times (-p)'/>
            </div>
            <T
                en={<p>
                    Note that <InlineMath math='v_s'/> is <em>not</em>{" "}
                    <InlineMath math='\dot p'/>. Imagine the moving body extended to fill all of space;{" "}
                    <InlineMath math='v_s'/> is the velocity of the body point <em>currently passing through
                    the <InlineMath math='\{s\}'/> origin</em>. In the planar demo below, a
                    planar twist with <InlineMath math='\omega \ne 0'/> is an instantaneous rotation about some center <InlineMath math='q'/>, and{" "}
                    <InlineMath math='v_s'/> is the red arrow at the origin:
                </p>}
                ko={<p>
                    <InlineMath math='v_s'/>는 <InlineMath math='\dot p'/>가{" "}
                    <em>아니라는</em> 점에 주의한다. 움직이는 물체를 공간 전체를 채울 만큼 키웠다고 상상하면,{" "}
                    <InlineMath math='v_s'/>는 <em>지금 <InlineMath math='\{s\}'/> 원점을 지나고 있는 물체
                    점</em>의 속도다. 아래 평면 데모에서 확인할 수 있다. <InlineMath math='\omega \ne 0'/>인 평면 twist는 어떤 중심{" "}
                    <InlineMath math='q'/> 둘레의 순간 회전이고, <InlineMath math='v_s'/>는 원점의 빨간
                    화살표다:
                </p>}
            />
            <PlanarTwistCenter/>
            <T
                en={<p>
                    The two representations are related by conjugation:{" "}
                    <InlineMath math='[\mathcal{V}_s] = T[\mathcal{V}_b]T^{-1}'/>. Expanding the blocks and
                    using <InlineMath math='R[\omega]R^T = [R\omega]'/> gives a{" "}
                    <InlineMath math='6\times 6'/> matrix, the <strong>adjoint representation</strong>:
                </p>}
                ko={<p>
                    두 표현 사이에는 conjugation 관계{" "}
                    <InlineMath math='[\mathcal{V}_s] = T[\mathcal{V}_b]T^{-1}'/>가 성립한다. 블록을 전개하고{" "}
                    <InlineMath math='R[\omega]R^T = [R\omega]'/>를 쓰면 결과가{" "}
                    <InlineMath math='6\times 6'/> 행렬 하나로 정리된다. 이것이 <strong>adjoint representation</strong>이다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\mathcal{V}_s = [\mathrm{Ad}_{T_{sb}}]\,\mathcal{V}_b,
\qquad [\mathrm{Ad}_T] = \begin{bmatrix} R & 0 \\ [p]R & R \end{bmatrix} \in \mathbb{R}^{6\times 6},
\qquad [\mathrm{Ad}_{T_1}][\mathrm{Ad}_{T_2}] = [\mathrm{Ad}_{T_1T_2}]'/>
            </div>
            <T
                en={<p>
                    <strong>Screws.</strong> Just as <InlineMath math='\omega = \hat\omega\dot\theta'/>, every
                    twist is a <strong>screw axis</strong> times a speed:{" "}
                    <InlineMath math='\mathcal{V} = \mathcal{S}\dot\theta'/>. Geometrically, a screw axis{" "}
                    <InlineMath math='\{q, \hat s, h\}'/> is a line through <InlineMath math='q'/> in direction{" "}
                    <InlineMath math='\hat s'/> with pitch <InlineMath math='h'/> (advance per radian), and
                    the twist of a rotation rate <InlineMath math='\dot\theta'/> about it is
                </p>}
                ko={<p>
                    <strong>Screw.</strong> <InlineMath math='\omega = \hat\omega\dot\theta'/>처럼 모든
                    twist는 <strong>screw axis</strong>에 속력을 곱한 것으로 쓸 수 있다:{" "}
                    <InlineMath math='\mathcal{V} = \mathcal{S}\dot\theta'/>. 기하적으로 screw axis는{" "}
                    <InlineMath math='\{q, \hat s, h\}'/>로 나타낸다. 점 <InlineMath math='q'/>를 지나고 방향이{" "}
                    <InlineMath math='\hat s'/>인 직선에 pitch <InlineMath math='h'/>(라디안당 전진량)를 더한 것이다. 이 축 둘레를 속력{" "}
                    <InlineMath math='\dot\theta'/>로 돌 때의 twist는 다음과 같다
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\mathcal{V} = \begin{bmatrix} \omega \\ v \end{bmatrix} =
\begin{bmatrix} \hat s\dot\theta \\ -\hat s\dot\theta \times q + h\hat s\dot\theta \end{bmatrix}'/>
            </div>
            <T
                en={<p>
                    The form <InlineMath math='\{q, \hat s, h\}'/> needs{" "}
                    <InlineMath math='h = \infty'/> for pure translations. Instead we define{" "}
                    <InlineMath math='\mathcal{S} = (\omega, v)'/> as a <em>normalized twist</em>: if{" "}
                    <InlineMath math='\omega \ne 0'/>, scale so <InlineMath math='\|\omega\| = 1'/>; if{" "}
                    <InlineMath math='\omega = 0'/>, scale so <InlineMath math='\|v\| = 1'/>. Below, a body moving with a constant
                    twist traces a helix around its screw axis:
                </p>}
                ko={<p>
                    <InlineMath math='\{q, \hat s, h\}'/> 표기에서는 순수 병진일 때{" "}
                    <InlineMath math='h = \infty'/>가 되어 불편하다. 그래서 <InlineMath math='\mathcal{S} = (\omega, v)'/>를{" "}
                    <em>정규화된 twist</em>로 정의한다. <InlineMath math='\omega \ne 0'/>이면{" "}
                    <InlineMath math='\|\omega\| = 1'/>로, <InlineMath math='\omega = 0'/>이면{" "}
                    <InlineMath math='\|v\| = 1'/>로 맞춘다. 아래에서 일정한 twist로 움직이는 물체는 screw axis를 감아 도는
                    나선을 그린다:
                </p>}
            />
            <ScrewMotion/>
            <T
                en={<p>
                    <strong>Exponential coordinates of rigid-body motions.</strong> The{" "}
                    <strong>Chasles–Mozzi theorem</strong> says every displacement is a screw motion about a
                    single fixed axis, so <InlineMath math='\mathcal{S}\theta \in \mathbb{R}^6'/> plays the
                    role <InlineMath math='\hat\omega\theta'/> played for rotations. Expanding{" "}
                    <InlineMath math='e^{[\mathcal{S}]\theta}'/> in series, the rotation block is Rodrigues'
                    formula and the translation block is{" "}
                    <InlineMath math='G(\theta)v'/>. The identity <InlineMath math='[\omega]^3 = -[\omega]'/> again
                    reduces the series to closed form:
                </p>}
                ko={<p>
                    <strong>Rigid-Body Motion의 Exponential Coordinates.</strong>{" "}
                    <strong>Chasles–Mozzi theorem</strong>에 따르면 모든 강체 이동은 고정된 screw axis 하나를 따르는
                    screw motion이다. 그래서 회전에서 <InlineMath math='\hat\omega\theta'/>가 하던
                    역할을 <InlineMath math='\mathcal{S}\theta \in \mathbb{R}^6'/>이 맡는다.{" "}
                    <InlineMath math='e^{[\mathcal{S}]\theta}'/>를 급수로 펼치면 회전 블록은 Rodrigues' formula가
                    되고 병진 블록은 <InlineMath math='G(\theta)v'/>가 된다. 여기서도{" "}
                    <InlineMath math='[\omega]^3 = -[\omega]'/>을 써서 급수를 유한한 식으로 정리한다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='e^{[\mathcal{S}]\theta} =
\begin{bmatrix} e^{[\omega]\theta} & G(\theta)v \\ 0 & 1 \end{bmatrix},
\qquad G(\theta) = I\theta + (1 - \cos\theta)[\omega] + (\theta - \sin\theta)[\omega]^2'/>
            </div>
            <T
                en={<p>
                    (For <InlineMath math='\omega = 0'/> this reduces to a pure translation,{" "}
                    <InlineMath math='T = (I, v\theta)'/>.) The matrix logarithm inverts this: find{" "}
                    <InlineMath math='\omega, \theta'/> from the <InlineMath math='SO(3)'/> log of{" "}
                    <InlineMath math='R'/> (if <InlineMath math='R = I'/>, it is a pure translation with{" "}
                    <InlineMath math='v = p/\|p\|,\ \theta = \|p\|'/>), then recover{" "}
                    <InlineMath math='v = G^{-1}(\theta)\,p'/> with
                </p>}
                ko={<p>
                    (<InlineMath math='\omega = 0'/>이면 순수 병진 <InlineMath math='T = (I, v\theta)'/>가
                    된다.) Matrix logarithm은 이 과정을 거꾸로 한다. 먼저 <InlineMath math='R'/>의{" "}
                    <InlineMath math='SO(3)'/> logarithm에서 <InlineMath math='\omega, \theta'/>를 얻는다.{" "}
                    <InlineMath math='R = I'/>면 순수 병진이므로{" "}
                    <InlineMath math='v = p/\|p\|,\ \theta = \|p\|'/>다. 그다음{" "}
                    <InlineMath math='v = G^{-1}(\theta)\,p'/>를 구한다:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='G^{-1}(\theta) = \frac{1}{\theta}I - \frac{1}{2}[\omega]
+ \left(\frac{1}{\theta} - \frac{1}{2}\cot\frac{\theta}{2}\right)[\omega]^2'/>
            </div>
            <T
                en={<p>
                    A planar example: frames <InlineMath math='\{b\}'/> at{" "}
                    <InlineMath math='(1, 2)'/> with heading 30° and <InlineMath math='\{c\}'/> at{" "}
                    <InlineMath math='(2, 1)'/> with heading 60° are joined by the screw motion{" "}
                    <InlineMath math='T_{sc} = e^{[\mathcal{S}]\theta}\,T_{sb}'/> with{" "}
                    <InlineMath math='\theta = 30^\circ'/> and{" "}
                    <InlineMath math='\mathcal{S} = (0, 0, 1,\; 3.37, -3.37, 0)'/>. This is a pure rotation (zero
                    pitch) about the axis through <InlineMath math='q = (3.37, 3.37)'/>, and it accounts for both the
                    change in heading and the change in position.
                </p>}
                ko={<p>
                    평면의 예는 다음과 같다. 위치 <InlineMath math='(1, 2)'/>, 방향 30°인 <InlineMath math='\{b\}'/>와
                    위치 <InlineMath math='(2, 1)'/>, 방향 60°인 <InlineMath math='\{c\}'/>는{" "}
                    <InlineMath math='\theta = 30^\circ'/>,{" "}
                    <InlineMath math='\mathcal{S} = (0, 0, 1,\; 3.37, -3.37, 0)'/>인 screw motion{" "}
                    <InlineMath math='T_{sc} = e^{[\mathcal{S}]\theta}\,T_{sb}'/>로 이어진다. 점{" "}
                    <InlineMath math='q = (3.37, 3.37)'/>을 지나는 축 둘레의 순수 회전(pitch 0)이며, 이 회전 하나로
                    방향과 위치가 함께 바뀐다.
                </p>}
            />

            <T en={<h2>Wrenches</h2>} ko={<h2>Wrench</h2>}/>
            <T
                en={<p>
                    Push the handle of a wrench (spanner), and the bolt at the pivot feels both your push and a twist.
                    The farther from the bolt you push with the same force, the stronger the twist. So a
                    force <InlineMath math='f'/> alone does not describe its effect on a
                    rigid body; <em>where</em> it acts also matters. Instead of carrying the application
                    point around, we record its turning effect about the frame origin, the{" "}
                    <strong>moment</strong> <InlineMath math='m = r \times f'/>, and package the two as the{" "}
                    <strong>wrench</strong> <InlineMath math='\mathcal{F} = (m, f) \in \mathbb{R}^6'/>. The
                    pair captures the full effect on the rigid body: sliding the application point
                    along the force's <em>line of action</em> changes neither <InlineMath math='f'/> nor{" "}
                    <InlineMath math='m'/>. The magnitude is <InlineMath math='|m| = |f| \cdot d'/>, with{" "}
                    <InlineMath math='d'/> the distance from the origin to that line. Try it:
                </p>}
                ko={<p>
                    스패너 손잡이를 밀면 볼트에는 미는 힘과 모멘트가 함께 걸린다. 같은 힘이라도
                    볼트에서 먼 곳을 밀수록 모멘트가 커진다. 즉 힘 <InlineMath math='f'/>만으로는
                    강체에 미치는 효과를 다 나타낼 수 없고, <em>어디에</em> 작용하는지도 알아야 한다. 이때 작용점을 직접
                    적는 대신 원점에 대한 회전 효과인 <strong>모멘트</strong>{" "}
                    <InlineMath math='m = r \times f'/>를 쓴다. 모멘트와 힘을 묶은 것이 <strong>wrench</strong>{" "}
                    <InlineMath math='\mathcal{F} = (m, f) \in \mathbb{R}^6'/>이다. 강체에 미치는 효과는 이 둘로 모두
                    나타난다. 작용점을 힘의 <em>line of action</em>을 따라 옮겨도{" "}
                    <InlineMath math='f'/>와 <InlineMath math='m'/>은 변하지 않는다. 크기는{" "}
                    <InlineMath math='|m| = |f| \cdot d'/>이고, <InlineMath math='d'/>는 원점에서 line of action까지의
                    거리다. 아래 그림에서 확인할 수 있다:
                </p>}
            />
            <WrenchIntuition/>
            <T
                en={<p>
                    Wrenches expressed in the same frame add. A wrench with{" "}
                    <InlineMath math='f = 0'/> is a <em>pure moment</em>: it turns the body with no net push, like
                    turning a screwdriver between your fingertips.
                </p>}
                ko={<p>
                    같은 frame에서 표현한 wrench끼리는 그대로 더할 수 있다. <InlineMath math='f = 0'/>인 wrench는{" "}
                    <em>pure moment</em>다. 손끝으로 드라이버를 돌릴 때처럼 알짜힘 없이 모멘트만 작용한다.
                </p>}
            />
            <T
                en={<p>
                    The rule for changing a wrench's frame follows from the fact that{" "}
                    <strong>power is frame-independent</strong> (a change of coordinates cannot create
                    energy). Power is <InlineMath math='\mathcal{V}^T\mathcal{F}'/>, so with{" "}
                    <InlineMath math='\mathcal{V}_a = [\mathrm{Ad}_{T_{ab}}]\mathcal{V}_b'/>:
                </p>}
                ko={<p>
                    wrench의 frame을 바꾸는 식은 <strong>power가 frame과
                    무관하다</strong>는 사실에서 나온다. 좌표를 바꾼다고 에너지가 생기지는 않기 때문이다. power는{" "}
                    <InlineMath math='\mathcal{V}^T\mathcal{F}'/>이므로,{" "}
                    <InlineMath math='\mathcal{V}_a = [\mathrm{Ad}_{T_{ab}}]\mathcal{V}_b'/>를 대입하면:
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\mathcal{V}_b^T\mathcal{F}_b = \mathcal{V}_a^T\mathcal{F}_a
= \big([\mathrm{Ad}_{T_{ab}}]\mathcal{V}_b\big)^T\mathcal{F}_a
= \mathcal{V}_b^T[\mathrm{Ad}_{T_{ab}}]^T\mathcal{F}_a
\quad\Longrightarrow\quad
\mathcal{F}_b = [\mathrm{Ad}_{T_{ab}}]^T\mathcal{F}_a'/>
            </div>
            <T
                en={<p>
                    Note the direction of the subscripts: the <em>transpose</em> of the adjoint that carries
                    twists from <InlineMath math='\{b\}'/> to <InlineMath math='\{a\}'/> carries wrenches the
                    other way. Compare holding a dumbbell at your chest and at arm's length. Its weight is the
                    same (same <InlineMath math='f'/>), yet your shoulder works much harder because
                    the <em>moment</em> grows with distance. A force–torque sensor at a robot's wrist
                    measures the same effect. Below, the sensor <InlineMath math='\{f\}'/> holds
                    a hand and an apple. Increase <InlineMath math='L_2'/> and the force
                    bar stays fixed while the moment bar grows. The sensor reading is the sum of the gravity wrenches,
                    each moved into the sensor frame by <InlineMath math='[\mathrm{Ad}]^T'/>:
                </p>}
                ko={<p>
                    아래첨자의 방향에 주의한다. twist를 <InlineMath math='\{b\}'/>에서{" "}
                    <InlineMath math='\{a\}'/>로 보내는 adjoint의 <em>전치</em>가 wrench는 반대 방향으로
                    보낸다. 아령을 가슴에 붙여 들 때와 팔을 쭉
                    뻗어 들 때를 비교하면, 아령의 무게는 같은데(같은 <InlineMath math='f'/>) 팔을 뻗으면 어깨가 훨씬 힘들다.{" "}
                    <em>모멘트</em>가 거리에 따라 커지기 때문이다. 로봇 손목의 force–torque
                    sensor에서도 마찬가지다. 아래에서는 센서 <InlineMath math='\{f\}'/>가 손과 사과를 들고 있다.{" "}
                    <InlineMath math='L_2'/>를 늘리면 힘 막대는 그대로이고 모멘트 막대만
                    커진다. 센서가 읽는 값은 각 중력 wrench를 <InlineMath math='[\mathrm{Ad}]^T'/>로 센서
                    frame에 옮겨 더한 것이다:
                </p>}
            />
            <WrenchBalance/>
        </>
    )
}

export default Chapter3
