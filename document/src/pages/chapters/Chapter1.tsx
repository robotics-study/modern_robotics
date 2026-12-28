import {BlockMath, InlineMath} from "../../components/math/Tex";
import {Example} from "../../components/math/Statement";
import Terms, {Term} from "../../components/math/Terms";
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
                    The two structures trade properties against each other. In an open chain each link carries every
                    link and motor beyond it, so the errors and the flexibility of the joints add up along the chain,
                    while the reach is large and the position of the hand follows directly from the joint angles. In a
                    closed chain the load is shared by several legs and the motors can stay on the base, which gives
                    stiffness and low moving mass, at the price of a smaller workspace and of positions that must be
                    found by solving the loop equations. Chapters 4 to 6 treat open chains and Chapter 7 treats closed
                    ones.
                </p>}
                ko={<p>
                    두 구조의 장단점은 서로 반대다. open chain에서는 각 링크가 그 바깥쪽의 링크와 모터를 모두 떠받친다.
                    그래서 관절의 오차와 유연성이 체인을 따라 누적되지만, 도달 범위가 넓고 손의 위치를 관절각에서 바로
                    계산할 수 있다. closed chain에서는 여러 다리가 하중을 나누어 받고 모터를 base에 둘 수 있어 강성이
                    높고 움직이는 질량이 작다. 대신 workspace가 좁고, 위치를 구하려면 루프 방정식을 풀어야 한다. 4~6장은
                    open chain을, 7장은 closed chain을 다룬다.
                </p>}
            />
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
            <T
                en={<p>
                    The assumption has a precise content. A body is rigid when the distance between every pair of its
                    points stays constant during any motion. The position of infinitely many points is then fixed by a
                    finite set of numbers, which is what makes a finite-dimensional configuration, and with it the
                    matrices of Chapter 3, possible. A flexible link would need a deformation field in addition.
                </p>}
                ko={<p>
                    이 가정의 내용은 분명하다. 물체의 어떤 두 점을 골라도 그 사이의 거리가 운동 내내 일정하면 그 물체는
                    강체다. 그러면 무한히 많은 점의 위치가 유한개의 수로 정해진다. configuration을 유한 차원으로 다룰 수
                    있고 3장의 행렬로 표현할 수 있는 것은 이 때문이다. 링크가 휜다면 변형을 나타내는 함수가 추가로
                    필요하다.
                </p>}
            />
            <Example title={<T en={<>when the rigid-body assumption is good enough</>} ko={<>강체 가정이 충분한 경우와 부족한 경우</>}/>}>
                <T
                    en={<p>
                        An aluminium tube of length <InlineMath math='L = 0.5\ \mathrm{m}'/>, outer diameter 80 mm and inner
                        diameter 70 mm carries a transverse force <InlineMath math='F = 50\ \mathrm{N}'/> at its tip.
                        Treated as a cantilever beam, its tip deflects by
                    </p>}
                    ko={<p>
                        길이 <InlineMath math='L = 0.5\ \mathrm{m}'/>, 바깥지름 80 mm, 안지름 70 mm인 알루미늄 관의 끝에
                        축과 수직인 힘 <InlineMath math='F = 50\ \mathrm{N}'/>이 걸린다. cantilever beam으로 보면 끝의
                        처짐은 다음과 같다.
                    </p>}
                />
                <div className="overflow-x-auto">
                    <BlockMath math='\delta = \frac{F L^3}{3 E I}, \qquad I = \frac{\pi}{64}\big(D^4 - d^4\big) = 8.32\times 10^{-7}\ \mathrm{m^4} \quad\Longrightarrow\quad \delta \approx 0.036\ \mathrm{mm}'/>
                </div>
                <Terms>
                    <Term math='\delta'
                          en={<>new term: deflection of the tip, perpendicular to the tube</>}
                          ko={<>새로 추가된 항. 관에 수직인 방향으로 끝이 처진 거리</>}/>
                    <Term math='F, L'
                          en={<>new term: tip force and tube length</>}
                          ko={<>새로 추가된 항. 끝에 걸린 힘과 관의 길이</>}/>
                    <Term math='E'
                          en={<>new term: Young's modulus, 69 GPa for aluminium</>}
                          ko={<>새로 추가된 항. Young's modulus. 알루미늄은 69 GPa</>}/>
                    <Term math='I'
                          en={<>new term: second moment of area of the cross-section</>}
                          ko={<>새로 추가된 항. 단면의 second moment of area</>}/>
                    <Term math='D, d'
                          en={<>new term: outer and inner diameter</>}
                          ko={<>새로 추가된 항. 바깥지름과 안지름</>}/>
                </Terms>
                <T
                    en={<p>
                        The link is rigid for most purposes. The joint is a different matter. If a gearbox has a torsional
                        stiffness of <InlineMath math='10^4\ \mathrm{N\,m/rad}'/> and transmits 50 N·m, it winds up by{" "}
                        <InlineMath math='50/10^4 = 5\ \mathrm{mrad}'/>, and a tip 1 m away moves by 5 mm. An encoder on the
                        motor side does not see this error. When millimetre accuracy under load is required, joint
                        elasticity has to be modelled or measured, and the rigid model of these notes is only the first
                        approximation.
                    </p>}
                    ko={<p>
                        링크는 대부분의 용도에서 강체로 보아도 된다. 관절은 사정이 다르다. 비틀림 강성이{" "}
                        <InlineMath math='10^4\ \mathrm{N\,m/rad}'/>인 감속기가 50 N·m를 전달하면{" "}
                        <InlineMath math='50/10^4 = 5\ \mathrm{mrad}'/>만큼 비틀리고, 1 m 떨어진 끝은 5 mm 움직인다. 모터 쪽
                        encoder는 이 오차를 측정하지 못한다. 하중이 걸린 상태에서 mm 수준의 정확도가 필요하면 관절 탄성을
                        모델에 넣거나 직접 측정해야 하며, 이 노트의 강체 모델은 1차 근사가 된다.
                    </p>}
                />
            </Example>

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
                    The effect of a gearbox follows from two facts: the gear teeth do not slip, and power is not
                    created. Let the motor turn <InlineMath math='G'/> times for each turn of the joint.
                </p>}
                ko={<p>
                    감속기의 효과는 두 가지 사실에서 나온다. 기어 이는 미끄러지지 않고, power는 새로 생기지 않는다.
                    관절이 한 바퀴 도는 동안 모터가 <InlineMath math='G'/>바퀴 돈다고 한다.
                </p>}
            />
            <div className="overflow-x-auto">
                <BlockMath math='\begin{gathered} \omega_{\mathrm{joint}} = \frac{\omega_{\mathrm{motor}}}{G}, \qquad \tau_{\mathrm{joint}}\,\omega_{\mathrm{joint}} = \eta\,\tau_{\mathrm{motor}}\,\omega_{\mathrm{motor}} \;\Rightarrow\; \tau_{\mathrm{joint}} = \eta\, G\,\tau_{\mathrm{motor}} \\[6pt] \tfrac12 I_{\mathrm{rotor}}\,\omega_{\mathrm{motor}}^2 = \tfrac12\big(G^2 I_{\mathrm{rotor}}\big)\,\omega_{\mathrm{joint}}^2 \end{gathered}'/>
            </div>
            <Terms>
                <Term math='G'
                      en={<>new term: gear ratio, motor turns per joint turn</>}
                      ko={<>새로 추가된 항. gear ratio. 관절이 한 바퀴 돌 때 모터가 도는 횟수</>}/>
                <Term math='\omega_{\mathrm{motor}}, \omega_{\mathrm{joint}}'
                      en={<>new term: angular speed before and after the gearbox</>}
                      ko={<>새로 추가된 항. 감속기 입력 쪽과 출력 쪽의 각속도</>}/>
                <Term math='\tau_{\mathrm{motor}}, \tau_{\mathrm{joint}}'
                      en={<>new term: torque before and after the gearbox</>}
                      ko={<>새로 추가된 항. 감속기 입력 쪽과 출력 쪽의 토크</>}/>
                <Term math='\eta'
                      en={<>new term: efficiency of the gearbox, at most 1</>}
                      ko={<>새로 추가된 항. 감속기의 효율. 1 이하</>}/>
                <Term math='I_{\mathrm{rotor}}'
                      en={<>new term: inertia of the motor's rotor about its own axis</>}
                      ko={<>새로 추가된 항. 모터 rotor의 자기 축에 대한 관성</>}/>
                <Term math='G^2 I_{\mathrm{rotor}}'
                      en={<>new term: reflected inertia, the rotor inertia as felt at the joint</>}
                      ko={<>새로 추가된 항. reflected inertia. 관절에서 느끼는 rotor 관성</>}/>
            </Terms>
            <T
                en={<p>
                    Speed falls by <InlineMath math='G'/> and torque grows by <InlineMath math='G'/>, but the inertia of
                    the rotor grows by <InlineMath math='G^2'/>, because the rotor's speed enters the kinetic energy
                    squared.
                </p>}
                ko={<p>
                    속도는 <InlineMath math='G'/>배 줄고 토크는 <InlineMath math='G'/>배 늘지만, rotor의 관성은{" "}
                    <InlineMath math='G^2'/>배가 된다. 운동 에너지에 rotor의 속도가 제곱으로 들어가기 때문이다.
                </p>}
            />
            <Example title={<T en={<>one geared joint</>} ko={<>감속기를 단 관절 하나</>}/>}>
                <T
                    en={<p>
                        A motor runs at 3000 rpm with 0.3 N·m and has{" "}
                        <InlineMath math='I_{\mathrm{rotor}} = 5\times10^{-5}\ \mathrm{kg\,m^2}'/>. The gearbox has{" "}
                        <InlineMath math='G = 100'/> and <InlineMath math='\eta = 0.8'/>. The joint drives a uniform link of
                        mass 2 kg and length 0.5 m, whose inertia about the joint is{" "}
                        <InlineMath math='I_{\mathrm{link}} = mL^2/3 = 0.167\ \mathrm{kg\,m^2}'/>.
                    </p>}
                    ko={<p>
                        모터는 3000 rpm에서 0.3 N·m를 내고{" "}
                        <InlineMath math='I_{\mathrm{rotor}} = 5\times10^{-5}\ \mathrm{kg\,m^2}'/>이다. 감속기는{" "}
                        <InlineMath math='G = 100'/>, <InlineMath math='\eta = 0.8'/>이다. 관절에는 질량 2 kg, 길이 0.5 m의
                        균일한 링크가 달려 있고, 관절 축에 대한 관성은{" "}
                        <InlineMath math='I_{\mathrm{link}} = mL^2/3 = 0.167\ \mathrm{kg\,m^2}'/>이다.
                    </p>}
                />
                <T
                    en={<ul className="list-disc pl-6 space-y-1">
                        <li>
                            Speed at the joint: <InlineMath math='3000/100 = 30'/> rpm, or 3.14 rad/s.
                        </li>
                        <li>
                            Torque at the joint: <InlineMath math='0.8 \cdot 100 \cdot 0.3 = 24'/> N·m.
                        </li>
                        <li>
                            Reflected inertia: <InlineMath math='100^2 \cdot 5\times10^{-5} = 0.5\ \mathrm{kg\,m^2}'/>,
                            three times the inertia of the link itself.
                        </li>
                    </ul>}
                    ko={<ul className="list-disc pl-6 space-y-1">
                        <li>
                            관절 속도: <InlineMath math='3000/100 = 30'/> rpm, 즉 3.14 rad/s.
                        </li>
                        <li>
                            관절 토크: <InlineMath math='0.8 \cdot 100 \cdot 0.3 = 24'/> N·m.
                        </li>
                        <li>
                            Reflected inertia: <InlineMath math='100^2 \cdot 5\times10^{-5} = 0.5\ \mathrm{kg\,m^2}'/>. 링크
                            자체의 관성의 세 배다.
                        </li>
                    </ul>}
                />
                <T
                    en={<p>
                        A motor that is negligible by mass therefore dominates the inertia of the joint. Ignoring losses and
                        gravity, the acceleration is{" "}
                        <InlineMath math='\alpha(G) = G\tau_{\mathrm{motor}}/(I_{\mathrm{link}} + G^2 I_{\mathrm{rotor}})'/>.
                        Setting <InlineMath math='d\alpha/dG = 0'/> gives{" "}
                        <InlineMath math='I_{\mathrm{link}} = G^2 I_{\mathrm{rotor}}'/>, hence{" "}
                        <InlineMath math='G^* = \sqrt{I_{\mathrm{link}}/I_{\mathrm{rotor}}} = 57.7'/>. The acceleration is
                        52.0 rad/s² at <InlineMath math='G^*'/> and 45 rad/s² at <InlineMath math='G = 100'/>. The larger
                        ratio gives up acceleration for static torque. Chapter 8 returns to this in the full equations of
                        motion.
                    </p>}
                    ko={<p>
                        질량으로는 무시할 만한 모터가 관절의 관성 대부분을 차지한다. 손실과 중력을 무시하면 가속도는{" "}
                        <InlineMath math='\alpha(G) = G\tau_{\mathrm{motor}}/(I_{\mathrm{link}} + G^2 I_{\mathrm{rotor}})'/>이다.{" "}
                        <InlineMath math='d\alpha/dG = 0'/>으로 놓으면{" "}
                        <InlineMath math='I_{\mathrm{link}} = G^2 I_{\mathrm{rotor}}'/>이고, 따라서{" "}
                        <InlineMath math='G^* = \sqrt{I_{\mathrm{link}}/I_{\mathrm{rotor}}} = 57.7'/>이다. 가속도는{" "}
                        <InlineMath math='G^*'/>에서 52.0 rad/s², <InlineMath math='G = 100'/>에서 45 rad/s²다. 큰 gear
                        ratio는 가속도를 줄이는 대신 정적 토크를 늘린다. 8장에서 전체 운동 방정식과 함께 다시 다룬다.
                    </p>}
                />
            </Example>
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
            <T
                en={<p>
                    Where a sensor is mounted matters as much as its resolution. An encoder with 8192 counts per turn
                    resolves <InlineMath math='0.044^\circ'/>. On the motor side of a 100:1 gearbox this becomes{" "}
                    <InlineMath math='0.00044^\circ'/> at the joint, or 8 µm at a tip 1 m away. A backlash of only{" "}
                    <InlineMath math='0.05^\circ'/> in the same gearbox moves that tip by 0.87 mm without any change of
                    the encoder reading. Robots that need absolute accuracy therefore carry a second encoder on the
                    output side, and torque sensing joints measure the deflection between the two.
                </p>}
                ko={<p>
                    센서는 분해능만큼이나 어디에 다는지가 중요하다. 한 바퀴에 8192 count를 내는 encoder의 분해능은{" "}
                    <InlineMath math='0.044^\circ'/>다. 이를 100:1 감속기의 모터 쪽에 달면 관절에서는{" "}
                    <InlineMath math='0.00044^\circ'/>가 되고, 1 m 떨어진 끝에서는 8 µm에 해당한다. 그런데 같은 감속기에
                    backlash가 <InlineMath math='0.05^\circ'/>만 있어도 encoder 값이 변하지 않은 채 끝이 0.87 mm
                    움직인다. 그래서 절대 정확도가 필요한 로봇은 출력 쪽에 encoder를 하나 더 달고, 두 encoder 값의
                    차이를 관절 토크 측정에 쓰기도 한다.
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
                    <strong>degrees of freedom</strong> (DoF), and the set of all configurations is the{" "}
                    <strong>configuration space</strong> (C-space); the DoF is its dimension. For the 2R arm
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
                    A robot's DoF is the sum of its links' freedoms minus the constraints imposed by its joints.
                    For an open chain of one-DoF joints this is the number of joints. For closed chains the loop
                    constraints remove freedoms: the four-bar above has four joints but only one DoF.
                    The next chapter makes this count precise.
                </p>}
                ko={<p>
                    로봇의 DoF는 링크들이 가진 DoF의 합에서 관절이 거는 제약의 수를 뺀 값이다. 1-DoF
                    관절로 이루어진 open chain이라면 관절 수와 같다. closed chain에서는 loop-closure constraint 때문에 DoF가
                    줄어든다. 위 four-bar linkage는 관절이 넷이지만 DoF는 하나다. 다음 장에서 이 계산을 엄밀하게
                    정리한다.
                </p>}
            />
            <T
                en={<p>
                    The table applies the count to several mechanisms. The joints are all revolute with one DoF. In the
                    plane each moving link has three freedoms and each revolute joint removes two, and in space each has
                    six and each revolute joint removes five.
                </p>}
                ko={<p>
                    아래 표는 여러 메커니즘에 이 계산을 적용한 것이다. 관절은 모두 1-DoF revolute 관절이다. 평면에서는
                    움직이는 링크마다 DoF가 셋이고 revolute 관절 하나가 둘을 없앤다. 공간에서는 링크마다 여섯이고 관절
                    하나가 다섯을 없앤다.
                </p>}
            />
            <div className="overflow-x-auto">
                <table className="table-center text-sm">
                    <thead>
                        <tr className="border-b border-border text-muted">
                            <th className="px-3 py-1.5"><T en={<>Mechanism</>} ko={<>메커니즘</>}/></th>
                            <th className="px-3 py-1.5"><T en={<>Moving links</>} ko={<>움직이는 링크</>}/></th>
                            <th className="px-3 py-1.5"><T en={<>Joints</>} ko={<>관절</>}/></th>
                            <th className="px-3 py-1.5"><T en={<>Count</>} ko={<>계산</>}/></th>
                            <th className="px-3 py-1.5">DoF</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><T en={<>door</>} ko={<>문</>}/></td>
                            <td className="px-3 py-1.5">1</td>
                            <td className="px-3 py-1.5">1</td>
                            <td className="px-3 py-1.5"><InlineMath math='6 - 5'/></td>
                            <td className="px-3 py-1.5">1</td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><T en={<>planar 2R arm</>} ko={<>평면 2R 팔</>}/></td>
                            <td className="px-3 py-1.5">2</td>
                            <td className="px-3 py-1.5">2</td>
                            <td className="px-3 py-1.5"><InlineMath math='2\cdot 3 - 2\cdot 2'/></td>
                            <td className="px-3 py-1.5">2</td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><T en={<>four-bar linkage</>} ko={<>four-bar linkage</>}/></td>
                            <td className="px-3 py-1.5">3</td>
                            <td className="px-3 py-1.5">4</td>
                            <td className="px-3 py-1.5"><InlineMath math='3\cdot 3 - 4\cdot 2'/></td>
                            <td className="px-3 py-1.5">1</td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><T en={<>planar five-bar linkage</>} ko={<>평면 five-bar linkage</>}/></td>
                            <td className="px-3 py-1.5">4</td>
                            <td className="px-3 py-1.5">5</td>
                            <td className="px-3 py-1.5"><InlineMath math='4\cdot 3 - 5\cdot 2'/></td>
                            <td className="px-3 py-1.5">2</td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><T en={<>spatial 6R arm</>} ko={<>공간 6R 팔</>}/></td>
                            <td className="px-3 py-1.5">6</td>
                            <td className="px-3 py-1.5">6</td>
                            <td className="px-3 py-1.5"><InlineMath math='6\cdot 6 - 6\cdot 5'/></td>
                            <td className="px-3 py-1.5">6</td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5"><T en={<>spatial 7R arm with its hand held fixed</>} ko={<>손을 고정한 공간 7R 팔</>}/></td>
                            <td className="px-3 py-1.5">6</td>
                            <td className="px-3 py-1.5">7</td>
                            <td className="px-3 py-1.5"><InlineMath math='6\cdot 6 - 7\cdot 5'/></td>
                            <td className="px-3 py-1.5">1</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <T
                en={<p>
                    The last row explains the use of a seventh joint. When the hand is held, the arm still has one
                    freedom, and its elbow can move around an obstacle. The count assumes that every joint removes
                    freedoms that no other joint has already removed. Chapter 2 states this condition and shows a
                    mechanism that violates it.
                </p>}
                ko={<p>
                    마지막 행은 관절을 하나 더 다는 이유를 보여 준다. 손을 고정해도 DoF가 하나 남으므로 팔꿈치를 움직여
                    장애물을 피할 수 있다. 이 계산은 각 관절이 없애는 DoF를 다른 관절이 이미 없애지 않았다고 가정한다.
                    2장에서 이 조건을 정확히 쓰고, 조건이 깨지는 메커니즘도 다룬다.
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
            <T
                en={<p>
                    The table lists what each chapter needs from the earlier ones. The single most used result is the
                    screw axis of Chapter 3: the same vectors <InlineMath math='\mathcal{S}_i'/> appear in the forward
                    kinematics, as columns of the Jacobian, and in the recursive dynamics.
                </p>}
                ko={<p>
                    아래 표는 각 장이 앞 장의 무엇을 필요로 하는지 정리한 것이다. 가장 자주 쓰이는 결과는 3장의 screw
                    axis다. 같은 벡터 <InlineMath math='\mathcal{S}_i'/>가 forward kinematics에 나오고, Jacobian의 열이
                    되고, 재귀적 dynamics 계산에도 쓰인다.
                </p>}
            />
            <div className="overflow-x-auto">
                <table className="table-center text-sm">
                    <thead>
                        <tr className="border-b border-border text-muted">
                            <th className="px-3 py-1.5"><T en={<>Chapter</>} ko={<>장</>}/></th>
                            <th className="px-3 py-1.5"><T en={<>Uses</>} ko={<>필요한 내용</>}/></th>
                            <th className="px-3 py-1.5"><T en={<>Provides</>} ko={<>얻는 결과</>}/></th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5">2</td>
                            <td className="px-3 py-1.5"><T en={<>nothing</>} ko={<>없음</>}/></td>
                            <td className="px-3 py-1.5"><T en={<>configuration <InlineMath math='\theta'/>, C-space, constraints</>} ko={<>configuration <InlineMath math='\theta'/>, C-space, 제약</>}/></td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5">3</td>
                            <td className="px-3 py-1.5"><T en={<>2: implicit representation</>} ko={<>2장: implicit representation</>}/></td>
                            <td className="px-3 py-1.5"><T en={<><InlineMath math='T \in SE(3)'/>, twist, wrench, screw axis</>} ko={<><InlineMath math='T \in SE(3)'/>, twist, wrench, screw axis</>}/></td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5">4</td>
                            <td className="px-3 py-1.5"><T en={<>3: matrix exponential</>} ko={<>3장: matrix exponential</>}/></td>
                            <td className="px-3 py-1.5"><T en={<><InlineMath math='T(\theta)'/></>} ko={<><InlineMath math='T(\theta)'/></>}/></td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5">5</td>
                            <td className="px-3 py-1.5"><T en={<>4: <InlineMath math='T(\theta)'/>; 3: adjoint map</>} ko={<>4장: <InlineMath math='T(\theta)'/>, 3장: adjoint map</>}/></td>
                            <td className="px-3 py-1.5"><T en={<><InlineMath math='\mathcal{V} = J(\theta)\dot\theta'/>, <InlineMath math='\tau = J^{\mathsf T}\mathcal{F}'/></>} ko={<><InlineMath math='\mathcal{V} = J(\theta)\dot\theta'/>, <InlineMath math='\tau = J^{\mathsf T}\mathcal{F}'/></>}/></td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5">6</td>
                            <td className="px-3 py-1.5"><T en={<>4 and 5; 3: matrix logarithm</>} ko={<>4장, 5장, 3장: matrix logarithm</>}/></td>
                            <td className="px-3 py-1.5"><T en={<><InlineMath math='\theta'/> for a desired pose, <InlineMath math='\dot\theta'/> for a desired twist</>} ko={<>원하는 자세의 <InlineMath math='\theta'/>, 원하는 twist의 <InlineMath math='\dot\theta'/></>}/></td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5">7</td>
                            <td className="px-3 py-1.5"><T en={<>2: loop closure; 5</>} ko={<>2장: loop closure, 5장</>}/></td>
                            <td className="px-3 py-1.5"><T en={<>kinematics of parallel mechanisms</>} ko={<>parallel mechanism의 kinematics</>}/></td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5">8</td>
                            <td className="px-3 py-1.5"><T en={<>3: twists and wrenches; 5</>} ko={<>3장: twist와 wrench, 5장</>}/></td>
                            <td className="px-3 py-1.5"><T en={<><InlineMath math='\tau = M(\theta)\ddot\theta + h(\theta, \dot\theta)'/></>} ko={<><InlineMath math='\tau = M(\theta)\ddot\theta + h(\theta, \dot\theta)'/></>}/></td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5">9</td>
                            <td className="px-3 py-1.5"><T en={<>3: screw motion; 8: torque limits</>} ko={<>3장: screw motion, 8장: 토크 한계</>}/></td>
                            <td className="px-3 py-1.5"><T en={<><InlineMath math='\theta(t)'/> along a path</>} ko={<>경로를 따르는 <InlineMath math='\theta(t)'/></>}/></td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5">10</td>
                            <td className="px-3 py-1.5"><T en={<>2: C-space; 9: time scaling</>} ko={<>2장: C-space, 9장: time scaling</>}/></td>
                            <td className="px-3 py-1.5"><T en={<>collision-free paths</>} ko={<>충돌 없는 경로</>}/></td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5">11</td>
                            <td className="px-3 py-1.5"><T en={<>5, 8, 9</>} ko={<>5장, 8장, 9장</>}/></td>
                            <td className="px-3 py-1.5"><T en={<>torques that track <InlineMath math='\theta(t)'/> or regulate force</>} ko={<><InlineMath math='\theta(t)'/>를 따라가거나 힘을 조절하는 토크</>}/></td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5">12</td>
                            <td className="px-3 py-1.5"><T en={<>3: wrenches; 2: constraints</>} ko={<>3장: wrench, 2장: 제약</>}/></td>
                            <td className="px-3 py-1.5"><T en={<>grasps, contact forces</>} ko={<>grasp, 접촉력</>}/></td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-3 py-1.5">13</td>
                            <td className="px-3 py-1.5"><T en={<>2: nonholonomic constraints; 5</>} ko={<>2장: nonholonomic constraint, 5장</>}/></td>
                            <td className="px-3 py-1.5"><T en={<>motion of wheeled bases and mobile manipulators</>} ko={<>wheeled base와 mobile manipulator의 운동</>}/></td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <T
                en={<p>
                    A single task shows the order in use. To move a cup to a shelf, the pose of the hand at the shelf is
                    a matrix <InlineMath math='T'/> (3), inverse kinematics turns it into joint angles (6), a planner
                    finds a path that avoids the shelf edges (10), a time scaling turns the path into a trajectory
                    within the speed and torque limits (9, 8), the controller computes the torques at each sampling
                    instant (11), and the grip force must keep the cup from slipping (12).
                </p>}
                ko={<p>
                    작업 하나를 예로 들면 이 순서가 드러난다. 컵을 선반으로 옮긴다고 한다. 선반 앞에서 손의 자세는 행렬{" "}
                    <InlineMath math='T'/>로 쓴다(3장). inverse kinematics로 이를 관절각으로 바꾸고(6장), planner가 선반
                    모서리를 피하는 경로를 찾는다(10장). time scaling은 속도와 토크 한계 안에서 이 경로를 trajectory로
                    만든다(9장, 8장). 제어기는 매 sampling 시점에 토크를 계산하고(11장), 쥐는 힘은 컵이 미끄러지지 않을
                    만큼 커야 한다(12장).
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
