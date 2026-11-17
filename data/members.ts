export const memberRoles = [
    "Professor",
    "Post Doctoral Researcher",
    "Ph.D. Student",
    "M.S. Student",
    "Alumni"
] as const;

export type MemberRole = typeof memberRoles[number];

const currentMemberRole = memberRoles.filter((role) => role !== "Alumni")

export interface MemberInfo {
    name: string;
    role: MemberRole;
    email: string;
    image?: string;
    research_interests?: string[];
    google_scholar?: string;
    github?: string;
    homepage?: string;
    affiliation?: string;
    histories: {
        role: string;
        enterance: string;
        graduation?: string;
    }[];
}

let members: { [key: string]: MemberInfo } = {
    "UichinLee": {
        "name": "Uichin Lee",
        "role": "Professor",
        "email": "uclee@kaist.ac.kr",
        "google_scholar": "https://scholar.google.co.kr/citations?user=Sc2pBzYAAAAJ",
        "histories": [
            {
                "role": "Professor",
                "enterance": "2010.03",
                "graduation": ""
            }
        ],
        "image": "/members/UichinLee.jpg"
    },
    "Jiwoo Kang": {
        "name": "Jiwoo Kang",
        "role": "M.S. Student",
        "email": "jiwoo.kang@kaist.ac.kr",
        "research_interests": [
            "Human-Computer Interaction",
            "Digital Healthcare",
        ],
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2026.09",
                "graduation": ""
            }
        ],
        "image": "/members/JiwooKang.jpeg"
    },
    "InWoo": {
        "name": "In Woo",
        "role": "M.S. Student",
        "email": "inwoo@kaist.ac.kr",
        "research_interests": [
            "Human-AI Interaction",
            "Human-Computer Interaction"
        ],
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2026.09",
                "graduation": ""
            }
        ],
        "image": "/members/InWoo.png"
    },
    "RenzSamuelGutierrez": {
        "name": "Renz Samuel Gutierrez",
        "role": "M.S. Student",
        "email": "rggutierrez@kaist.ac.kr",
        "github": "github.com/cyrxhwr",
        "research_interests": [
            "Human-AI Interaction",
            "Interactive Systems",
            "User Modeling"
        ],
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2026.09",
                "graduation": ""
            }
        ],
        "image": "/members/RenzSamuelGutierrez.png"
    },
    "FarazFarangizadeh": {
        "name": "Faraz Farangizadeh",
        "role": "M.S. Student",
        "email": "faraz@kaist.ac.kr",
        "research_interests": [
            "Human-AI Interaction",
            "Ubiquitous Computing",
            "Mobile & Wearable Sensing"
        ],
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2026.09",
                "graduation": ""
            }
        ],
        "image": "/members/FarazFarangizadeh.jpg"
    },
    "WonmoKoo": {
        "name": "Wonmo Koo",
        "role": "Alumni",
        "email": "wonmo.koo@kaist.ac.kr",
        "google_scholar": "https://scholar.google.com/citations?hl=ko&user=WReEdqoAAAAJ",
        "homepage": "https://sites.google.com/view/wonmokoo",
        "affiliation": "Assistant Professor at Pusan National University",
        "research_interests": [
            "Multivariate Time Series Analysis",
            "Autonomous Systems"
        ],
        "histories": [
            {
                "role": "Post Doctoral Researcher",
                "enterance": "2026.05",
                "graduation": "2026.08"
            }
        ],
        "image": "/members/WonmoKoo.jpg"
    },
    "SeungwanJin": {
        "name": "Seungwan Jin",
        "role": "Post Doctoral Researcher",
        "homepage": "https://seun9wanjin.github.io/",
        "google_scholar": "https://scholar.google.com/citations?user=OYYoqS0AAAAJ&hl=en&oi=ao",
        "email": "seungwan@kse.kaist.ac.kr",
        "research_interests": [
            "Longitudinal Personalization",
            "Agent Memory"
        ],
        "histories": [
            {
                "role": "Post Doctoral Researcher",
                "enterance": "2026.04",
                "graduation": ""
            }
        ],
        "image": "/members/SeungwanJin.png"
    },
    "BonwooKoo": {
        "name": "Bonwoo Koo",
        "role": "M.S. Student",
        "google_scholar": "https://scholar.google.com/citations?hl=en&user=ZuhqRfoAAAAJ",
        "email": "bonwoo.koo@kaist.ac.kr",
        "research_interests": [
            "Sensor Data Science",
            "Foundation Model"
        ],
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2026.03",
                "graduation": ""
            }
        ],
        "image": "/members/BonwooKoo.png"
    },
    "EstherKang": {
        "name": "Esther Kang",
        "role": "M.S. Student",
        "email": "esther.kang@kaist.ac.kr",
        "research_interests": [
            "Human-AI Interaction",
            "Conversational Agents"
        ],
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2026.03",
                "graduation": ""
            }
        ],
        "image": "/members/EstherKang.png"
    },
    "GyeongminNa": {
        "name": "Gyeongmin Na",
        "role": "M.S. Student",
        "email": "gyeongmin@kaist.ac.kr",
        "research_interests": [
            "Human-Computer Interaction",
            "Natural Language Processing & Linguistics",
            "Sentiment Analysis"
        ],
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2026.03",
                "graduation": ""
            }
        ],
        "image": "/members/GyeongminNa.jpg"
    },
    "JinyoungYoo": {
        "name": "Jinyoung Yoo",
        "role": "Ph.D. Student",
        "email": "jinyoung.yoo@kaist.ac.kr",
        "research_interests": [
            "Human-Computer Interaction",
            "Mental Health"
        ],
        "histories": [
            {
                "role": "Ph.D. Student",
                "enterance": "2026.03",
                "graduation": ""
            }
        ],
        "image": "/members/JinyoungYoo.png"
    },
    "RdPradiptaGitayaSamiadji": {
        "name": "Rd Pradipta Gitaya Samiadji",
        "role": "M.S. Student",
        "email": "rd.pradipta@kaist.ac.kr",
        "github": "https://github.com/Diptags",
        "research_interests": [
            "Device Sensing",
            "Applied AI",
            "Wellbeing Intervention",
        ],
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2025.09",
                "graduation": ""
            }
        ],
        "image": "/members/RdPradiptaGitayaSamiadji.png"
    },
    "MinseoPark": {
        "name": "Minseo Park",
        "role": "M.S. Student",
        "email": "minseo726@kaist.ac.kr",
        "github": "https://github.com/sympathize123",
        "google_scholar": "https://scholar.google.co.kr/citations?hl=ko&user=eN7S23oAAAAJ",
        "research_interests": [
            "Human-Computer Interaction",
            "Domain Adaptation",
        ],
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2025.03",
                "graduation": ""
            }
        ],
        "image": "/members/MinseoPark.jpg"
    },
    "SominPark": {
        "name": "Somin Park",
        "role": "Ph.D. Student",
        "email": "som2n@kaist.ac.kr",
        "github": "https://github.com/MIApark2355",
        "research_interests": [
            "Human-Computer Interaction",
            "Healthcare",
            "Mobile Sensing"
        ],
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2025.03",
                "graduation": "2026.08"
            },
            {
                "role": "Ph.D. Student",
                "enterance": "2026.09",
                "graduation": ""
            }
        ],
        "image": "/members/SominPark.jpg"
    },
    "JunmoLee": {
        "name": "Junmo Lee",
        "role": "M.S. Student",
        "email": "junmo.lee@kaist.ac.kr",
        "github": "https://github.com/BarkNMeow",
        "research_interests": [
            "Human-Computer Interaction",
            "Motivation"
        ],
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2025.03",
                "graduation": ""
            }
        ],
        "image": "/members/JunmoLee.jpg"
    },
    "YoungseokSeo": {
        "name": "Youngseok Seo",
        "role": "Alumni",
        "email": "ysseo0910@kaist.ac.kr",
        "github": "https://github.com/komaseo",
        "google_scholar": "https://scholar.google.com/citations?view_op=list_works&hl=en&user=hzANqAEAAAAJ",
        "research_interests": [
            "Digital wellbeing",
            "Behavior change"
        ],
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2024.09",
                "graduation": "2026.08"
            }
        ],
        "image": "/members/YoungseokSeo.jpg"
    },
    "JihoonWoo": {
        "name": "Jihoon Woo",
        "role": "Alumni",
        "email": "jihoon9809@kaist.ac.kr",
        "research_interests": [
            "Human-Computer Interaction",
            "Human Behavior"
        ],
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2024.09", // Actually joined our lab in 2025.09, but will graduate in 2026.08
                "graduation": "2026.08"
            }
        ],
        "image": "/members/JihoonWoo.JPG"
    },
    "JeonghyunKim": {
        "name": "Jeonghyun Kim",
        "role": "Alumni",
        "email": "jeonghyun.kim@kaist.ac.kr",
        "github": "https://github.com/Jeonghyun109",
        "google_scholar": "https://scholar.google.com/citations?user=yourid&user=U4BoWB4AAAAJ",
        "homepage": "https://www.jeonghyun109.com/",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2024.03",
                "graduation": "2026.02"
            }
        ],
        "research_interests": [
            "User-centered Design",
            "Personalized Digital Health"
        ],
        "image": "/members/JeonghyunKim.jpg",
        "affiliation": "Hanwha Aerospace"
    },
    "ThuVo": {
        "name": "Thu Vo",
        "role": "Alumni",
        "email": "thuvo@kaist.ac.kr",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2024.03",
                "graduation": "2026.02"
            }
        ],
        "research_interests": [
            "Human-Computer Interaction",
            "Mental Health Intervention"
        ],
        "image": "/members/ThuVo.jpg"
    },
    "GyunaKim": {
        "name": "Gyuna Kim",
        "role": "Alumni",
        "email": "gyuna.kim@kaist.ac.kr",
        "github": "https://github.com/gn0219",
        "research_interests": [
            "Digital Health",
            "Human-AI Interaction",
            "Multimodal Data Analysis"
        ],
        "homepage": "https://gyuna.me",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2024.03",
                "graduation": "2026.02"
            }
        ],
        "image": "/members/GyunaKim.jpg"
    },
    "HyunsooLee": {
        "name": "Hyunsoo Lee",
        "email": "hslee90@kaist.ac.kr",
        "role": "Alumni",
        "google_scholar": "https://scholar.google.com/citations?user=ctglUjoAAAAJ&hl=ko",
        "github": "https://github.com/hslee90",
        "homepage": "https://hslee90.github.io/",
        "research_interests": [
            "Sensor Data Privacy",
            "Usable Privacy",
            "Human Factors in Privacy and Security"
        ],
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2017.09",
                "graduation": "2019.08"
            },
            {
                "role": "Ph.D. Student",
                "enterance": "2019.09",
                "graduation": "2023.08"
            },
            {
                "role": "Post Doctoral Researcher",
                "enterance": "2023.09",
                "graduation": "2026.09"
            }
        ],
        "image": "/members/HyunsooLee.jpg"
    },
    "HansooLee": {
        "name": "Hansoo Lee",
        "role": "Alumni",
        "email": "hansoo@kaist.ac.kr",
        "google_scholar": "https://scholar.google.co.kr/citations?user=Ezt-IT0AAAAJ",
        "github": "https://github.com/hansoolee18",
        "affiliation": "Research Fellow at Imperial College London",
        "research_interests": [
            "Mobile Sensing",
            "Digital Health",
            "Routine Computing"
        ],
        "histories": [
            {
                "role": "Ph.D. Student",
                "enterance": "2018.09",
                "graduation": "2025.02"
            }
        ],
        "image": "/members/HansooLee.jpg"
    },
    "GyuwonJung": {
        "name": "Gyuwon Jung",
        "role": "Alumni",
        "email": "gwjung@kaist.ac.kr",
        "affiliation": "Post Doctoral Researcher at Aalto Univ.",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2016.03",
                "graduation": "2018.02"
            },
            {
                "role": "Ph.D. Student",
                "enterance": "2020.03",
                "graduation": "2025.02"
            }
        ],
        "homepage": "https://gw-jung.github.io/",
        "google_scholar": "https://scholar.google.com/citations?user=byhoe3YAAAAJ",
        "research_interests": [
            "Digital Health",
            "Causal Inference",
            "Human-Data Interaction"
        ],
        "image": "/members/GyuwonJung.jpg"
    },
    "YoungjiKoh": {
        "name": "Youngji Koh",
        "role": "Alumni",
        "email": "youngji@kaist.ac.kr",
        "histories": [
            {
                "role": "Ph.D. Student",
                "enterance": "2021.09",
                "graduation": "2026.08"
            }
        ],
        "homepage": "https://youngji-koh.github.io/",
        "research_interests": [
            "Mental Health Self-Tracking",
            "Smarthome IoT Sensing"
        ],
        "image": "/members/YoungjiKoh.jpg"
    },
    "YugyeongJung": {
        "name": "Yugyeong Jung",
        "role": "Post Doctoral Researcher",
        "email": "yugyeong.jung@kaist.ac.kr",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2020.03",
                "graduation": "2022.02"
            },
            {
                "role": "Ph.D. Student",
                "enterance": "2022.03",
                "graduation": "2026.08"
            },
            {
                "role": "Post Doctoral Researcher",
                "enterance": "2026.09"
            }
        ],
        "github": "https://github.com/yugyeongjung",
        "research_interests": [
            "Data visualization",
            "Human-data interaction",
            "Social robotics"
        ],
        "image": "/members/YugyeongJung.jpg"
    },
    "DuriLee": {
        "name": "Duri Lee",
        "role": "Alumni",
        "email": "duri.lee@kaist.ac.kr",
        "affiliation": "ROKA Future Innovation Research Center (육군 미래혁신연구센터)",
        "histories": [
            {
                "role": "Ph.D. Student",
                "enterance": "2022.03",
                "graduation": "2026.02"
            }
        ],
        "research_interests": [
            "Human Digital Twin",
            "e-Mental Health Modeling",
            "IoT sensor data"
        ],
        "image": "/members/DuriLee.jpg"
    },
    "PanyuZhang": {
        "name": "Panyu Zhang",
        "role": "Ph.D. Student",
        "email": "panyu@kaist.ac.kr",
        "github": "https://github.com/SteinPanyu",
        "homepage": "https://steinpanyu.github.io/",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2020.09",
                "graduation": "2023.02"
            },
            {
                "role": "Ph.D. Student",
                "enterance": "2023.03",
                "graduation": ""
            }
        ],
        "research_interests": [
            "Routine Computing",
            "Affective Computing"
        ],
        "image": "/members/PanyuZhang.jpg"
    },
    "SangjunPark": {
        "name": "Sangjun Park",
        "role": "Alumni",
        "email": "sangjun@kaist.ac.kr",
        "github": "https://github.com/highjun10170",
        "homepage": "https://homepage.sangjun.dev",
        "google_scholar": "https://scholar.google.com/citations?user=esrgGaEAAAAJ&hl=ko",
        "research_interests": [
            "Mobile Sensing Platform",
            "Personal Informatics"
        ],
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2022.03",
                "graduation": "2024.02"
            },
            {
                "role": "Ph.D. Student",
                "enterance": "2024.03",
                "graduation": ""
            }
        ],
        "image": "/members/SangjunPark.jpg"
    },
    "YunjoHan": {
        "name": "Yunjo Han",
        "role": "Alumni",
        "email": "yjhan99@kaist.ac.kr",
        "affiliation": "Samsung Research",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2022.03",
                "graduation": "2024.02"
            }
        ],
    },
    "EunkiJoung": {
        "name": "Eunki Joung",
        "role": "Alumni",
        "email": "eunki@kaist.ac.kr",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2023.03",
                "graduation": "2025.02"
            }
        ],
        "github": "https://github.com/eunkiyomi",
        "research_interests": [
            "Human-Computer Interaction",
            "Computer-Mediated Communication"
        ],
        "image": "/members/EunkiJoung.jpg"
    },
    "HeejeongLim": {
        "name": "Heejeong Lim",
        "role": "Alumni",
        "email": "hj.lim@kaist.ac.kr",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2023.03",
                "graduation": "2025.02"
            }
        ],
        "github": "https://github.com/Heej99",
        "research_interests": [
            "Sensor Data Science",
            "IoT sensor data"
        ],
        "image": "/members/HeejeongLim.jpg"
    },
    "HyesooPark": {
        "name": "Hyesoo Park",
        "role": "Alumni",
        "email": "hyehye@kaist.ac.kr",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2023.03",
                "graduation": "2025.02"
            },
        ],
        "affiliation": "Ph.D. Student at Georgia Institute of Technology",
        "homepage": "https://hyesoopark.com",
        "github": "https://github.com/HyeSPark",
        "google_scholar": "https://scholar.google.com/citations?user=RI56iIAAAAAJ&hl=ko",
        "research_interests": [
            "Human-Computer Interaction",
            "Behavioral Change Support System",
            "Assistive Technologies"
        ],
        "image": "/members/HyesooPark.jpg"
    },
    "ChanheeLee": {
        "name": "Chanhee Lee",
        "role": "Ph.D. Student",
        "email": "chanhee015@kaist.ac.kr",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2023.09",
                "graduation": "2025.02"
            },
            {
                "role": "Ph.D. Student",
                "enterance": "2025.02",
                "graduation": ""
            }
        ],
        "github": "https://github.com/thunini",
        "homepage": "https://thunini.github.io/",
        "google_scholar": "https://scholar.google.com/citations?user=KHoN-TUAAAAJ&hl=en",
        "research_interests": [
            "Human-Computer Interaction",
            "Conversational Agents",
            "Human-AI Interaction"
        ],
        "image": "/members/ChanheeLee.jpg"
    },
    "SueunJang": {
        "name": "Sueun Jang",
        "role": "Ph.D. Student",
        "email": "sueun.jang@kaist.ac.kr",
        "histories": [
            {
                "role": "Ph.D. Student",
                "enterance": "2023.09",
                "graduation": ""
            }
        ],
        "research_interests": [
            "Human-Computer Interaction",
            "Linguistic Interaction",
            "Feedback, Meta-cognition"
        ],
        "image": "/members/SueunJang.jpg"
    },
    "HwindolPark": {
        "name": "Hwindol Park",
        "role": "Ph.D. Student",
        "email": "park.hwin@kaist.ac.kr",
        "histories": [
            {
                "role": "Ph.D. Student",
                "enterance": "2023.09",
                "graduation": ""
            }
        ],
        "research_interests": [
            "Human-Computer Interaction",
            "Healthcare",
            "Time-series analysis"
        ],
        "image": "/members/HwindolPark.jpg"
    },
    "JeongyunHeo": {
        "name": "Jeongyun Heo",
        "role": "Alumni",
        "email": "yuniheo@kookmin.ac.kr",
        "affiliation": "Professor at Kookmin Univ.",
        "histories": [
            {
                "role": "Ph.D. Student",
                "enterance": "???",
                "graduation": "2023.08"
            }
        ]
    },
    "JoonyoungPark": {
        "name": "Joonyoung Park",
        "role": "Alumni",
        "email": "jypark@kse.kaist.ac.kr",
        "affiliation": "BIONEVER",
        "histories": [
            {
                "role": "Post Doctoral Researcher",
                "enterance": "2023.03",
                "graduation": "2023.08"
            },
            {
                "role": "Ph.D. Student",
                "enterance": "2017.09",
                "graduation": "2023.02"
            },
            {
                "role": "M.S. Student",
                "enterance": "2017.03",
                "graduation": "2019.02"
            }
        ],
    },
    "WoohyeokChoi": {
        "name": "Woohyeok Choi",
        "role": "Alumni",
        "email": "woohyeok.choi@kaist.ac.kr",
        "affiliation": "Assistant Professor at Kangwon National Univ.",
        "histories": [
            {
                "role": "Post Doctoral Researcher",
                "enterance": "2021.09",
                "graduation": "2023.08"
            },
            {
                "role": "Ph.D. Student",
                "enterance": "2015.03",
                "graduation": "2021.08"
            },
            {
                "role": "M.S. Student",
                "enterance": "2013.03",
                "graduation": "2015.02"
            }
        ],
    },
    "InyeopKim": {
        "name": "Inyeop Kim",
        "role": "Alumni",
        "email": "inyeop@kse.kaist.ac.kr",
        "affiliation": "Samsung SDS",
        "histories": [
            {
                "role": "Post Doctoral Researcher",
                "enterance": "2021.09",
                "graduation": "2023.01"
            },
            {
                "role": "Ph.D. Student",
                "enterance": "2016.03",
                "graduation": "2021.08"
            }
        ],
    },
    "SoowonKang": {
        "name": "Soowon Kang",
        "role": "Alumni",
        "email": "sw.kang@kaist.ac.kr",
        "affiliation": "Samsung Electronics",
        "histories": [
            {
                "role": "Ph.D. Student",
                "enterance": "2018.03",
                "graduation": "2023.08"
            }
        ],
    },
    "EunjiPark": {
        "name": "Eunji Park",
        "role": "Alumni",
        "email": "eunji.park@kaist.ac.kr",
        "affiliation": "Assistant Professor at Chung-Ang Univ.",
        "histories": [
            {
                "role": "Ph.D. Student",
                "enterance": "2019.03",
                "graduation": "2023.08"
            }
        ],
    },
    "YouwonShin": {
        "name": "Youwon Shin",
        "role": "Alumni",
        "affiliation": "Samsung Electronics",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2021.03",
                "graduation": "2023.02"
            }
        ],
        "email": "youwon.shin@kaist.ac.kr",
    },
    "JieunLim": {
        "name": "Jieun Lim",
        "role": "Alumni",
        "affiliation": "DB HiTek",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2021.09",
                "graduation": "2023.08"
            }
        ],
        "email": "jieun.lim@kaist.ac.kr",
    },
    "HeiYiuLaw": {
        "name": "Hei Yiu Law",
        "role": "Alumni",
        "email": "emilyelhy@kaist.ac.kr",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2021.09",
                "graduation": "2023.08"
            }
        ],
    },
    "YongShinKim": {
        "name": "Yongshin Kim",
        "role": "Alumni",
        "affiliation": "KPMG",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2020.09",
                "graduation": "2022.08"
            }
        ],
        "email": "ys.k@kaist.ac.kr",
    },
    "JeungminOh": {
        "name": "Jeungmin Oh",
        "role": "Alumni",
        "email": "jminoh@kaist.ac.kr",
        "affiliation": "Hayan Mind",
        "histories": [
            {
                "role": "Ph.D. Student",
                "enterance": "2012.02",
                "graduation": "LOA"
            }
        ]
    },
    "EugeneLee": {
        "name": "Eugene Lee",
        "role": "Alumni",
        "email": "eugenelee@kaist.ac.kr",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2021.03",
                "graduation": "LOA"
            }
        ]
    },
    "CheulyoungPark": {
        "name": "Cheulyoung Park",
        "role": "Alumni",
        "email": "cheulyop@kaist.ac.kr",
        "affiliation": "Upstage",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2018.09",
                "graduation": "2021.02"
            }
        ]
    },
    "MinhyoungKim": {
        "name": "Minhyoung Kim",
        "role": "Alumni",
        "email": "mindrome95@kaist.ac.kr",
        "affiliation": "Doeat",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2019.03",
                "graduation": "2021.02"
            }
        ]
    },
    "JuhoSun": {
        "name": "Juho Sun",
        "role": "Alumni",
        "email": "juho.sun@kaist.ac.kr",
        "affiliation": "Bucketplace",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2019.03",
                "graduation": "2021.02"
            }
        ]
    },
    "AukKim": {
        "name": "Auk Kim",
        "role": "Alumni",
        "email": "kimauk@kaist.ac.kr",
        "affiliation": "Assistant Professor at Kangwon National Univ.",
        "histories": [
            {
                "role": "Ph.D. Student",
                "enterance": "2014.03",
                "graduation": "2020.02"
            }
        ]
    },
    "NaraeCha": {
        "name": "Narae Cha",
        "role": "Alumni",
        "email": "nr.cha@kaist.ac.kr",
        "affiliation": "LibL",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2018.03",
                "graduation": "2020.02"
            }
        ]
    },
    "JongwonKim": {
        "name": "Jongwon Kim",
        "role": "Alumni",
        "email": "jong1k@kaist.ac.kr",
        "affiliation": "KB Kookmin Bank",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2017.03",
                "graduation": "2019.08"
            }
        ]
    },
    "DuyeonKim": {
        "name": "Duyeon Kim",
        "role": "Alumni",
        "email": "duyeon@kaist.ac.kr",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2017.09",
                "graduation": "2019.08"
            }
        ]
    },
    "SangkeunPark": {
        "name": "Sangkeun Park",
        "role": "Alumni",
        "email": "sk.park@kaist.ac.kr",
        "affiliation": "Assistant Professor at Kyung Hee Univ.",
        "histories": [
            {
                "role": "Ph.D. Student",
                "enterance": "2014.03",
                "graduation": "2019.08"
            },
            {
                "role": "M.S. Student",
                "enterance": "2012.03",
                "graduation": "2014.02"
            }
        ]
    },
    "JaejeungKim": {
        "name": "Jaejeung Kim",
        "role": "Alumni",
        "affiliation": "Assistant Professor at Chungnam National Univ.",
        "email": "jjk@kaist.ac.kr",
        "histories": [
            {
                "role": "Ph.D. Student",
                "enterance": "2014.03",
                "graduation": "2019.02"
            }
        ]
    },
    "JeminLee": {
        "name": "Jemin Lee",
        "role": "Alumni",
        "affiliation": "Assistant Professor at Jeonbuk National Univ.",
        "histories": [
            {
                "role": "Post Doctoral Researcher",
                "enterance": "2017.09",
                "graduation": "2018.08"
            }
        ],
        "email": "leejaymin@kaist.ac.kr",
    },
    "RiheonKim": {
        "name": "Riheon Kim",
        "role": "Alumni",
        "affiliation": "Naver",
        "email": "rihun.kim@kaist.ac.kr",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2016.03",
                "graduation": "2018.02"
            }
        ]
    },
    "HayoungJung": {
        "name": "Hayoung Jung",
        "role": "Alumni",
        "affiliation": "CJ Olivenetworks",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2016.03",
                "graduation": "2018.02"
            }
        ],
        "email": "hayoung0202@kaist.ac.kr"
    },
    "ChristineBalili": {
        "name": "Christine Balili",
        "role": "Alumni",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2016.03",
                "graduation": "2018.02"
            }
        ],
        "email": "ccbalili@kaist.ac.kr"
    },
    "SujinKwon": {
        "name": "Sujin Kwon",
        "role": "Alumni",
        "affiliation": "Agency for Defense Development",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2015.09",
                "graduation": "2018.02"
            }
        ],
        "email": "sujingjing@kaist.ac.kr"
    },
    "SungwookMoon": {
        "name": "Sungwook Moon",
        "role": "Alumni",
        "affiliation": "Swing Mobility Co.",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2015.09",
                "graduation": "2017.08"
            }
        ],
        "email": "m.sw@kaist.ac.kr"
    },
    "HayeonJeong": {
        "name": "Hayeon Jeong",
        "role": "Alumni",
        "affiliation": "Hankook&Company",
        "email": "hayeon412@kaist.ac.kr",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2015.03",
                "graduation": "2017.02"
            }
        ]
    },
    "MinsamKo": {
        "name": "Minsam Ko",
        "role": "Alumni",
        "affiliation": "Assistant Professor at Hanyang Univ. ERICA",
        "histories": [
            {
                "role": "Ph.D. Student",
                "enterance": "2011.03",
                "graduation": "2016.08"
            }
        ],
        "email": "msko@kaist.ac.kr"
    },
    "JoohyunKim": {
        "name": "Joohyun Kim",
        "role": "Alumni",
        "affiliation": "IQVIA",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2014.09",
                "graduation": "2016.08"
            }
        ],
        "email": "joohyun.kim@kaist.ac.kr"
    },
    "SergeyLeksikov": {
        "name": "Sergey Leksikov",
        "role": "Alumni",
        "affiliation": "Lablup Inc.",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2014.09",
                "graduation": "2016.08"
            }
        ],
        "email": "sergey@kaist.ac.kr"
    },
    "AejinSong": {
        "name": "Aejin Song",
        "role": "Alumni",
        "histories": [
            {
                "role": "Ph.D. Student",
                "enterance": "2014.03",
                "graduation": "2016.02"
            }
        ],
        "email": "aejin.song@kaist.ac.kr"
    },
    "SungjunKang": {
        "name": "Sungjun Kang",
        "role": "Alumni",
        "affiliation": "KakaoPay",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2013.09",
                "graduation": "2015.08"
            }
        ],
        "email": "sjkang89@kaist.ac.kr"
    },
    "DaeheeShin": {
        "name": "Daehee Shin",
        "role": "Alumni",
        "affiliation": "KakaoPay",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2013.09",
                "graduation": "2015.08"
            }
        ],
        "email": "daehee.shin@kaist.ac.kr"
    },
    "SoobinYang": {
        "name": "Soobin Yang",
        "role": "Alumni",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2013.09",
                "graduation": "2015.08"
            }
        ],
        "email": "subin.yang@kaist.ac.kr"
    },
    "JoonwonLee": {
        "name": "Joonwon Lee",
        "role": "Alumni",
        "affiliation": "DelightRoom",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2012.09",
                "graduation": "2015.02"
            }
        ],
        "email": "cafielo@kaist.ac.kr"
    },
    "YoungchangKo": {
        "name": "Youngchang Ko",
        "email": "youngchang@kaist.ac.kr",
        "role": "Alumni",
        "affiliation": "Defense Rapid Acquisition Technology Research Institute",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2011.03",
                "graduation": "2013.02"
            }
        ]
    },
    "EunheeYi": {
        "name": "Eunhee Yi",
        "role": "Alumni",
        "affiliation": "LG Electronics",
        "email": "eunhee.yi@kaist.ac.kr",
        "histories": [
            {
                "role": "M.S. Student",
                "enterance": "2010.09",
                "graduation": "2012.08"
            }
        ]
    }
}

const sortMemberByEntrance = (a: MemberInfo, b: MemberInfo) => {
    const findEntranceYear = (member: MemberInfo) => {
        for (let role of memberRoles) {
            const idx = member.histories.findIndex((history) => history.role === role);
            if (idx !== -1)
                return member.histories[idx].enterance;
        }
        throw new Error("Member does not have entrance year");
    }
    return findEntranceYear(a).localeCompare(findEntranceYear(b));
}

const alumnis = Object.values(members).filter(member => member.role === "Alumni")
    .sort((a, b) => sortMemberByEntrance(a, b));
const currentMembers = Object.values(members).filter(member => member.role !== "Alumni")
    .sort((a, b) => sortMemberByEntrance(a, b));

export { alumnis, currentMembers, currentMemberRole };
