import {Localized} from "../../../types/global";

// 홈 카드와 Chapter 1 로드맵이 공유하는 챕터 한 줄 소개. 챕터를 추가하면 여기에 함께 적는다.
export interface ChapterBlurb {
    n: number;
    title: Localized<string>;
    blurb: Localized<string>;
}

export const CHAPTER_BLURBS: ChapterBlurb[] = [
    {
        n: 1,
        title: {en: "Preview", ko: "Preview"},
        blurb: {
            en: "What a robot is: joints, actuators, sensors, and degrees of freedom, " +
            "with an overview of the later chapters.",
            ko: "로봇이란 무엇인가. 관절, actuator, 센서, DoF를 소개하고 이후 장들의 내용을 훑어본다.",
        },
    },
    {
        n: 2,
        title: {en: "Configuration Space", ko: "Configuration Space"},
        blurb: {
            en: "How many numbers describe a robot's pose? DoF of bodies and mechanisms, " +
                "Grübler's formula, the shape (topology) of the C-space, task space and workspace.",
            ko: "로봇의 자세는 숫자 몇 개로 정해질까? 강체와 메커니즘의 DoF, Grübler's formula, " +
                "C-space의 topology, task space와 workspace.",
        },
    },
    {
        n: 3,
        title: {en: "Rigid-Body Motions", ko: "Rigid-Body Motion"},
        blurb: {
            en: "Rotation matrices SO(3) and transforms SE(3), exponential coordinates " +
                "(rotation about ω̂ by θ), and screw theory: twists and wrenches.",
            ko: "회전 행렬 SO(3)와 homogeneous transformation SE(3), exponential coordinates(ω̂ 축으로 θ만큼 회전), " +
                "그리고 screw 이론: twist와 wrench.",
        },
    },
    {
        n: 4,
        title: {en: "Forward Kinematics", ko: "Forward Kinematics"},
        blurb: {
            en: "Joint values in, end-effector pose out: the product of exponentials (PoE) " +
                "formula, needing only a base frame and an end-effector frame.",
            ko: "관절값에서 end-effector 자세를 구한다. base frame과 end-effector " +
            "frame만으로 쓰는 product of exponentials(PoE) 공식을 다룬다.",
        },
    },
    {
        n: 5,
        title: {en: "Velocity Kinematics and Statics", ko: "Velocity Kinematics와 Statics"},
        blurb: {
            en: "The Jacobian maps joint rates to end-effector twists; singularities, " +
                "manipulability ellipsoids, and static force analysis all follow from it.",
            ko: "Jacobian은 관절 속도를 end-effector twist로 보낸다. singularity, " +
            "manipulability ellipsoid, statics 해석에도 Jacobian을 쓴다.",
        },
    },
    {
        n: 6,
        title: {en: "Inverse Kinematics", ko: "Inverse Kinematics"},
        blurb: {
            en: "Desired pose in, joint values out. Closed-form solutions for special 6-DoF " +
                "arms and Jacobian-based numerical iteration for everything else.",
            ko: "원하는 자세에서 관절값을 구한다. 특수한 6-DoF 팔은 closed-form 해로, " +
            "그 밖의 팔은 Jacobian 기반 수치 반복으로 푼다.",
        },
    },
    {
        n: 7,
        title: {en: "Kinematics of Closed Chains", ko: "Closed Chain의 Kinematics"},
        blurb: {
            en: "Mechanisms with loops (five-bar, Stewart–Gough): multiple forward-kinematics " +
                "solutions, passive joints, and three kinds of singularity.",
            ko: "루프가 있는 메커니즘(five-bar linkage, Stewart–Gough). 여러 개의 forward kinematics 해, " +
            "passive 관절, 세 종류의 singularity를 다룬다.",
        },
    },
    {
        n: 8,
        title: {en: "Dynamics of Open Chains", ko: "Open Chain의 Dynamics"},
        blurb: {
            en: "How forces and torques relate to motion: Lagrangian and recursive " +
                "Newton–Euler formulations of the equations of motion.",
            ko: "힘과 토크, 운동의 관계. 운동 방정식을 Lagrangian 방법과 재귀적 " +
                "Newton–Euler 방법으로 구한다.",
        },
    },
    {
        n: 9,
        title: {en: "Trajectory Generation", ko: "Trajectory Generation"},
        blurb: {
            en: "Turning a path into a motion: polynomial and trapezoidal time scalings and " +
                "smooth trajectories through timed via points.",
            ko: "경로에 시간을 정해 주는 방법. 다항식·trapezoidal time scaling과 시각이 지정된 " +
                "via point를 지나는 매끄러운 trajectory.",
        },
    },
    {
        n: 10,
        title: {en: "Motion Planning", ko: "Motion Planning"},
        blurb: {
            en: "Collision-free paths: grid search, sampling planners (RRT, PRM), " +
                "and virtual potential fields.",
            ko: "충돌 없는 경로: grid 탐색, sampling planner (RRT, PRM), " +
                "그리고 virtual potential field.",
        },
    },
    {
        n: 11,
        title: {en: "Robot Control", ko: "Robot Control"},
        blurb: {
            en: "Motion, force, hybrid, and impedance control, from error dynamics " +
                "to computed torque.",
            ko: "error dynamics와 computed torque, motion·force·hybrid·impedance control.",
        },
    },
    {
        n: 12,
        title: {en: "Grasping and Manipulation", ko: "Grasping과 Manipulation"},
        blurb: {
            en: "Contact kinematics, friction cones, form and force closure, " +
                "and manipulation beyond grasping.",
            ko: "contact kinematics, friction cone, form closure와 force closure, " +
                "그리고 잡지 않고 물체를 다루는 manipulation.",
        },
    },
    {
        n: 13,
        title: {en: "Wheeled Mobile Robots", ko: "Wheeled Mobile Robot"},
        blurb: {
            en: "Omnidirectional and nonholonomic bases, Lie brackets, shortest paths, " +
                "odometry, and mobile manipulation.",
            ko: "Omnidirectional·nonholonomic base, Lie bracket, 최단 경로, " +
                "odometry, mobile manipulation.",
        },
    },
];

// 홈에서 챕터를 묶어 보여 주는 파트 구분.
export const PARTS: Array<{
    range: [number, number];
    title: Localized<string>;
    desc: Localized<string>;
}> = [
    {
        range: [1, 3],
        title: {en: "Foundations", ko: "Foundations"},
        desc: {
            en: "The basics: degrees of freedom, configuration space, rigid-body motion.",
            ko: "기초 개념: DoF, configuration space, rigid-body motion.",
        },
    },
    {
        range: [4, 7],
        title: {en: "Kinematics", ko: "Kinematics"},
        desc: {
            en: "Where the robot is and how fast it moves: forward, velocity, and inverse kinematics, open and closed chains.",
            ko: "로봇의 위치와 속도: forward·velocity·inverse kinematics와 closed chain.",
        },
    },
    {
        range: [8, 9],
        title: {en: "Dynamics & Trajectories", ko: "Dynamics & Trajectories"},
        desc: {
            en: "How forces and torques produce motion, and how to turn paths into time-parametrized trajectories.",
            ko: "힘과 토크가 만드는 운동, 그리고 경로를 시간에 따른 trajectory로 바꾸는 법.",
        },
    },
    {
        range: [10, 11],
        title: {en: "Planning & Control", ko: "Planning & Control"},
        desc: {
            en: "Finding collision-free motions and making the real robot follow them.",
            ko: "충돌 없는 움직임을 찾고, 실제 로봇이 이를 따라가게 하는 방법.",
        },
    },
    {
        range: [12, 13],
        title: {en: "Interaction & Mobility", ko: "Interaction & Mobility"},
        desc: {
            en: "Grasping and manipulating objects, then robots that move on wheels.",
            ko: "물체를 다루는 grasping과 manipulation, 그리고 바퀴로 움직이는 로봇.",
        },
    },
];
