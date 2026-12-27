import {InlineMath} from "../../components/math/Tex";
import CSpacePreview2R from "../../components/pages/chapter1/CSpacePreview2R";
import OpenVsClosedChain from "../../components/pages/chapter1/OpenVsClosedChain";
import {T, useTr} from "../../libs/i18n";
import {useChapterNav} from "../../libs/nav";
import {CHAPTER_BLURBS} from "./roadmap";

// 챕터 카드 데이터는 홈과 공유한다. 1장 자신은 제외.
const ROADMAP = CHAPTER_BLURBS.filter((c) => c.n >= 2);


const Chapter1 = () => {
    const {go} = useChapterNav();
    const t = useTr();
    return (
        <>
            <T
                en={<p>
                    These notes are about the <strong>mechanics</strong>, <strong>planning</strong>, and{" "}
                    <strong>control</strong> of robot mechanisms: robot arms, wheeled vehicles, and arms
                    mounted on wheeled vehicles. Robotics also draws on artificial intelligence and computer
                    perception, but the essential feature of a robot is that it <em>moves in the physical
                    world</em>, and that is what these notes focus on. This chapter previews the ideas the
                    following chapters build on.
                </p>}
                ko={<p>
                    이 노트는 로봇 메커니즘의 <strong>mechanics</strong>, <strong>planning</strong>,{" "}
                    <strong>제어(control)</strong>를 다룬다. 로봇 팔, 바퀴 달린 mobile platform, 그리고 그
                    위에 장착한 로봇 팔이 모두 여기에 속한다. 로보틱스는 인공지능과 computer perception도 활용하지만,
                    이 노트는 <em>물리 세계 안에서 움직이는</em> 로봇의 성질에 집중한다. 이
                    장에서는 이후 장들의 바탕이 되는 개념을 소개한다.
                </p>}
            />

            <T en={<h2>What Is a Robot?</h2>} ko={<h2>로봇이란 무엇인가?</h2>}/>
            <T
                en={<p>
                    A robot mechanism is built from rigid bodies, called <strong>links</strong>, connected by{" "}
                    <strong>joints</strong> so that relative motion between adjacent links is possible.{" "}
                    <strong>Actuators</strong> (typically electric motors) drive the joints, causing the robot to
                    move and to exert forces.
                </p>}
                ko={<p>
                    로봇 메커니즘은 <strong>링크</strong>라 불리는 강체들을 <strong>관절</strong>로 연결한 것으로, 인접한
                    링크끼리 상대 운동을 할 수 있다. <strong>actuator</strong>(보통 전기 모터)가 관절을
                    구동하면 로봇이 움직이고 힘을 낸다.
                </p>}
            />
            <T
                en={<p>
                    The links may be arranged in a serial <strong>open chain</strong> (the familiar robot arm,
                    where every joint is actuated), or they may form <strong>closed loops</strong>, as in
                    the Stewart–Gough platform used in flight simulators. In a closed loop only a subset of the
                    joints is actuated. The rest are <strong>passive</strong>, and their motion follows from the
                    requirement that every loop stay closed. In the figure below, the serial arm's three
                    joints move independently, while the four-bar loop on the right is driven by its
                    one actuated crank.
                </p>}
                ko={<p>
                    링크를 직렬로 이으면 <strong>open chain</strong>이 된다. 모든 관절이 구동되는
                    익숙한 로봇 팔이 이 형태다. 비행 시뮬레이터에 쓰이는 Stewart–Gough 플랫폼처럼 링크가{" "}
                    <strong>closed loop</strong>를 이룰 수도 있다. closed loop에서는 일부 관절만 구동되고 나머지는{" "}
                    <strong>passive</strong> 관절이다. passive 관절의 움직임은 모든 루프가 닫혀 있어야 한다는
                    조건에서 정해진다. 아래 그림은 두 구조를 비교한다. serial 팔의 세 관절은 제각기 독립적으로 움직이지만, 오른쪽 four-bar
                    linkage 루프에서는 구동되는 crank 하나가 전체 운동을 정한다.
                </p>}
            />
            <OpenVsClosedChain/>
            <T
                en={<p>
                    Real links flex, and real joints have elasticity, backlash, friction, and hysteresis.
                    These notes ignore those effects and treat every link as a perfect{" "}
                    <strong>rigid body</strong>. The geometry of the coming chapters rests on this assumption.
                </p>}
                ko={<p>
                    실제 링크는 휘고, 실제 관절에는 탄성·backlash·마찰·hysteresis가 있다. 이 노트에서는
                    그런 효과를 무시하고 모든 링크를 완벽한 <strong>강체</strong>로 취급한다. 이후 장들의 기하학은
                    모두 이 가정을 전제로 한다.
                </p>}
            />

            <T en={<h2>Actuators, Transmissions, and Sensors</h2>} ko={<h2>Actuator, Transmission, 센서</h2>}/>
            <T
                en={<p>
                    Here is a quick look at the hardware behind the theory. Joints are moved by{" "}
                    <strong>actuators</strong>: most often DC or AC electric motors, but also stepper motors,
                    pneumatic or hydraulic cylinders, and shape-memory alloys. An ideal motor would be light,
                    spin slowly (hundreds of RPM), and produce large torque; real motors do the opposite, so a{" "}
                    <strong>transmission</strong> (gears, cable drives, belts and pulleys) provides speed
                    reduction and torque amplification. A good transmission has little slippage and little{" "}
                    <strong>backlash</strong> (the free play at the output when the input is held still).
                </p>}
                ko={<p>
                    관절은 <strong>actuator</strong>가 움직인다. 대개 DC·AC
                    전기 모터이고, stepper motor, 공압·유압 실린더, shape memory alloy도 쓰인다. 이상적인 모터라면 가볍고,
                    천천히 돌고(수백 RPM), 큰 토크를 내야 한다. 실제 모터는 그 반대라서{" "}
                    <strong>transmission</strong>(기어, 케이블 드라이브, 벨트·풀리)이 감속과 토크 증폭을 맡는다.
                    좋은 transmission은 미끄러짐과 <strong>backlash</strong>(입력을 고정했을 때 출력단에 남는 회전 여유)가
                    작아야 한다.
                </p>}
            />
            <T
                en={<p>
                    To be controlled, a robot must also sense its own motion: <strong>encoders</strong>,
                    potentiometers, or resolvers measure displacement at each revolute or prismatic joint, and
                    tachometers measure velocity. Force–torque sensors read the loads at the joints or at the
                    end-effector, while cameras, RGB-D sensors, and laser range finders localize the robot and
                    the objects around it.
                </p>}
                ko={<p>
                    제어를 하려면 로봇이 자신의 움직임을 감지해야 한다. 각 revolute·prismatic 관절의
                    변위는 <strong>encoder</strong>·potentiometer·resolver가, 속도는 tachometer가 측정한다. force–torque sensor는
                    관절이나 end-effector에 걸리는 하중을 읽고, 카메라·RGB-D 센서·laser range finder는 로봇과 주변
                    물체의 위치를 파악한다.
                </p>}
            />

            <T en={<h2>Configuration and Degrees of Freedom</h2>} ko={<h2>Configuration과 DoF</h2>}/>
            <T
                en={<p>
                    The <strong>configuration</strong> of a robot is a specification of the position of{" "}
                    <em>every one of its points</em>. For rigid bodies a few numbers are enough: a body
                    confined to the plane needs three <InlineMath math='(x, y, \theta)'/>, and a body in space
                    needs six (three for position, three for orientation).
                </p>}
                ko={<p>
                    로봇의 <strong>configuration</strong>은 로봇의 <em>모든 점</em>의 위치를 지정하는 것이다.
                    강체라면 숫자 몇 개로 충분하다. 평면 위의 강체는 세 개{" "}
                    <InlineMath math='(x, y, \theta)'/>, 공간 안의 강체는 여섯 개(위치 셋, 방향 셋)면 된다.
                </p>}
            />
            <T
                en={<p>
                    The minimum number of coordinates needed is the number of{" "}
                    <strong>degrees of freedom</strong> (DOF), and the set of all configurations is the{" "}
                    <strong>configuration space</strong> (C-space); the DOF is its dimension. For the 2R arm
                    below, two joint angles determine every point of both links, so the C-space is
                    two-dimensional: the square of all pairs <InlineMath math='(\theta_1, \theta_2)'/>. Each axis
                    is a circle (<InlineMath math='\pm 180^\circ'/> are the same angle), so the
                    square's opposite edges are glued together and the C-space is a <strong>torus</strong>.
                    C-spaces have a <em>shape</em> as well as a dimension.
                </p>}
                ko={<p>
                    필요한 좌표의 최소 개수가 <strong>DoF</strong>(degrees of freedom)다. 모든 configuration의 집합은{" "}
                    <strong>configuration space</strong>(C-space)이고, 그 차원이 DoF다. 아래 2R 팔에서는
                    관절각 두 개가 두 링크의 모든 점을 결정하므로 C-space가 2차원이고, 모든 쌍{" "}
                    <InlineMath math='(\theta_1, \theta_2)'/>의 정사각형으로 그릴 수 있다. 각 축은 사실 원이므로
                    (<InlineMath math='\pm 180^\circ'/>는 같은 각) 정사각형의 마주보는 변은 서로 이어진다.
                    즉 C-space는 <strong>torus</strong>다. C-space에는 차원뿐 아니라 <em>모양</em>도 있다.
                </p>}
            />
            <CSpacePreview2R/>
            <T
                en={<p>
                    A robot's DOF is the sum of its links' freedoms minus the constraints imposed by its joints.
                    For an open chain of one-DOF joints this is the number of joints. For closed chains the loop
                    constraints remove freedoms: the four-bar above has four joints but only one DOF.
                    The next chapter makes this count precise.
                </p>}
                ko={<p>
                    로봇의 DoF는 링크들이 가진 DoF의 합에서 관절이 거는 제약의 수를 뺀 값이다. 1-DoF
                    관절로 이루어진 open chain이라면 관절 수와 같다. closed chain에서는 loop-closure constraint 때문에 DoF가
                    줄어든다. 위 four-bar linkage는 관절이 넷이지만 DoF는 하나다. 다음 장에서 이 계산을 엄밀하게
                    정리한다.
                </p>}
            />

            <T en={<h2>Chapter Roadmap</h2>} ko={<h2>챕터 로드맵</h2>}/>
            <T
                en={<p>
                    The notes run in order. Chapters 2 and 3 lay the foundations
                    (configurations and rigid-body motions), Chapters 4–7 build kinematics on top of them,
                    Chapter 8 adds dynamics, Chapter 9 turns motions into executable trajectories, and
                    Chapters 10–13 cover planning, control, manipulation, and mobile robots. Click a
                    card to open that chapter.
                </p>}
                ko={<p>
                    장은 순서대로 이어진다. 2·3장에서 기초(configuration과 rigid-body motion)를 다루고,
                    4–7장에서 kinematics를 다룬다. 8장은 dynamics, 9장은 움직임을 실행 가능한
                    trajectory로 바꾸는 방법, 10–13장은 motion planning·제어·manipulation·mobile robot을 다룬다.
                    카드를 누르면 해당 장으로 이동한다.
                </p>}
            />
            <div className="card-grid">
                {ROADMAP.map(({n, title, blurb}) => (
                    <div key={n} className="doc-card clickable" role="button" tabIndex={0}
                         onClick={() => go(n)}
                         onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && go(n)}>
                        <div className="dc-head">
                            <span className="dc-num">{n}</span>
                            <span className="dc-title">{t(title.en, title.ko)}</span>
                        </div>
                        <p className="text-sm text-muted m-0">{t(blurb.en, blurb.ko)}</p>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Chapter1
