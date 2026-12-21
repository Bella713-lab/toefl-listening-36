window.TOEFL_TESTS = window.TOEFL_TESTS || {};
window.TOEFL_TESTS['1'] = {
  "id": "1",
  "title": "TEST 1",
  "modules": [
    {
      "id": "M1",
      "title": "Module 1",
      "questionCount": 32,
      "audioUrl": "audio/t1/M1.mp3",
      "sections": [
        {
          "type": "BR",
          "title": "Part 1 · Listen and Choose a Response",
          "desc": "共 12 题（Q1–Q12）：听一句校园问句或陈述，选出最自然得体的回应。",
          "passages": [
            {
              "id": "m1_br1",
              "title": "M1 Best Response Q1",
              "start": 52.7,
              "end": 55.1,
              "transcript": "Where can I find the class notes?",
              "phonetics": [
                {
                  "category": "reduction",
                  "phrase": "can I",
                  "ipa": "/kæn aɪ/",
                  "spoken": "/kənaɪ/",
                  "trap": "情态动词 can 在疑问句中高度弱读为 /kən/，并与 I 连读成 /kənaɪ/，语速快时容易只听到 Where...find。",
                  "impact": "若漏听开头 Where，容易误选回答时间（A）或页数（C）的干扰项。"
                },
                {
                  "category": "elision",
                  "phrase": "find the",
                  "ipa": "/faɪnd ðə/",
                  "spoken": "/faɪn ðə/",
                  "trap": "词尾 /d/ 在齿间音 /ð/ 前发生失去爆破，几乎听不到 d 的爆破音。",
                  "impact": "影响快速抓取核心动词 find。"
                }
              ],
              "questions": [
                {
                  "qid": "M1_Q1",
                  "num": 1,
                  "stem": "",
                  "options": {
                    "A": "After my class.",
                    "B": "Check on the class website.",
                    "C": "They are 36 pages long.",
                    "D": "They use the standard format."
                  },
                  "answer": "B",
                  "evidence": "Where can I find the class notes?",
                  "explanation": "问句以 Where 开头询问「在哪里能找到课堂笔记」，B 项「去课程网站上查一下」直接给出了获取地点，最符合逻辑。",
                  "paraphrase": "Where can I find...（去哪找） → Check on the class website（去课程网站查）",
                  "distractors": {
                    "A": {
                      "type": "答非所问(时间)",
                      "reason": "回答的是 When（什么时候），且重复原词 class 进行干扰。"
                    },
                    "C": {
                      "type": "答非所问(数量)",
                      "reason": "回答的是 How long（多长/多少页），偏离地点提问。"
                    },
                    "D": {
                      "type": "答非所问(格式)",
                      "reason": "描述笔记格式，未回答在哪里找。"
                    }
                  }
                }
              ]
            },
            {
              "id": "m1_br2",
              "title": "M1 Best Response Q2",
              "start": 57.3,
              "end": 59.8,
              "transcript": "Who's handling this year's school fundraiser?",
              "phonetics": [
                {
                  "category": "reduction",
                  "phrase": "Who's handling",
                  "ipa": "/huːz ˈhændlɪŋ/",
                  "spoken": "/huz ˈhænlɪŋ/",
                  "trap": "Who's 缩读极短，且 handling 中的 /d/ 在 /n/ 和 /l/ 之间常弱化脱落，听感接近 han-ling。",
                  "impact": "漏听 Who's 会误判为询问募捐用途（A）或去年情况（C）。"
                },
                {
                  "category": "linking",
                  "phrase": "this year's",
                  "ipa": "/ðɪs jɪrz/",
                  "spoken": "/ðɪʃɪrz/",
                  "trap": "/s/ + /j/ 发生同化连读，听感类似 /ʃ/。",
                  "impact": "易听成其他词汇，影响定位时间状语「今年」。"
                }
              ],
              "questions": [
                {
                  "qid": "M1_Q2",
                  "num": 2,
                  "stem": "",
                  "options": {
                    "A": "I'm not sure what the funds will be used for.",
                    "B": "A few candidates are being considered.",
                    "C": "Last year's fundraiser was quite successful.",
                    "D": "The school appreciates the additional support."
                  },
                  "answer": "B",
                  "evidence": "Who's handling this year's school fundraiser?",
                  "explanation": "问句用 Who 询问「谁来负责今年的学校募捐活动」，B 项「正在考虑几位候选人」间接但自然地回答了负责人人选尚未敲定。",
                  "paraphrase": "Who's handling...（谁负责） → A few candidates are being considered（正在考量几位人选）",
                  "distractors": {
                    "A": {
                      "type": "原词联想陷阱",
                      "reason": "由 fundraiser 联想到 funds，回答的是资金用途而非负责人。"
                    },
                    "C": {
                      "type": "时态/话题偏移",
                      "reason": "重复 fundraiser，但说的是去年是否成功，未回应「今年由谁负责」。"
                    },
                    "D": {
                      "type": "答非所问",
                      "reason": "表达感谢支持，与问句 Who 不匹配。"
                    }
                  }
                }
              ]
            },
            {
              "id": "m1_br3",
              "title": "M1 Best Response Q3",
              "start": 63.1,
              "end": 66.2,
              "transcript": "I don't know how many people will join us tonight for study group.",
              "phonetics": [
                {
                  "category": "elision",
                  "phrase": "don't know",
                  "ipa": "/doʊnt noʊ/",
                  "spoken": "/dəˈnoʊ/",
                  "trap": "高频缩读 dunno，t 完全失爆，o 弱化，整组词压缩成一个短促音节。",
                  "impact": "虽不影响主干，但会让人反应慢半拍，错过后面的 how many people。"
                },
                {
                  "category": "linking",
                  "phrase": "join us",
                  "ipa": "/dʒɔɪn ʌs/",
                  "spoken": "/ˈdʒɔɪnəs/",
                  "trap": "辅元连读 + us 弱读为 /əs/，听起来像一个双音节生词。",
                  "impact": "容易卡壳导致漏听后面的 tonight for study group。"
                }
              ],
              "questions": [
                {
                  "qid": "M1_Q3",
                  "num": 3,
                  "stem": "",
                  "options": {
                    "A": "The membership dues.",
                    "B": "The auditorium on the second floor.",
                    "C": "Last night it rained a lot.",
                    "D": "At least five said they would come."
                  },
                  "answer": "D",
                  "evidence": "I don't know how many people will join us tonight for study group.",
                  "explanation": "说话人表示不确定今晚有多少人参加学习小组，D 项「至少有五个人说会来」精准回应了人数（how many people）。",
                  "paraphrase": "how many people will join us → At least five said they would come",
                  "distractors": {
                    "A": {
                      "type": "答非所问(费用)",
                      "reason": "谈论会费，与人数无关。"
                    },
                    "B": {
                      "type": "答非所问(地点)",
                      "reason": "回答的是 Where（地点），非人数。"
                    },
                    "C": {
                      "type": "近词干扰",
                      "reason": "用 Last night 干扰原句中的 tonight，内容讲天气完全不搭。"
                    }
                  }
                }
              ]
            },
            {
              "id": "m1_br4",
              "title": "M1 Best Response Q4",
              "start": 68.7,
              "end": 71.0,
              "transcript": "Peter said he would look for supplies.",
              "phonetics": [
                {
                  "category": "reduction",
                  "phrase": "said he would",
                  "ipa": "/sed hiː wʊd/",
                  "spoken": "/ˈsediəd/",
                  "trap": "he 击穿 /h/ 音并与 said 连读，would 极度弱读为 /əd/，三词连成一片。",
                  "impact": "容易漏听主语 he 或误解时态。"
                },
                {
                  "category": "linking",
                  "phrase": "look for supplies",
                  "ipa": "/lʊk fɔːr səˈplaɪz/",
                  "spoken": "/lʊk fər səˈplaɪz/",
                  "trap": "for 弱读为 /fər/，supplies 重音在第二音节 /ˈplaɪz/，容易与 surprise 混淆。",
                  "impact": "若将 supplies 听成 surprise，容易误选 B（好看的设计）或 D。"
                }
              ],
              "questions": [
                {
                  "qid": "M1_Q4",
                  "num": 4,
                  "stem": "",
                  "options": {
                    "A": "What size did you buy?",
                    "B": "It was a good-looking design.",
                    "C": "I'll give him the list of what we need.",
                    "D": "This year it starts earlier than usual."
                  },
                  "answer": "C",
                  "evidence": "Peter said he would look for supplies.",
                  "explanation": "对方说「Peter 说他会去找物资/用品」，C 项「我把我们需要的清单给他」顺理成章地衔接了去采购/寻找物资的后续动作。",
                  "paraphrase": "look for supplies（找物资） → give him the list of what we need（给他所需物品清单）",
                  "distractors": {
                    "A": {
                      "type": "主体/时态错位",
                      "reason": "问「你买了多大码」，与 Peter 去找物资无关。"
                    },
                    "B": {
                      "type": "答非所问",
                      "reason": "评价设计好看，脱离语境。"
                    },
                    "D": {
                      "type": "答非所问(时间)",
                      "reason": "谈论今年开始得更早，与 supplies 无关。"
                    }
                  }
                }
              ]
            },
            {
              "id": "m1_br5",
              "title": "M1 Best Response Q5",
              "start": 75.5,
              "end": 78.5,
              "transcript": "Why is the air conditioner in the dorm not working?",
              "phonetics": [
                {
                  "category": "linking",
                  "phrase": "air conditioner in",
                  "ipa": "/er kənˈdɪʃənər ɪn/",
                  "spoken": "/er kənˈdɪʃənərɪn/",
                  "trap": "conditioner 词尾 r 与 in 连读，且多音节词连贯极快。",
                  "impact": "若没反应过来是「宿舍空调坏了」，就难以联想到报修（maintenance）。"
                },
                {
                  "category": "elision",
                  "phrase": "not working",
                  "ipa": "/nɑːt ˈwɜːrkɪŋ/",
                  "spoken": "/nɑʔ ˈwɜːrkɪŋ/",
                  "trap": "not 的尾音 /t/ 喉塞化（glottal stop），非常轻短，易被忽略成 working。",
                  "impact": "若漏听否定词 not，极易误选 A 项（Yes, they work every day）。"
                }
              ],
              "questions": [
                {
                  "qid": "M1_Q5",
                  "num": 5,
                  "stem": "",
                  "options": {
                    "A": "Yes, they work every day.",
                    "B": "I'll need to contact maintenance.",
                    "C": "Probably not before work.",
                    "D": "I will be out next week."
                  },
                  "answer": "B",
                  "evidence": "Why is the air conditioner in the dorm not working?",
                  "explanation": "问「宿舍空调为什么不工作了」，B 项「我得联系维修部门」是对设备故障最自然的回应（虽然没有直接给原因，但给出了解决行动，新托福 BR 高频「间接功能回应」）。",
                  "paraphrase": "air conditioner...not working（空调坏了） → contact maintenance（联系物业/维修部）",
                  "distractors": {
                    "A": {
                      "type": "原词陷阱(work)",
                      "reason": "把 not working（故障）偷换为 work every day（每天上班），且 Why 问句不能用 Yes 回答。"
                    },
                    "C": {
                      "type": "原词陷阱(work)",
                      "reason": "用 before work（上班前）干扰 working。"
                    },
                    "D": {
                      "type": "答非所问",
                      "reason": "说下周不在，未回应空调故障。"
                    }
                  }
                }
              ]
            },
            {
              "id": "m1_br6",
              "title": "M1 Best Response Q6",
              "start": 81.4,
              "end": 83.6,
              "transcript": "Who is the guest lecturer today?",
              "phonetics": [
                {
                  "category": "elision",
                  "phrase": "guest lecturer",
                  "ipa": "/ɡest ˈlektʃərər/",
                  "spoken": "/ɡes ˈlektʃərər/",
                  "trap": "guest 尾音 /t/ 在辅音 /l/ 前失爆，且 lecturer 含卷舌叠音 /tʃərər/ 容易听糊。",
                  "impact": "需要抓住开头的 Who is，直接锁定人物身份。"
                }
              ],
              "questions": [
                {
                  "qid": "M1_Q6",
                  "num": 6,
                  "stem": "",
                  "options": {
                    "A": "It's on modern technology.",
                    "B": "Because students requested it.",
                    "C": "It's part of the lecture series.",
                    "D": "A visiting researcher."
                  },
                  "answer": "D",
                  "evidence": "Who is the guest lecturer today?",
                  "explanation": "Who 问人，「今天的客座讲师是谁？」，只有 D 项「一位访问研究员」指代人。",
                  "paraphrase": "Who is the guest lecturer → A visiting researcher",
                  "distractors": {
                    "A": {
                      "type": "答非所问(主题)",
                      "reason": "回答的是 What is the lecture about（主题）。"
                    },
                    "B": {
                      "type": "答非所问(原因)",
                      "reason": "回答的是 Why（原因）。"
                    },
                    "C": {
                      "type": "原词陷阱(lecture)",
                      "reason": "重复 lecture，但回答的是讲座所属系列而非主讲人。"
                    }
                  }
                }
              ]
            },
            {
              "id": "m1_br7",
              "title": "M1 Best Response Q7",
              "start": 88.0,
              "end": 91.9,
              "transcript": "Who is the tutor in the student success center today?",
              "phonetics": [
                {
                  "category": "flap",
                  "phrase": "tutor in",
                  "ipa": "/ˈtuːtər ɪn/",
                  "spoken": "/ˈtuːɾərɪn/",
                  "trap": "美音 tutor 中间的 t 发生闪音化（flap t），听感接近 tudor，且尾音 r 与 in 连读。",
                  "impact": "不熟悉美音闪音容易没听出 tutor（辅导老师）。"
                },
                {
                  "category": "elision",
                  "phrase": "student success center",
                  "ipa": "/ˈstuːdnt səkˈses ˈsentər/",
                  "spoken": "/ˈstuːdn səkˈse ˈsenər/",
                  "trap": "student 尾音 t 失爆，success 与 center 同音 /s/ 叠合，center 的 nt 常读成 /n/。",
                  "impact": "长名词短语连读快，容易干扰注意力；抓住 Who is 即可破题。"
                }
              ],
              "questions": [
                {
                  "qid": "M1_Q7",
                  "num": 7,
                  "stem": "",
                  "options": {
                    "A": "In the main classroom.",
                    "B": "I'll be there.",
                    "C": "Probably the same from last week.",
                    "D": "She didn't take notes."
                  },
                  "answer": "C",
                  "evidence": "Who is the tutor in the student success center today?",
                  "explanation": "问「今天学生成功中心的辅导员是谁？」，C 项「可能和上周是同一位」省略了 person/tutor，精准回应了 Who。",
                  "paraphrase": "Who is the tutor...today → Probably the same [one] from last week",
                  "distractors": {
                    "A": {
                      "type": "答非所问(地点)",
                      "reason": "回答的是 Where。"
                    },
                    "B": {
                      "type": "答非所问",
                      "reason": "回答「我会去的」，与问谁值班无关。"
                    },
                    "D": {
                      "type": "人称混淆",
                      "reason": "虽然出现 She，但内容是「她没记笔记」，无法回答 Who is...。"
                    }
                  }
                }
              ]
            },
            {
              "id": "m1_br8",
              "title": "M1 Best Response Q8",
              "start": 94.2,
              "end": 97.0,
              "transcript": "Maybe the power went out for this whole area.",
              "phonetics": [
                {
                  "category": "linking",
                  "phrase": "went out for",
                  "ipa": "/went aʊt fɔːr/",
                  "spoken": "/wenˈtaʊʔ fər/",
                  "trap": "went 与 out 辅元连读，out 尾音 /t/ 喉塞化，for 弱读为 /fər/。",
                  "impact": "went out（停电）听不清会误判为「出去吃饭」（B 项 go out to eat）。"
                },
                {
                  "category": "stress",
                  "phrase": "power / powerful",
                  "ipa": "/ˈpaʊər/",
                  "spoken": "/paʊr/",
                  "trap": "一词多义 + 同根词干扰：此处 power 指「电力」，不是「强有力的演讲」（powerful）。",
                  "impact": "极易落入 A（solar power）或 C（powerful speech）的原词陷阱。"
                }
              ],
              "questions": [
                {
                  "qid": "M1_Q8",
                  "num": 8,
                  "stem": "",
                  "options": {
                    "A": "It's a device that runs on solar power.",
                    "B": "Yes, they usually go out to eat.",
                    "C": "I thought it was a powerful speech.",
                    "D": "It looks like the streetlights outside the dorm are still on."
                  },
                  "answer": "D",
                  "evidence": "Maybe the power went out for this whole area.",
                  "explanation": "对方猜测「可能这整片区域都停电了」，D 项「看起来宿舍外面的路灯还亮着」通过客观证据礼貌地反驳了「整片区域停电」的猜测。",
                  "paraphrase": "power went out for this whole area（整片停电） ↔ streetlights...are still on（路灯还亮着，证伪猜测）",
                  "distractors": {
                    "A": {
                      "type": "原词陷阱(power)",
                      "reason": "重复 power，讲太阳能设备，答非所问。"
                    },
                    "B": {
                      "type": "原词陷阱(out)",
                      "reason": "把 went out（停电）曲解为 go out to eat（外出就餐）。"
                    },
                    "C": {
                      "type": "同根词陷阱",
                      "reason": "用 powerful 干扰 power。"
                    }
                  }
                }
              ]
            },
            {
              "id": "m1_br9",
              "title": "M1 Best Response Q9",
              "start": 99.5,
              "end": 103.5,
              "transcript": "Did you go to the university sponsored picnic on Sunday?",
              "phonetics": [
                {
                  "category": "assimilation",
                  "phrase": "Did you",
                  "ipa": "/dɪd juː/",
                  "spoken": "/ˈdɪdʒə/",
                  "trap": "经典美音同化：d + y → /dʒ/，you 弱读为 /ə/，连成 /ˈdɪdʒə/。",
                  "impact": "初听易听漏疑问句结构。"
                },
                {
                  "category": "elision",
                  "phrase": "sponsored picnic",
                  "ipa": "/ˈspɑːnsərd ˈpɪknɪk/",
                  "spoken": "/ˈspɑːnsər ˈpɪknɪk/",
                  "trap": "sponsored 尾音 /d/ 在 /p/ 前失爆；picnic 容易被快速略过。",
                  "impact": "听到 picnic 后容易被 C 项 basket（野餐篮）的联想词带偏。"
                }
              ],
              "questions": [
                {
                  "qid": "M1_Q9",
                  "num": 9,
                  "stem": "",
                  "options": {
                    "A": "It was canceled because of the rain.",
                    "B": "Ask for an instruction manual.",
                    "C": "Buy me a new basket.",
                    "D": "I need about five more."
                  },
                  "answer": "A",
                  "evidence": "Did you go to the university sponsored picnic on Sunday?",
                  "explanation": "问「你周日去参加学校赞助的野餐了吗？」，A 项「因为下雨取消了」直接解释了没去成的原因（间接否定）。",
                  "paraphrase": "Did you go to the picnic → It was canceled because of the rain",
                  "distractors": {
                    "B": {
                      "type": "答非所问",
                      "reason": "讲说明书，与野餐无关。"
                    },
                    "C": {
                      "type": "联想词陷阱",
                      "reason": "由 picnic 联想到野餐篮 basket，但祈使句「给我买个新篮子」完全不合语境。"
                    },
                    "D": {
                      "type": "答非所问(数量)",
                      "reason": "说还需要五个，与是否参加活动无关。"
                    }
                  }
                }
              ]
            },
            {
              "id": "m1_br10",
              "title": "M1 Best Response Q10",
              "start": 106.0,
              "end": 108.6,
              "transcript": "Did you enjoy the gardening class?",
              "phonetics": [
                {
                  "category": "assimilation",
                  "phrase": "Did you enjoy",
                  "ipa": "/dɪd juː ɪnˈdʒɔɪ/",
                  "spoken": "/ˈdɪdʒuːwɪnˈdʒɔɪ/",
                  "trap": "Did you 同化为 /dɪdʒə/，并与 enjoy 之间带入半元音 /w/ 连读。",
                  "impact": "语速很快，需要立刻反应出是在问「喜不喜欢某节课」。"
                },
                {
                  "category": "elision",
                  "phrase": "gardening",
                  "ipa": "/ˈɡɑːrdnɪŋ/",
                  "spoken": "/ˈɡɑːrnɪŋ/",
                  "trap": "gardening 中 d 在 r 和 n 之间弱化几乎不发音。",
                  "impact": "听到 garden 相关词后，警惕 B/C/D 的园艺/植物联想干扰项。"
                }
              ],
              "questions": [
                {
                  "qid": "M1_Q10",
                  "num": 10,
                  "stem": "",
                  "options": {
                    "A": "Yes, it was very informative.",
                    "B": "Plants improve indoor air quality.",
                    "C": "She waters her garden daily.",
                    "D": "Teachers enjoy seeing students grow."
                  },
                  "answer": "A",
                  "evidence": "Did you enjoy the gardening class?",
                  "explanation": "一般疑问句问「你喜欢那节园艺课吗？」，A 项「是的，收获很大/干货满满」直接用 Yes + 评价课程（informative）作答。",
                  "paraphrase": "enjoy the gardening class → Yes, it was very informative",
                  "distractors": {
                    "B": {
                      "type": "话题联想陷阱",
                      "reason": "由 gardening 联想到 plants，但陈述客观事实未回答感受。"
                    },
                    "C": {
                      "type": "原词陷阱(garden)",
                      "reason": "出现 garden，但主语变为 She，答非所问。"
                    },
                    "D": {
                      "type": "原词陷阱(enjoy)",
                      "reason": "借用 enjoy + 隐喻 grow，偏离对课程的评价。"
                    }
                  }
                }
              ]
            },
            {
              "id": "m1_br11",
              "title": "M1 Best Response Q11",
              "start": 111.3,
              "end": 113.5,
              "transcript": "Can you turn down the volume?",
              "phonetics": [
                {
                  "category": "reduction",
                  "phrase": "Can you",
                  "ipa": "/kæn juː/",
                  "spoken": "/kənjə/",
                  "trap": "Can you 弱读极轻，核心信息集中在后面的动词短语 turn down。",
                  "impact": "礼貌请求句型（Can you...），回答通常是 Sure / Sorry / No problem。"
                },
                {
                  "category": "stress",
                  "phrase": "turn down / return",
                  "ipa": "/tɜːrn daʊn/",
                  "spoken": "/tɜːrn daʊn/",
                  "trap": "turn 与 D 项 return 音近，容易形成听觉干扰。",
                  "impact": "听到 turn 误选 D（return it）是典型音近陷阱。"
                }
              ],
              "questions": [
                {
                  "qid": "M1_Q11",
                  "num": 11,
                  "stem": "",
                  "options": {
                    "A": "Yes, I think it is.",
                    "B": "A very noisy concert",
                    "C": "Sure, sorry about that.",
                    "D": "No, I'm not going to return it."
                  },
                  "answer": "C",
                  "evidence": "Can you turn down the volume?",
                  "explanation": "对方请求「你能把音量调小一点吗？」，C 项「当然，不好意思（吵到你了）」是最自然得体的回应。",
                  "paraphrase": "Can you turn down the volume?（请求调低音量） → Sure, sorry about that（答应并致歉）",
                  "distractors": {
                    "A": {
                      "type": "语法不匹配",
                      "reason": "it is 无法回应 Can you... 的请求。"
                    },
                    "B": {
                      "type": "话题联想陷阱",
                      "reason": "由 volume 联想到 noisy concert，但不是完整回应。"
                    },
                    "D": {
                      "type": "音近词陷阱",
                      "reason": "用 return 干扰 turn down。"
                    }
                  }
                }
              ]
            },
            {
              "id": "m1_br12",
              "title": "M1 Best Response Q12",
              "start": 117.6,
              "end": 119.6,
              "transcript": "Who is in charge of the event?",
              "phonetics": [
                {
                  "category": "linking",
                  "phrase": "Who is in charge of",
                  "ipa": "/huː ɪz ɪn tʃɑːrdʒ ʌv/",
                  "spoken": "/huːwɪzɪn ˈtʃɑːrdʒəv/",
                  "trap": "Who-is-in 连续辅元连读，of 弱读为 /əv/ 或 /ə/。",
                  "impact": "需要听出固定搭配 in charge of（负责），结合 Who 锁定人名。"
                }
              ],
              "questions": [
                {
                  "qid": "M1_Q12",
                  "num": 12,
                  "stem": "",
                  "options": {
                    "A": "Dr. West.",
                    "B": "In the main hall.",
                    "C": "Sarah can help.",
                    "D": "It's next week."
                  },
                  "answer": "A",
                  "evidence": "Who is in charge of the event?",
                  "explanation": "问「谁负责这场活动？」，A 项直接给出负责人姓名 Dr. West。",
                  "paraphrase": "Who is in charge of the event → Dr. West",
                  "distractors": {
                    "B": {
                      "type": "答非所问(地点)",
                      "reason": "回答的是 Where。"
                    },
                    "C": {
                      "type": "偷换角色(强干扰)",
                      "reason": "虽然提到人名 Sarah，但说的是「Sarah 可以帮忙」，而不是「谁负责」。"
                    },
                    "D": {
                      "type": "答非所问(时间)",
                      "reason": "回答的是 When。"
                    }
                  }
                }
              ]
            }
          ]
        },
        {
          "type": "CON",
          "title": "Part 2 · Conversations",
          "desc": "共 3 段校园/生活对话（Q13–Q18），每段 2 题。",
          "passages": [
            {
              "id": "m1_con1",
              "title": "Conversation 1 · 退换毛衣 (Q13–Q14)",
              "start": 136.4,
              "end": 163.2,
              "transcript": "M: Hi. I need to return this sweater. I bought it yesterday, but it's too small for me.\nF: Sure. Do you have the receipt?\nM: Yes, I have it right here.\nF: Great. We can process the return. Do you want to exchange it for a larger size or get a refund?\nM: I'd like to exchange it, please.\nF: No problem. I will get another in that color for you from our stock.\nM: Thank you.",
              "phonetics": [
                {
                  "category": "flap",
                  "phrase": "bought it yesterday",
                  "ipa": "/bɔːt ɪt ˈjestərdeɪ/",
                  "spoken": "/ˈbɔːɾɪʔ ˈjestərdeɪ/",
                  "trap": "bought 与 it 连读且第一个 t 闪音化为 /ɾ/，第二个 t 喉塞失爆。",
                  "impact": "影响快速听懂背景交代，但核心考点在后半句 too small。"
                },
                {
                  "category": "reduction",
                  "phrase": "want to exchange it",
                  "ipa": "/wɑːnt tuː ɪksˈtʃeɪndʒ ɪt/",
                  "spoken": "/ˈwɑːnə ɪksˈtʃeɪndʒɪt/",
                  "trap": "want to 缩读为 wanna，exchange 与 it 辅元连读。",
                  "impact": "Q14 需要听清店员给的两个选择（换大码 vs 退款）以及男生的决定（exchange it）。"
                },
                {
                  "category": "linking",
                  "phrase": "from our stock",
                  "ipa": "/frʌm ˈaʊər stɑːk/",
                  "spoken": "/frəˈmɑːr stɑːk/",
                  "trap": "from 弱读为 /frəm/ 并与 our 连读，our 弱读成 /ɑːr/，听感接近 frommer stock。",
                  "impact": "这是 Q14 正确答案 C（Check the stock for a larger size）的直接定位词。"
                }
              ],
              "questions": [
                {
                  "qid": "M1_Q13",
                  "num": 13,
                  "stem": "Why is the man returning the sweater?",
                  "options": {
                    "A": "It is damaged.",
                    "B": "It does not fit him.",
                    "C": "He does not like the color.",
                    "D": "He found it cheaper elsewhere."
                  },
                  "answer": "B",
                  "evidence": "I bought it yesterday, but it's too small for me.",
                  "explanation": "男生开门见山说毛衣「对我来说太小了」，对应 B 项「不合身」。",
                  "paraphrase": "it's too small for me → It does not fit him",
                  "distractors": {
                    "A": {
                      "type": "无中生有",
                      "reason": "未提及损坏。"
                    },
                    "C": {
                      "type": "原词误导",
                      "reason": "后文店员说拿「同颜色的另一件（in that color）」，说明他喜欢这个颜色，并非不喜欢。"
                    },
                    "D": {
                      "type": "无中生有",
                      "reason": "未提及别处更便宜。"
                    }
                  }
                },
                {
                  "qid": "M1_Q14",
                  "num": 14,
                  "stem": "What will the woman most likely do next?",
                  "options": {
                    "A": "Speak with the store manager.",
                    "B": "Offer the man a store credit.",
                    "C": "Check the stock for a larger size.",
                    "D": "Print a copy of the man's receipt."
                  },
                  "answer": "C",
                  "evidence": "I will get another in that color for you from our stock.",
                  "explanation": "男生选择换大一码，女店员回应「我去库存里给你拿一件同色的」，对应 C 项。",
                  "paraphrase": "get another...from our stock → Check the stock for a larger size",
                  "distractors": {
                    "A": {
                      "type": "无中生有",
                      "reason": "店员自己就能处理退换，未提经理。"
                    },
                    "B": {
                      "type": "偷换概念",
                      "reason": "店员问的是 refund（退款），且男生选了换货而非代金券。"
                    },
                    "D": {
                      "type": "细节错位",
                      "reason": "男生已经自带小票（I have it right here），无需重打。"
                    }
                  }
                }
              ]
            },
            {
              "id": "m1_con2",
              "title": "Conversation 2 · 晚宴代买食材 (Q15–Q16)",
              "start": 168.0,
              "end": 188.2,
              "transcript": "M: Do you have time to do me a favor?\nF: I'm about to run to the post office, but I can help you after that.\nM: I'm hosting this dinner party tonight and I need to pick up some last minute groceries.\nF: What do you still need?\nM: I need vegetables and ingredients for a dessert. Here's a list.\nF: No problem. I can swing by the market after I've mailed my package.\nM: You're a lifesaver. Thanks a million.",
              "phonetics": [
                {
                  "category": "flap",
                  "phrase": "about to run to",
                  "ipa": "/əˈbaʊt tuː rʌn tuː/",
                  "spoken": "/əˈbaʊʔtə rʌn tə/",
                  "trap": "两个 to 均弱读为 /tə/，about 尾音 t 与 to 同辅音叠合。",
                  "impact": "这是 Q16 的关键顺序词：她「正要去邮局」，之后才去超市！"
                },
                {
                  "category": "linking",
                  "phrase": "pick up some",
                  "ipa": "/pɪk ʌp sʌm/",
                  "spoken": "/ˈpɪkʌp səm/",
                  "trap": "pick up 辅元连读，some 弱读为 /səm/。",
                  "impact": "理解男生要临时买菜（groceries）的背景。"
                },
                {
                  "category": "reduction",
                  "phrase": "after I've mailed",
                  "ipa": "/ˈæftər aɪv meɪld/",
                  "spoken": "/ˈæftəraɪv meɪld/",
                  "trap": "after 与 I've 连读极快，I've 中的 /v/ 很轻。",
                  "impact": "再次印证先后顺序：先去邮局寄包裹（next），再去市场买菜（after that）！"
                }
              ],
              "questions": [
                {
                  "qid": "M1_Q15",
                  "num": 15,
                  "stem": "What is the man doing later today?",
                  "options": {
                    "A": "Going to a restaurant.",
                    "B": "Hosting a dinner party.",
                    "C": "Preparing a meal for his family.",
                    "D": "Having a meal at the woman's home."
                  },
                  "answer": "B",
                  "evidence": "I'm hosting this dinner party tonight",
                  "explanation": "男生明确表示今晚要举办晚宴（hosting this dinner party tonight），直接对应 B 项。",
                  "paraphrase": "hosting this dinner party tonight → Hosting a dinner party",
                  "distractors": {
                    "A": {
                      "type": "无中生有",
                      "reason": "是在家办晚宴买食材，不是去餐厅。"
                    },
                    "C": {
                      "type": "偷换对象",
                      "reason": "原文说是 dinner party，未说是给家人做饭。"
                    },
                    "D": {
                      "type": "主体反转",
                      "reason": "是男生办晚宴，不是去女生家吃饭。"
                    }
                  }
                },
                {
                  "qid": "M1_Q16",
                  "num": 16,
                  "stem": "What is the woman likely to do next?",
                  "options": {
                    "A": "Make a shopping list for the man.",
                    "B": "Buy groceries for the man.",
                    "C": "Go to the post office.",
                    "D": "Help the man make a dessert."
                  },
                  "answer": "C",
                  "evidence": "I'm about to run to the post office, but I can help you after that.",
                  "explanation": "注意时间顺序陷阱！女生说了两次「先去邮局寄包裹，寄完之后（after that / after I've mailed my package）再顺路去超市」，所以她「接下来（next）」最先做的是去邮局（C）。",
                  "paraphrase": "about to run to the post office + after I've mailed my package → Go to the post office (first)",
                  "distractors": {
                    "A": {
                      "type": "主体反转",
                      "reason": "清单是男生已经写好递给她的（Here's a list）。"
                    },
                    "B": {
                      "type": "时间顺序陷阱(强干扰)",
                      "reason": "买菜是在去完邮局「之后」才做的事，不是 next！"
                    },
                    "D": {
                      "type": "过度推断",
                      "reason": "只帮忙买甜点食材，未说帮忙做甜点。"
                    }
                  }
                }
              ]
            },
            {
              "id": "m1_con3",
              "title": "Conversation 3 · 公园交响音乐会 (Q17–Q18)",
              "start": 203.5,
              "end": 234.2,
              "transcript": "M: Have you heard about the concert that the university orchestra is putting on in the park? I know you're a big fan of classical music.\nF: I am. And I'm already going with a group of friends. You should come with us.\nM: Thanks, I'd love to. So how much are tickets?\nF: You only have to pay if you sit in the seats up close near the stage. We're all going to bring blankets and just sit on the grass a little farther back.\nM: Good idea. I'll bring a blanket too.",
              "phonetics": [
                {
                  "category": "linking",
                  "phrase": "putting on in the park",
                  "ipa": "/ˈpʊtɪŋ ɑːn ɪn ðə pɑːrk/",
                  "spoken": "/ˈpʊɾɪŋɑːnɪn ðə pɑːrk/",
                  "trap": "putting 闪音化 + 与 on/in 连续连读，putting on（举办演出）容易听成普通动词 put。",
                  "impact": "需要听出「大学交响乐团在公园举办音乐会」这一核心事件。"
                },
                {
                  "category": "reduction",
                  "phrase": "going to bring",
                  "ipa": "/ˈɡoʊɪŋ tuː brɪŋ/",
                  "spoken": "/ˈɡʌnə brɪŋ/",
                  "trap": "going to 经典缩读 gonna。",
                  "impact": "衔接下句 sit on the grass，是 Q18 推理「带毯子 = 和大家坐草坪免费区」的前提。"
                }
              ],
              "questions": [
                {
                  "qid": "M1_Q17",
                  "num": 17,
                  "stem": "What are the man and the woman talking about?",
                  "options": {
                    "A": "The location of a new park.",
                    "B": "Their favorite types of music.",
                    "C": "Their plans to attend an event.",
                    "D": "The best places to listen to music."
                  },
                  "answer": "C",
                  "evidence": "Have you heard about the concert that the university orchestra is putting on in the park?",
                  "explanation": "两人围绕「去参加公园里的大学交响音乐会」聊了同行安排、票价和坐草坪带毯子的计划，对应 C 项。",
                  "paraphrase": "concert...going with a group of friends...come with us → Their plans to attend an event",
                  "distractors": {
                    "A": {
                      "type": "原词偏题",
                      "reason": "park 只是音乐会地点，不是讨论新公园位置。"
                    },
                    "B": {
                      "type": "局部细节",
                      "reason": "只顺带提了一句她是古典乐迷，不是整段主旨。"
                    },
                    "D": {
                      "type": "过度泛化",
                      "reason": "不是泛谈听音乐的最佳场所，而是具体一场活动。"
                    }
                  }
                },
                {
                  "qid": "M1_Q18",
                  "num": 18,
                  "stem": "What does the man imply when he says, \"I'll bring a blanket too\"?",
                  "options": {
                    "A": "He is worried that he might get cold.",
                    "B": "He thinks the tickets are too expensive.",
                    "C": "He would like a seat close to the stage.",
                    "D": "He will sit in the grass with the woman's friends."
                  },
                  "answer": "D",
                  "evidence": "We're all going to bring blankets and just sit on the grass a little farther back. M: Good idea. I'll bring a blanket too.",
                  "explanation": "女生解释说靠舞台座位要买票，他们打算带毯子坐后面草坪（免费），男生说「好主意，我也带条毯子」，言下之意就是接受提议、和她们一起坐草坪。",
                  "paraphrase": "Good idea. I'll bring a blanket too → He will sit in the grass with the woman's friends",
                  "distractors": {
                    "A": {
                      "type": "字面曲解(强干扰)",
                      "reason": "毯子在语境中是铺在草地上坐的野餐垫，不是用来保暖的。"
                    },
                    "B": {
                      "type": "过度推断",
                      "reason": "女生根本没报票价，男生不可能觉得票太贵。"
                    },
                    "C": {
                      "type": "反向干扰",
                      "reason": "带毯子正是为了坐后面草坪，而不是买舞台近座。"
                    }
                  }
                }
              ]
            }
          ]
        },
        {
          "type": "ANN",
          "title": "Part 3 · Announcements",
          "desc": "共 3 段校园通知（Q19–Q24），每段 2 题。",
          "passages": [
            {
              "id": "m1_ann1",
              "title": "Announcement 1 · 校园艺术展导览 (Q19–Q20)",
              "start": 238.0,
              "end": 270.5,
              "transcript": "Thank you for touring this special collection of paintings we recently acquired from a donor. We're going to begin with late 18th century works in the hallway on your left. We'll then proceed to early 19th century in the next room and finish with the modern art collection on the next floor. But first, I'll pass out a detailed map of the collection, which includes some artist information on the back.",
              "phonetics": [
                {
                  "category": "linking",
                  "phrase": "acquired from a donor",
                  "ipa": "/əˈkwaɪərd frʌm ə ˈdoʊnər/",
                  "spoken": "/əˈkwaɪər frəmə ˈdoʊnər/",
                  "trap": "from a 连读为 /frəmə/，donor 容易被听成生词（连 Whisper 都差点听成 Adona）。",
                  "impact": "听到 donor 容易误选 D 项（request donations），其实这里是「获赠自捐赠者」而非募捐！"
                },
                {
                  "category": "linking",
                  "phrase": "pass out a detailed map",
                  "ipa": "/pæs aʊt ə ˈdiːteɪld mæp/",
                  "spoken": "/pæˈsaʊɾə ˈdiːteɪl mæp/",
                  "trap": "pass-out-a 连续连读 + t 闪音化，detailed 尾音 d 失爆。",
                  "impact": "这是 Q20（下一步做什么）的直接答案：分发纸质地图与艺术家介绍。"
                }
              ],
              "questions": [
                {
                  "qid": "M1_Q19",
                  "num": 19,
                  "stem": "What is the purpose of the announcement?",
                  "options": {
                    "A": "To ask for volunteers.",
                    "B": "To give information about a museum's history.",
                    "C": "To explain the plan for a tour.",
                    "D": "To request donations."
                  },
                  "answer": "C",
                  "evidence": "We're going to begin with late 18th century works in the hallway on your left. We'll then proceed to early 19th century in the next room and finish with the modern art collection on the next floor.",
                  "explanation": "通知依次说明了参观路线：先看左侧走廊18世纪末画作 → 接着隔壁房间19世纪初 → 最后楼上现代艺术，主旨是介绍导览行程安排（C）。",
                  "paraphrase": "begin with...then proceed to...finish with... → explain the plan for a tour",
                  "distractors": {
                    "A": {
                      "type": "无中生有",
                      "reason": "未招募志愿者。"
                    },
                    "B": {
                      "type": "偷换概念",
                      "reason": "18/19世纪是画作年代，不是博物馆建馆历史。"
                    },
                    "D": {
                      "type": "原词陷阱(donor)",
                      "reason": "听到 donor 误以为在请求捐款（donations）。"
                    }
                  }
                },
                {
                  "qid": "M1_Q20",
                  "num": 20,
                  "stem": "What will the speaker probably do next?",
                  "options": {
                    "A": "Take students to the next floor.",
                    "B": "Discuss an artist.",
                    "C": "Collect feedback from visitors.",
                    "D": "Hand out some printed information."
                  },
                  "answer": "D",
                  "evidence": "But first, I'll pass out a detailed map of the collection, which includes some artist information on the back.",
                  "explanation": "结尾转折信号词 But first 引出最先要做的动作：发一份详细藏品地图（背面印有艺术家信息），同义替换为 D 项「分发纸质资料」。",
                  "paraphrase": "pass out a detailed map...with artist information on the back → Hand out some printed information",
                  "distractors": {
                    "A": {
                      "type": "时间顺序陷阱",
                      "reason": "去楼上是最后一步（finish with），不是下一步。"
                    },
                    "B": {
                      "type": "偷换动作",
                      "reason": "艺术家信息印在地图背面，不是现在口头讲解。"
                    },
                    "C": {
                      "type": "无中生有",
                      "reason": "未提及收集反馈。"
                    }
                  }
                }
              ]
            },
            {
              "id": "m1_ann2",
              "title": "Announcement 2 · 客座教授环保讲座 (Q21–Q22)",
              "start": 273.5,
              "end": 307.5,
              "transcript": "I'm pleased to announce that we'll have a guest speaker next week as part of our unit on environmental policy. Dr. Maya Tan will join us on Thursday and she'll be speaking about international climate agreements, the role of youth activism, and current challenges in global sustainability efforts. There will be time for questions at the end, so feel free to prepare some in advance. This talk should give you valuable insights for your upcoming group project, so please make sure to be there.",
              "phonetics": [
                {
                  "category": "linking",
                  "phrase": "as part of our unit on",
                  "ipa": "/æz pɑːrt ʌv ˈaʊər ˈjuːnɪt ɑːn/",
                  "spoken": "/əz ˈpɑːrɾəvɑːr ˈjuːnɪɾɑːn/",
                  "trap": "两处 flap t（part of, unit on）+ 连续辅元连读，整串词像滑冰一样一带而过。",
                  "impact": "紧接着的 environmental policy 和 international climate agreements 是 Q21 的核心线索。"
                },
                {
                  "category": "elision",
                  "phrase": "prepare some in advance",
                  "ipa": "/prɪˈper sʌm ɪn ədˈvæns/",
                  "spoken": "/prɪˈper səmɪnədˈvæns/",
                  "trap": "some-in-advance 连续连读，in 弱读为 /ɪn/。",
                  "impact": "理解讲座互动环节。"
                }
              ],
              "questions": [
                {
                  "qid": "M1_Q21",
                  "num": 21,
                  "stem": "What field does the guest speaker most likely work in?",
                  "options": {
                    "A": "Climate policy.",
                    "B": "Marine biology.",
                    "C": "Urban studies.",
                    "D": "Public health."
                  },
                  "answer": "A",
                  "evidence": "as part of our unit on environmental policy. Dr. Maya Tan will join us on Thursday and she'll be speaking about international climate agreements",
                  "explanation": "该讲座属于「环境政策」单元，演讲主题涵盖国际气候协议、青年行动与全球可持续发展挑战，明显属于气候政策领域（A）。",
                  "paraphrase": "environmental policy + international climate agreements → Climate policy",
                  "distractors": {
                    "B": {
                      "type": "无中生有",
                      "reason": "未涉及海洋生物。"
                    },
                    "C": {
                      "type": "无中生有",
                      "reason": "未涉及城市研究。"
                    },
                    "D": {
                      "type": "无中生有",
                      "reason": "未涉及公共卫生。"
                    }
                  }
                },
                {
                  "qid": "M1_Q22",
                  "num": 22,
                  "stem": "What does the speaker imply about the guest lecturer's talk?",
                  "options": {
                    "A": "It will be useful for an upcoming project.",
                    "B": "It will replace a required assignment.",
                    "C": "It will be recorded and posted online.",
                    "D": "It has been given in other classes."
                  },
                  "answer": "A",
                  "evidence": "This talk should give you valuable insights for your upcoming group project, so please make sure to be there.",
                  "explanation": "结尾强调「这场讲座能为你们即将开展的小组项目提供宝贵见解」，对应 A 项。",
                  "paraphrase": "give you valuable insights for your upcoming group project → be useful for an upcoming project",
                  "distractors": {
                    "B": {
                      "type": "无中生有",
                      "reason": "不会替代必做作业。"
                    },
                    "C": {
                      "type": "反向推断",
                      "reason": "正因为不会录播，老师才强调 make sure to be there。"
                    },
                    "D": {
                      "type": "无中生有",
                      "reason": "未提及在其他班讲过。"
                    }
                  }
                }
              ]
            },
            {
              "id": "m1_ann3",
              "title": "Announcement 3 · 商科独立研究课程 (Q23–Q24)",
              "start": 312.0,
              "end": 351.8,
              "transcript": "As you know, this is the final course required for your business degree. The course will operate as an independent study. You will each select an area of focus that interests you. Some examples are available on my website. Then, every week, you'll be required to submit short essays that respond to questions I give you on this topic. You'll need to refer to what you've learned in your other business courses so you can cite theories or strategies that support your responses.",
              "phonetics": [
                {
                  "category": "linking",
                  "phrase": "operate as an independent",
                  "ipa": "/ˈɑːpəreɪt æz ən ˌɪndɪˈpendənt/",
                  "spoken": "/ˈɑːpəreɪɾəzən ˌɪndɪˈpenənt/",
                  "trap": "operate 尾音 t 闪音化连读 as an，independent 中的 d 常弱化。",
                  "impact": "影响抓取课程形式（独立研究）。"
                },
                {
                  "category": "assimilation",
                  "phrase": "what you've learned",
                  "ipa": "/wʌt juːv lɜːrnd/",
                  "spoken": "/ˈwʌtʃəv lɜːrnd/",
                  "trap": "t + y 同化为 /tʃ/，you've 缩读极快，听感类似 watch-of learned。",
                  "impact": "这是 Q24 的关键定位句：引用「在其他商科课程中学到的内容」→ 选 B（work from previous classes）。"
                }
              ],
              "questions": [
                {
                  "qid": "M1_Q23",
                  "num": 23,
                  "stem": "What is available on the speaker's website?",
                  "options": {
                    "A": "Some topic ideas.",
                    "B": "Some examples of essays.",
                    "C": "An updated course schedule.",
                    "D": "A new degree requirement."
                  },
                  "answer": "A",
                  "evidence": "You will each select an area of focus that interests you. Some examples are available on my website.",
                  "explanation": "注意指代关系！Some examples 指代的是前一句的「an area of focus（研究选题方向）」，而不是后一句才提到的 short essays，因此选 A（一些选题思路）。",
                  "paraphrase": "select an area of focus...Some examples are available on my website → Some topic ideas",
                  "distractors": {
                    "B": {
                      "type": "指代错位(极强干扰)",
                      "reason": "很多人听到 examples + 后文的 essays 就误选 B，但 examples 紧跟在 select an area of focus 之后，指选题范例！"
                    },
                    "C": {
                      "type": "无中生有",
                      "reason": "未提及课程表更新。"
                    },
                    "D": {
                      "type": "原词拼凑",
                      "reason": "开头只说这是学位最后一门必修课，不是新学位要求。"
                    }
                  }
                },
                {
                  "qid": "M1_Q24",
                  "num": 24,
                  "stem": "Where should the listeners look for theories and strategies?",
                  "options": {
                    "A": "In books assigned by the speaker.",
                    "B": "In work from previous classes.",
                    "C": "In the university library.",
                    "D": "On an academic website."
                  },
                  "answer": "B",
                  "evidence": "You'll need to refer to what you've learned in your other business courses so you can cite theories or strategies that support your responses.",
                  "explanation": "老师要求学生参考「在其他商科课程里学过的内容（what you've learned in your other business courses）」来引用理论和策略，对应 B 项「以前课程的学习内容」。",
                  "paraphrase": "what you've learned in your other business courses → work from previous classes",
                  "distractors": {
                    "A": {
                      "type": "无中生有",
                      "reason": "未提及指定教材。"
                    },
                    "C": {
                      "type": "常识联想陷阱",
                      "reason": "容易按常识联想到去图书馆查理论。"
                    },
                    "D": {
                      "type": "细节错位",
                      "reason": "网站上只有选题范例，不是理论库。"
                    }
                  }
                }
              ]
            }
          ]
        },
        {
          "type": "Talk",
          "title": "Part 4 · Academic Talks",
          "desc": "共 2 篇学术讲座/播客（Q25–Q32），每篇 4 题。",
          "passages": [
            {
              "id": "m1_talk1",
              "title": "Academic Talk 1 · 物理课：骑自行车与惯性定律 (Q25–Q28)",
              "start": 351.8,
              "end": 448.0,
              "transcript": "We've been talking about the law of inertia. An object moving in a straight line will continue to move in a straight line unless it is acted upon by another force.\n\nSo what does this mean in the real world? Let's look at something many people do all the time — riding a bicycle. Think about riding along in a straight line, once the bike is moving, inertia will keep it going in a straight line.\n\nBut we don't just ride in straight lines, do we? We turn at corners and steer around things that are in our way. So how do you get the bicycle not to go straight? Easy, right? Don't you just need to turn the front wheel in the direction you want to turn?\n\nIn fact, if you only turn the front wheel, you're likely to end up on the pavement. The wheel will turn, but because of inertia, your body and the rest of the bike will want to keep moving straight ahead.\n\nSo how does a cyclist avoid this? The key is to lean in. Weight needs to shift in the direction of the turn so that the force of gravity can work against the force of inertia.\n\nProfessional cyclists who move at high speeds need to hit a sweet spot. They must lean more to keep their bicycles from sliding out of turns, but not too much. At a certain point, gravity will bring both rider and bicycle down to the ground.",
              "phonetics": [
                {
                  "category": "linking",
                  "phrase": "acted upon by",
                  "ipa": "/ˈæktɪd əˈpɑːn baɪ/",
                  "spoken": "/ˈæktɪɾəˈpɑːn baɪ/",
                  "trap": "acted 尾音 d 闪音化并与 upon 辅元连读，学术定义句语速较连贯。",
                  "impact": "理解惯性定律的核心条件「除非受外力作用」。"
                },
                {
                  "category": "assimilation",
                  "phrase": "Don't you just need to",
                  "ipa": "/doʊnt juː dʒʌst niːd tuː/",
                  "spoken": "/ˈdoʊntʃə dʒəs niːɾə/",
                  "trap": "Don't you 同化为 /doʊntʃə/，just 尾音 t 失爆，need to 缩读连成 /niːɾə/。",
                  "impact": "这是讲师设下的反问修辞（Easy, right?），紧接着 In fact 反转引出 Q26 答案！"
                },
                {
                  "category": "linking",
                  "phrase": "end up on the pavement",
                  "ipa": "/end ʌp ɑːn ðə ˈpeɪvmənt/",
                  "spoken": "/enˈdʌpɑːn ðə ˈpeɪvmənt/",
                  "trap": "end-up-on 三词连读，意为「摔在路面上」。",
                  "impact": "理解「只转车把会摔倒」，对应 Q27 倾斜身体能「避免摔倒（avoid falling down）」。"
                },
                {
                  "category": "stress",
                  "phrase": "hit a sweet spot",
                  "ipa": "/hɪt ə swiːt spɑːt/",
                  "spoken": "/hɪɾə swiːʔ spɑːt/",
                  "trap": "习语「找到最佳平衡点」，hit a 闪音连读，sweet 尾音 t 失爆。",
                  "impact": "直接对应 Q28 正确答案 C（shift their weight just enough 恰到好处地转移重心）。"
                }
              ],
              "questions": [
                {
                  "qid": "M1_Q25",
                  "num": 25,
                  "stem": "What is the purpose of the talk?",
                  "options": {
                    "A": "To show how easy it is to conduct a physics experiment.",
                    "B": "To describe the discovery of a law of physics.",
                    "C": "To explain two physical forces acting on a moving bicycle.",
                    "D": "To offer reasons why many physicists like bicycle riding."
                  },
                  "answer": "C",
                  "evidence": "Weight needs to shift in the direction of the turn so that the force of gravity can work against the force of inertia.",
                  "explanation": "全篇以骑自行车转弯为例，解释了「惯性力（force of inertia）」与「重力（force of gravity）」这两种物理力如何共同作用于移动中的自行车，选 C。",
                  "paraphrase": "force of gravity + force of inertia acting on riding a bicycle → two physical forces acting on a moving bicycle",
                  "distractors": {
                    "A": {
                      "type": "无中生有",
                      "reason": "并非讲物理实验多简单。"
                    },
                    "B": {
                      "type": "偷换角度",
                      "reason": "未讲述惯性定律是如何被「发现」的历史。"
                    },
                    "D": {
                      "type": "无中生有",
                      "reason": "未提物理学家喜欢骑车。"
                    }
                  }
                },
                {
                  "qid": "M1_Q26",
                  "num": 26,
                  "stem": "What does the speaker suggest about turning?",
                  "options": {
                    "A": "It is more complicated than it seems.",
                    "B": "It is the hardest skill to learn.",
                    "C": "It is easier to turn right than left.",
                    "D": "It is important to go slowly."
                  },
                  "answer": "A",
                  "evidence": "Easy, right? Don't you just need to turn the front wheel in the direction you want to turn? In fact, if you only turn the front wheel, you're likely to end up on the pavement.",
                  "explanation": "讲师先反问「很简单对吧？只要转前轮就行了吗？」，随即用 In fact 反转说明只转前轮会摔倒，还必须配合身体倾斜平衡惯性与重力——暗示转弯比看起来复杂得多（A）。",
                  "paraphrase": "Easy, right?...In fact, if you only turn the front wheel, you're likely to end up on the pavement → more complicated than it seems",
                  "distractors": {
                    "B": {
                      "type": "极端绝对词",
                      "reason": "未说是「最难学的技能」。"
                    },
                    "C": {
                      "type": "无中生有",
                      "reason": "未对比左右转弯。"
                    },
                    "D": {
                      "type": "过度推断",
                      "reason": "提到职业车手高速转弯要多倾斜，但并未建议减速慢行。"
                    }
                  }
                },
                {
                  "qid": "M1_Q27",
                  "num": 27,
                  "stem": "What does leaning in help a cyclist to do?",
                  "options": {
                    "A": "Go faster.",
                    "B": "Avoid falling down.",
                    "C": "See more clearly around corners.",
                    "D": "Prevent uneven wear on the wheels."
                  },
                  "answer": "B",
                  "evidence": "if you only turn the front wheel, you're likely to end up on the pavement...So how does a cyclist avoid this? The key is to lean in.",
                  "explanation": "前文说只转前轮会摔在路面上（end up on the pavement），紧接着问「骑车人如何避免这种情况？关键是向内倾斜（lean in）」，因此倾斜是为了避免摔倒（B）。",
                  "paraphrase": "avoid [ending up on the pavement] → Avoid falling down",
                  "distractors": {
                    "A": {
                      "type": "无中生有",
                      "reason": "倾斜是为了抵消惯性防摔，不是为了加速。"
                    },
                    "C": {
                      "type": "无中生有",
                      "reason": "未提及视野。"
                    },
                    "D": {
                      "type": "无中生有",
                      "reason": "未提及轮胎磨损。"
                    }
                  }
                },
                {
                  "qid": "M1_Q28",
                  "num": 28,
                  "stem": "What do professional cyclists try to do when turning?",
                  "options": {
                    "A": "Slide out significantly on some turns in the road.",
                    "B": "Keep their bikes relatively upright at high speeds.",
                    "C": "Shift their weight just enough to work against inertia.",
                    "D": "Change the direction of only their front wheel."
                  },
                  "answer": "C",
                  "evidence": "Professional cyclists who move at high speeds need to hit a sweet spot. They must lean more to keep their bicycles from sliding out of turns, but not too much.",
                  "explanation": "职业车手需要找到「最佳平衡点（sweet spot）」：倾斜得足够抵消惯性、防止侧滑，又不能过度倾斜而被重力拉倒——即 C 项「恰到好处地转移重心来对抗惯性」。",
                  "paraphrase": "hit a sweet spot...lean more...but not too much → Shift their weight just enough to work against inertia",
                  "distractors": {
                    "A": {
                      "type": "反向干扰",
                      "reason": "是要「防止」侧滑（keep...from sliding out），不是故意侧滑。"
                    },
                    "B": {
                      "type": "反向干扰",
                      "reason": "高速时必须倾斜更多（lean more），而非保持直立。"
                    },
                    "D": {
                      "type": "反向干扰",
                      "reason": "只转前轮是前面否定的错误做法。"
                    }
                  }
                }
              ]
            },
            {
              "id": "m1_talk2",
              "title": "Academic Talk 2 · 商业播客：精益创业法 Lean Startup (Q29–Q32)",
              "start": 451.0,
              "end": 575.5,
              "transcript": "When launching a new business, entrepreneurs face countless decisions, from choosing a target market to deciding which features to include in their first product. These choices can be overwhelming, especially when resources are limited and time is short. To address these challenges, some startups adopt a strategy that emphasizes speed, experimentation, and customer feedback.\n\nThis approach, known as the Lean Startup methodology, was popularized by Eric Ries and has gained traction in the tech world and beyond. One of its core practices is building a minimum viable product, or MVP. This is a basic version of a new product that can be released quickly to gather feedback from early users. The goal is to learn what works and what doesn't, so that future development is guided by actual user experience rather than assumptions.\n\nAnother key principle is validated learning. Instead of doing traditional market research like surveys or focus groups, entrepreneurs test their ideas by putting the product out in the real world. This helps them figure out whether their product actually meets the needs of their customers.\n\nIn all fairness, I should point out that this approach isn't perfect. Rapid iteration and constant feedback can sometimes lead to confusion or a lack of clear direction. And in the pursuit of efficiency, some teams may cut corners, which could affect product quality. Still, many entrepreneurs find the Lean Startup methodology helpful for navigating the uncertainties of launching a new business.",
              "phonetics": [
                {
                  "category": "stress",
                  "phrase": "entrepreneurs",
                  "ipa": "/ˌɑːntrəprəˈnɜːrz/",
                  "spoken": "/ˌɑːntrəprəˈnɜːrz/",
                  "trap": "法语借词，重音在最后音节 -neurs，初听容易反应不过来是「创业者」。",
                  "impact": "高频商科主题词，决定能否第一时间锁定商业决策场景。"
                },
                {
                  "category": "linking",
                  "phrase": "gained traction in",
                  "ipa": "/ɡeɪnd ˈtrækʃən ɪn/",
                  "spoken": "/ɡeɪn ˈtrækʃənɪn/",
                  "trap": "gained 尾音 d 失爆，traction in 连读；gain traction 意为「流行/获得认可」。",
                  "impact": "理解精益创业法在科技界以外也广受欢迎。"
                },
                {
                  "category": "flap",
                  "phrase": "putting the product out",
                  "ipa": "/ˈpʊtɪŋ ðə ˈprɑːdʌkt aʊt/",
                  "spoken": "/ˈpʊɾɪŋ ðə ˈprɑːdʌkˌtaʊt/",
                  "trap": "putting 闪音化，product out 辅元连读，意为「把产品投放到真实市场」。",
                  "impact": "紧接在 validated learning 后，直接解释 Q31 的验证式学习机制。"
                },
                {
                  "category": "elision",
                  "phrase": "cut corners",
                  "ipa": "/kʌt ˈkɔːrnərz/",
                  "spoken": "/kʌʔ ˈkɔːrnərz/",
                  "trap": "cut 尾音 t 喉塞失爆；习语「偷工减料」。",
                  "impact": "定位末段「局限性/缺点（drawbacks）」，对应 Q32 讲师提及缺点的目的。"
                }
              ],
              "questions": [
                {
                  "qid": "M1_Q29",
                  "num": 29,
                  "stem": "What is the main topic of the talk?",
                  "options": {
                    "A": "The benefits of traditional market research.",
                    "B": "The principles of the lean start-up methodology.",
                    "C": "An approach to making business decisions.",
                    "D": "The challenges of product development."
                  },
                  "answer": "C",
                  "evidence": "When launching a new business, entrepreneurs face countless decisions...To address these challenges, some startups adopt a strategy...This approach, known as the Lean Startup methodology",
                  "explanation": "【教研重点关注】官方答案给的是 C「一种做商业决策的方法」。开头先引出创业者面临无数商业决策（countless decisions），随后介绍精益创业法作为应对决策挑战的策略，并且后文不仅讲了原则，还讲了缺点（drawbacks），因此官方认为 C 比只覆盖「principles」的 B 更宏观准确。 【教研争议提示】全文核心围绕“Lean Startup methodology”及其核心实践/原则（MVP、validated learning）展开，B项最精准；但首段以创业者面临“countless decisions”引出该“approach”，末段亦涉及其局限性，故原答案C（一种商业决策方法）虽偏泛但也有一定依据，建议标为争议题由教师酌情采用B。",
                  "paraphrase": "face countless decisions...adopt a strategy / This approach (Lean Startup) → An approach to making business decisions",
                  "distractors": {
                    "A": {
                      "type": "反向细节",
                      "reason": "传统调研仅作为对比被一笔带过，且未强调其好处。"
                    },
                    "B": {
                      "type": "教研强干扰项",
                      "reason": "B 项极具迷惑性！但注意原文最后一段专门讲了该方法的「缺点与风险（isn't perfect）」，超出了「principles（原则）」的范围，且开篇落脚点是应对 business decisions，故官方选 C。"
                    },
                    "D": {
                      "type": "局部细节",
                      "reason": "产品开发挑战只是开头引入背景。"
                    }
                  }
                },
                {
                  "qid": "M1_Q30",
                  "num": 30,
                  "stem": "According to the talk, what is a minimum viable product, or MVP?",
                  "options": {
                    "A": "A concept created to attract investors before product development begins.",
                    "B": "An early version of a product used for internal testing only.",
                    "C": "A basic version of a product that can be released quickly.",
                    "D": "A product with complete features designed for final release."
                  },
                  "answer": "C",
                  "evidence": "This is a basic version of a new product that can be released quickly to gather feedback from early users.",
                  "explanation": "原文给出精准定义：「一种可以快速发布、以收集早期用户反馈的新产品基础版本」，与 C 项几乎原句对应。",
                  "paraphrase": "a basic version of a new product that can be released quickly → A basic version of a product that can be released quickly",
                  "distractors": {
                    "A": {
                      "type": "无中生有",
                      "reason": "未提吸引投资人。"
                    },
                    "B": {
                      "type": "偷换范围",
                      "reason": "是发给「早期用户（early users）」，不是仅供内部测试（internal testing only）。"
                    },
                    "D": {
                      "type": "反向干扰",
                      "reason": "是基础版（basic），不是全功能最终版（complete features）。"
                    }
                  }
                },
                {
                  "qid": "M1_Q31",
                  "num": 31,
                  "stem": "What does the speaker imply about validated learning?",
                  "options": {
                    "A": "It helps ensure that the product meets buyers' needs.",
                    "B": "It is less effective than traditional methods.",
                    "C": "It involves giving surveys about two products.",
                    "D": "It relies on extensive market research."
                  },
                  "answer": "A",
                  "evidence": "This helps them figure out whether their product actually meets the needs of their customers.",
                  "explanation": "把产品投放到真实世界测试，能帮助创业者弄清楚产品是否真正满足顾客需求（meets the needs of their customers），对应 A 项（customers → buyers）。",
                  "paraphrase": "meets the needs of their customers → meets buyers' needs",
                  "distractors": {
                    "B": {
                      "type": "反向干扰",
                      "reason": "原文是用来替代传统调研，未说不如传统方法有效。"
                    },
                    "C": {
                      "type": "反向细节",
                      "reason": "原文明确说「Instead of doing traditional market research like surveys」，是不做问卷！"
                    },
                    "D": {
                      "type": "反向细节",
                      "reason": "同上，恰好不依赖大规模传统市场调研。"
                    }
                  }
                },
                {
                  "qid": "M1_Q32",
                  "num": 32,
                  "stem": "Why does the speaker mention the drawbacks of the lean start-up approach?",
                  "options": {
                    "A": "To show that the approach is not suitable for all businesses.",
                    "B": "To contrast the approach with traditional product-development methods.",
                    "C": "To provide a balanced view of the approach.",
                    "D": "To suggest that drawbacks should be addressed before a product launch."
                  },
                  "answer": "C",
                  "evidence": "In all fairness, I should point out that this approach isn't perfect...Still, many entrepreneurs find the Lean Startup methodology helpful",
                  "explanation": "开头信号词「In all fairness（公平地说）」+ 结尾「Still, many entrepreneurs find...helpful（尽管如此，它仍很有用）」，典型的客观看待优缺点结构，目的是提供全面平衡的视角（C）。",
                  "paraphrase": "In all fairness...isn't perfect...Still...helpful → provide a balanced view",
                  "distractors": {
                    "A": {
                      "type": "过度推断",
                      "reason": "未按行业划分适用与否。"
                    },
                    "B": {
                      "type": "细节错位",
                      "reason": "该段未与传统开发模式做对比。"
                    },
                    "D": {
                      "type": "无中生有",
                      "reason": "未建议在发布前解决所有缺点。"
                    }
                  }
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "M2",
      "title": "Module 2",
      "questionCount": 15,
      "audioUrl": "audio/t1/M2.mp3",
      "sections": [
        {
          "type": "BR",
          "title": "Part 1 · Listen and Choose a Response",
          "desc": "共 3 题（Q1–Q3）：听一句校园问句，选出最自然得体的回应。",
          "passages": [
            {
              "id": "m2_br1",
              "title": "M2 Best Response Q1",
              "start": 50.1,
              "end": 52.3,
              "transcript": "Who forgot to turn off the lights?",
              "phonetics": [
                {
                  "category": "elision",
                  "phrase": "forgot to turn off",
                  "ipa": "/fərˈɡɑːt tuː tɜːrn ɔːf/",
                  "spoken": "/fərˈɡɑːʔtə tɜːrˈnɔːf/",
                  "trap": "forgot 尾音 t 与 to 叠合，to 弱读为 /tə/，turn off 辅元连读。",
                  "impact": "听到 lights 容易被 A（flashlight）和 B（light bulbs）的原词陷阱干扰。"
                }
              ],
              "questions": [
                {
                  "qid": "M2_Q1",
                  "num": 1,
                  "stem": "",
                  "options": {
                    "A": "Bruce had a flashlight.",
                    "B": "The school office will send more light bulbs.",
                    "C": "The cleaning crew finished all the rooms.",
                    "D": "Annie needed to leave in a hurry."
                  },
                  "answer": "D",
                  "evidence": "Who forgot to turn off the lights?",
                  "explanation": "问「谁忘了关灯？」，D 项「Annie 刚才急着要走」用间接语用方式暗示是 Annie 走得太匆忙忘了关灯（典型的「间接归因回应」）。",
                  "paraphrase": "Who forgot to turn off the lights? → Annie needed to leave in a hurry（暗示是 Annie 匆忙离开忘关的）",
                  "distractors": {
                    "A": {
                      "type": "原词陷阱(light)",
                      "reason": "借用 flashlight 干扰 lights，且有手电筒和忘关灯无关。"
                    },
                    "B": {
                      "type": "原词陷阱(light)",
                      "reason": "借用 light bulbs（灯泡）干扰 lights。"
                    },
                    "C": {
                      "type": "答非所问",
                      "reason": "说保洁打扫完了房间，未回应谁忘关灯。"
                    }
                  }
                }
              ]
            },
            {
              "id": "m2_br2",
              "title": "M2 Best Response Q2",
              "start": 55.1,
              "end": 58.4,
              "transcript": "Would you like to eat at the west dining hall tonight?",
              "phonetics": [
                {
                  "category": "assimilation",
                  "phrase": "Would you like to",
                  "ipa": "/wʊd juː laɪk tuː/",
                  "spoken": "/ˈwʊdʒə laɪktə/",
                  "trap": "经典同化 Would you → /ˈwʊdʒə/，like to 缩读为 /laɪktə/。",
                  "impact": "需要立刻识别出这是「发出邀请（Would you like to...）」，回应通常是接受、婉拒或先查日程。"
                },
                {
                  "category": "flap",
                  "phrase": "eat at the",
                  "ipa": "/iːt æt ðə/",
                  "spoken": "/ˈiːɾəʔ ðə/",
                  "trap": "eat 与 at 闪音连读，at 弱读且尾音 t 失爆。",
                  "impact": "若没听清 eat at the dining hall，容易被 B（新餐厅）和 C（那家商店）干扰。"
                }
              ],
              "questions": [
                {
                  "qid": "M2_Q2",
                  "num": 2,
                  "stem": "",
                  "options": {
                    "A": "My apartment is too small.",
                    "B": "The new restaurant is open.",
                    "C": "I've never been to that store.",
                    "D": "I'll check my schedule."
                  },
                  "answer": "D",
                  "evidence": "Would you like to eat at the west dining hall tonight?",
                  "explanation": "对方邀请「今晚想去西食堂吃饭吗？」，D 项「我查一下我的日程表」是对约饭邀请最自然的礼貌回应。",
                  "paraphrase": "Would you like to eat...tonight? → I'll check my schedule",
                  "distractors": {
                    "A": {
                      "type": "答非所问",
                      "reason": "说公寓太小，与去食堂吃饭无关。"
                    },
                    "B": {
                      "type": "话题联想陷阱",
                      "reason": "由 dining hall 联想到 restaurant，但陈述新餐厅开业未回应邀请。"
                    },
                    "C": {
                      "type": "偷换场所",
                      "reason": "把食堂（dining hall）说成商店（store）。"
                    }
                  }
                }
              ]
            },
            {
              "id": "m2_br3",
              "title": "M2 Best Response Q3",
              "start": 61.2,
              "end": 63.7,
              "transcript": "Did you enjoy the dean's talk yesterday?",
              "phonetics": [
                {
                  "category": "assimilation",
                  "phrase": "Did you enjoy",
                  "ipa": "/dɪd juː ɪnˈdʒɔɪ/",
                  "spoken": "/ˈdɪdʒuːwɪnˈdʒɔɪ/",
                  "trap": "Did you 同化为 /dɪdʒə/，一般过去时询问「昨天的讲座你喜欢吗」。",
                  "impact": "务必听清结尾时间词 yesterday（过去时），否则极易误选 B 项（plan to attend 将来时）！"
                }
              ],
              "questions": [
                {
                  "qid": "M2_Q3",
                  "num": 3,
                  "stem": "",
                  "options": {
                    "A": "Yes, it was informative.",
                    "B": "Yes, I plan to attend.",
                    "C": "Not the greatest reason.",
                    "D": "Maybe sometimes."
                  },
                  "answer": "A",
                  "evidence": "Did you enjoy the dean's talk yesterday?",
                  "explanation": "问「你喜欢昨天院长的讲座吗？」（过去时），A 项「是的，很有收获（it was informative）」在时态（was）和语义上都完全匹配。",
                  "paraphrase": "Did you enjoy the dean's talk yesterday? → Yes, it was informative",
                  "distractors": {
                    "B": {
                      "type": "时态陷阱(极强干扰)",
                      "reason": "讲座是「昨天（yesterday）」的，不能说「我打算参加（plan to attend）」。"
                    },
                    "C": {
                      "type": "答非所问",
                      "reason": "说理由不够充分，与是否喜欢讲座无关。"
                    },
                    "D": {
                      "type": "频率错位",
                      "reason": "回答的是频率，无法回应特定某次讲座。"
                    }
                  }
                }
              ]
            }
          ]
        },
        {
          "type": "CON",
          "title": "Part 2 · Conversations",
          "desc": "共 2 段校园/生活对话（Q4–Q7），每段 2 题。",
          "passages": [
            {
              "id": "m2_con1",
              "title": "Conversation 1 · 笔记本电脑突然黑屏 (Q4–Q5)",
              "start": 80.8,
              "end": 111.5,
              "transcript": "M: I was just typing my paper and my computer suddenly shut down.\nF: You've had a lot of problems with that laptop, haven't you?\nM: Yeah.\nF: Have you tried holding down the power button for a few seconds?\nM: I did, but nothing happened. I'd rather not take it to a repair shop, but I don't know what else to do.\nF: How about you get in touch with my ex roommate, Monica? She's a real tech whiz.\nM: Oh, that's an idea. Could you give me her number? I'm not sure I have it anymore.",
              "phonetics": [
                {
                  "category": "elision",
                  "phrase": "shut down",
                  "ipa": "/ʃʌt daʊn/",
                  "spoken": "/ʃʌʔ daʊn/",
                  "trap": "shut 尾音 t 在 d 前失爆，两词紧贴。",
                  "impact": "这是 Q4 正确答案 D（His computer is not working）的核心动作。"
                },
                {
                  "category": "reduction",
                  "phrase": "I'd rather not take it to",
                  "ipa": "/aɪd ˈræðər nɑːt teɪk ɪt tuː/",
                  "spoken": "/aɪd ˈræðər nɑʔ ˈteɪkɪʔtə/",
                  "trap": "take-it-to 连续连读与失爆，表达「不太想送维修店」。",
                  "impact": "引出女生推荐前室友 Monica 的建议。"
                },
                {
                  "category": "stress",
                  "phrase": "Oh, that's an idea.",
                  "ipa": "/oʊ ðæts ən aɪˈdiːə/",
                  "spoken": "/oʊ ðætsənaɪˈdiːə/",
                  "trap": "语调判断关键句！轻快上扬/肯定的语气 + 紧接着要电话号码（Could you give me her number?），表达的是「这个主意不错、有希望（Hopeful）」。",
                  "impact": "这是 Q5 态度题的直接得分点；若误判语气容易错选 Doubtful。"
                }
              ],
              "questions": [
                {
                  "qid": "M2_Q4",
                  "num": 4,
                  "stem": "What is the man's problem?",
                  "options": {
                    "A": "He does not know what to write about in his paper.",
                    "B": "An item he wants to buy is too expensive.",
                    "C": "He has a disagreement with his roommate.",
                    "D": "His computer is not working."
                  },
                  "answer": "D",
                  "evidence": "I was just typing my paper and my computer suddenly shut down.",
                  "explanation": "男生在写论文时电脑突然关机，长按电源键也没反应，即电脑坏了/无法工作（D）。",
                  "paraphrase": "computer suddenly shut down...nothing happened → His computer is not working",
                  "distractors": {
                    "A": {
                      "type": "原词陷阱(paper)",
                      "reason": "他正在打论文（typing my paper），不是不知道写什么。"
                    },
                    "B": {
                      "type": "无中生有",
                      "reason": "未提及买东西太贵。"
                    },
                    "C": {
                      "type": "原词陷阱(roommate)",
                      "reason": "roommate 是女生的前室友 Monica（电脑高手），并非男生和室友吵架。"
                    }
                  }
                },
                {
                  "qid": "M2_Q5",
                  "num": 5,
                  "stem": "At the end of the Conversations, what is the man's attitude toward the woman's idea?",
                  "options": {
                    "A": "Confused.",
                    "B": "Annoyed.",
                    "C": "Hopeful.",
                    "D": "Doubtful."
                  },
                  "answer": "C",
                  "evidence": "Oh, that's an idea. Could you give me her number? I'm not sure I have it anymore.",
                  "explanation": "女生推荐懂技术的 Monica 后，男生眼前一亮说「哦，这是个好主意！能把她电话给我吗？」，说明他对这个办法感到有希望/赞同（Hopeful）。",
                  "paraphrase": "Oh, that's an idea. Could you give me her number? → Hopeful",
                  "distractors": {
                    "A": {
                      "type": "情绪误判",
                      "reason": "完全没有困惑。"
                    },
                    "B": {
                      "type": "情绪误判",
                      "reason": "没有烦躁生气。"
                    },
                    "D": {
                      "type": "字面曲解(强干扰)",
                      "reason": "后句 I'm not sure 指的是「不确定自己还有没有她的电话」，不是对女生的主意表示怀疑（Doubtful）！"
                    }
                  }
                }
              ]
            },
            {
              "id": "m2_con2",
              "title": "Conversation 2 · 校报采访老字号面包店 (Q6–Q7)",
              "start": 124.8,
              "end": 168.0,
              "transcript": "M: This is Jimmy Clerken from Rise Bakery calling. I received the message that you'd like to do a story about my shop for your university newspaper.\nF: Yes. You've been a staple in our city for generations now. The grandparents of our current students were customers there when they were young.\nM: It's a family owned business and we're proud of it. Would you be able to come next Monday at 3 o'clock?\nF: Definitely. Is it all right if my photographer comes along?\nM: Of course. You can get different shots, even back in our kitchen where we do all the baking.",
              "phonetics": [
                {
                  "category": "stress",
                  "phrase": "a staple in our city",
                  "ipa": "/ə ˈsteɪpl ɪn ˈaʊər ˈsɪti/",
                  "spoken": "/ə ˈsteɪplɪnɑːr ˈsɪɾi/",
                  "trap": "熟词僻义：staple 这里不是「订书钉」，而是「深受喜爱的老字号/重要组成部分」；紧接 for generations（好几代人）。",
                  "impact": "直接支撑 Q6 推断题答案 B（营业历史悠久）。"
                },
                {
                  "category": "linking",
                  "phrase": "comes along",
                  "ipa": "/kʌmz əˈlɔːŋ/",
                  "spoken": "/ˈkʌmzəˈlɔːŋ/",
                  "trap": "comes 与 along 辅元连读；前词 photographer 重音在第二音节 /fəˈtɑːɡrəfər/。",
                  "impact": "结合店主回应 get different shots（拍不同照片），直接锁定 Q7 答案 A。"
                }
              ],
              "questions": [
                {
                  "qid": "M2_Q6",
                  "num": 6,
                  "stem": "What can be inferred about the bakery?",
                  "options": {
                    "A": "It sells unique products.",
                    "B": "It has been in business for a long time.",
                    "C": "The owner recently purchased it.",
                    "D": "Students receive a discount on their purchases."
                  },
                  "answer": "B",
                  "evidence": "You've been a staple in our city for generations now. The grandparents of our current students were customers there when they were young.",
                  "explanation": "女生说面包店「好几代以来一直是城市的老字号，现在学生的祖父母年轻时就在那买面包」，店主也说是家族生意，由此可推断该店经营了很长时间（B）。",
                  "paraphrase": "for generations now + grandparents...were customers when they were young → has been in business for a long time",
                  "distractors": {
                    "A": {
                      "type": "无中生有",
                      "reason": "未提产品独特。"
                    },
                    "C": {
                      "type": "反向干扰",
                      "reason": "是世代传承的家族企业（family owned），不是刚买的。"
                    },
                    "D": {
                      "type": "无中生有",
                      "reason": "未提学生折扣。"
                    }
                  }
                },
                {
                  "qid": "M2_Q7",
                  "num": 7,
                  "stem": "Based on the Conversations, what will happen during the interview?",
                  "options": {
                    "A": "Pictures will be taken.",
                    "B": "The kitchen will be temporarily closed.",
                    "C": "The woman will speak with some customers.",
                    "D": "The man will provide some bakery items to try."
                  },
                  "answer": "A",
                  "evidence": "Is it all right if my photographer comes along? M: Of course. You can get different shots, even back in our kitchen",
                  "explanation": "女生问摄影师能不能同行，店主同意并说「你们可以拍不同角度的照片（get different shots），甚至可以进后厨拍」，对应 A 项「会拍照」。",
                  "paraphrase": "photographer comes along + get different shots → Pictures will be taken",
                  "distractors": {
                    "B": {
                      "type": "曲解细节",
                      "reason": "后厨只是开放给他们进去拍照，并未关闭。"
                    },
                    "C": {
                      "type": "无中生有",
                      "reason": "未提采访顾客。"
                    },
                    "D": {
                      "type": "无中生有",
                      "reason": "未提试吃面包。"
                    }
                  }
                }
              ]
            }
          ]
        },
        {
          "type": "Talk",
          "title": "Part 3 · Academic Talks",
          "desc": "共 2 篇学术讲座/播客（Q8–Q15），每篇 4 题。",
          "passages": [
            {
              "id": "m2_talk1",
              "title": "Academic Talk 1 · 科学播客：候鸟迁徙与挑战 (Q8–Q11)",
              "start": 177.5,
              "end": 295.5,
              "transcript": "Let's talk a bit about bird migration. Migratory birds travel vast distances between their breeding and wintering grounds, often covering thousands of miles. These journeys are driven by the need to find suitable habitats with adequate food supplies and favorable climate conditions.\n\nOne of the most remarkable aspects of migration is a bird's ability to navigate accurately over such long distances. Birds use a variety of navigational cues, such as the position of the sun, stars, and, incredibly, Earth's magnetic field. Certain bird species have a special protein in their eyes that allows them to see magnetic fields, and this helps them stay on course.\n\nMigratory birds play key roles in ecosystems by dispersing seeds and controlling pests, so their decline can cause imbalances throughout food webs. Of course, a migration over hundreds or even thousands of miles will be fraught with risk. Obvious dangers include harsh weather conditions, predators, and the risk of exhaustion and starvation.\n\nLess obviously, human activities also pose significant threats to migratory birds. Habitat destruction, pollution and climate change have led to a decline in many migratory bird populations. At night, light pollution can disorient birds that navigate by the stars, causing them to become lost or collide with buildings. Protecting key habitats and reducing light pollution are a few of the steps that can help safeguard migrating birds. Solutions include bird friendly building design and programs that encourage turning off unnecessary lights during peak migration seasons.",
              "phonetics": [
                {
                  "category": "linking",
                  "phrase": "talk a bit about",
                  "ipa": "/tɔːk ə bɪt əˈbaʊt/",
                  "spoken": "/tɔːkə ˈbɪɾəbaʊt/",
                  "trap": "bit about 闪音连读为 /bɪɾəbaʊt/，开篇主题引出句。",
                  "impact": "提示立刻抓住主旨词 bird migration。"
                },
                {
                  "category": "stress",
                  "phrase": "fraught with risk",
                  "ipa": "/frɔːt wɪð rɪsk/",
                  "spoken": "/frɔːʔ wɪθ rɪsk/",
                  "trap": "fraught（充满……风险的）在口语中易听成 fought 或 brought。",
                  "impact": "标志文章后半段切入「迁徙面临的挑战与威胁」，支撑 Q8 主旨题 D。"
                },
                {
                  "category": "linking",
                  "phrase": "protein in their eyes",
                  "ipa": "/ˈproʊtiːn ɪn ðer aɪz/",
                  "spoken": "/ˈproʊtiːnɪn ðeˈraɪz/",
                  "trap": "protein-in 和 their-eyes 连续辅元连读。",
                  "impact": "紧接着的 see magnetic fields 是 Q9 的直接定位答案 C。"
                },
                {
                  "category": "elision",
                  "phrase": "turning off unnecessary lights",
                  "ipa": "/ˈtɜːrnɪŋ ɔːf ʌnˈnesəseri laɪts/",
                  "spoken": "/ˈtɜːrnɪŋɔːf ʌnˈnesəseri laɪts/",
                  "trap": "unnecessary 多音节轻读快读，容易只抓到 lights。",
                  "impact": "结尾压轴句，直接对应 Q11 保护措施 B。"
                }
              ],
              "questions": [
                {
                  "qid": "M2_Q8",
                  "num": 8,
                  "stem": "What is the main topic of the talk?",
                  "options": {
                    "A": "The impact of light pollution on different bird species.",
                    "B": "A comparison of navigational cues used by migratory birds.",
                    "C": "The impact of climate change on bird habitats.",
                    "D": "Bird migration and its associated challenges."
                  },
                  "answer": "D",
                  "evidence": "Let's talk a bit about bird migration...Of course, a migration over hundreds or even thousands of miles will be fraught with risk...Less obviously, human activities also pose significant threats",
                  "explanation": "全篇先介绍候鸟迁徙的原因、导航能力与生态作用，再花一半篇幅详述自然与人为威胁及保护措施，唯一全面覆盖全文的主旨项是 D「候鸟迁徙及其相关挑战」。",
                  "paraphrase": "bird migration + fraught with risk / significant threats → Bird migration and its associated challenges",
                  "distractors": {
                    "A": {
                      "type": "以偏概全",
                      "reason": "光污染仅是最后一段提到的威胁之一。"
                    },
                    "B": {
                      "type": "以偏概全",
                      "reason": "导航线索仅在第二段提及，且未做「比较」。"
                    },
                    "C": {
                      "type": "以偏概全",
                      "reason": "气候变化仅一笔带过。"
                    }
                  }
                },
                {
                  "qid": "M2_Q9",
                  "num": 9,
                  "stem": "How does a special protein in the eyes of some birds help them navigate?",
                  "options": {
                    "A": "It helps them determine the position of the stars.",
                    "B": "It helps them look toward the Sun without injury.",
                    "C": "It helps them see Earth's magnetic field.",
                    "D": "It helps them sleep with their eyes open."
                  },
                  "answer": "C",
                  "evidence": "Certain bird species have a special protein in their eyes that allows them to see magnetic fields, and this helps them stay on course.",
                  "explanation": "原文明确指出「某些鸟类眼中的特殊蛋白质能让它们看到地球磁场（see magnetic fields）」，直接选 C。",
                  "paraphrase": "allows them to see magnetic fields → helps them see Earth's magnetic field",
                  "distractors": {
                    "A": {
                      "type": "张冠李戴",
                      "reason": "星星是另一种导航线索，不是靠眼部特殊蛋白感知的。"
                    },
                    "B": {
                      "type": "无中生有",
                      "reason": "未提直视太阳不受伤。"
                    },
                    "D": {
                      "type": "无中生有",
                      "reason": "未提睁眼睡觉。"
                    }
                  }
                },
                {
                  "qid": "M2_Q10",
                  "num": 10,
                  "stem": "What does the speaker warn may cause imbalances in food webs?",
                  "options": {
                    "A": "A decrease in the population of migrating birds.",
                    "B": "Slight changes in the migratory paths of birds.",
                    "C": "Increases in the distances traveled by migrating birds.",
                    "D": "Decreases in the population of pests along migratory paths."
                  },
                  "answer": "A",
                  "evidence": "Migratory birds play key roles in ecosystems by dispersing seeds and controlling pests, so their decline can cause imbalances throughout food webs.",
                  "explanation": "候鸟负责传播种子和控制害虫，因此「它们的数量下降（their decline）」会导致食物网失衡，对应 A 项（decline → decrease in the population）。",
                  "paraphrase": "their decline can cause imbalances throughout food webs → A decrease in the population of migrating birds",
                  "distractors": {
                    "B": {
                      "type": "无中生有",
                      "reason": "未提迁徙路线微调。"
                    },
                    "C": {
                      "type": "无中生有",
                      "reason": "未提迁徙距离增加。"
                    },
                    "D": {
                      "type": "因果倒置",
                      "reason": "候鸟减少会导致害虫「失控」，而非害虫减少导致失衡。"
                    }
                  }
                },
                {
                  "qid": "M2_Q11",
                  "num": 11,
                  "stem": "According to the speaker, what is a measure people can take to protect migrating birds?",
                  "options": {
                    "A": "Producing fewer carbon emissions during the migration season.",
                    "B": "Turning off unnecessary lights at night.",
                    "C": "Making food available to migrating birds.",
                    "D": "Offering shelter to migrating birds during harsh weather."
                  },
                  "answer": "B",
                  "evidence": "Solutions include bird friendly building design and programs that encourage turning off unnecessary lights during peak migration seasons.",
                  "explanation": "最后一句明确列举的两项措施之一就是「在迁徙高峰期关掉不必要的灯光」，对应 B 项。",
                  "paraphrase": "turning off unnecessary lights during peak migration seasons → Turning off unnecessary lights at night",
                  "distractors": {
                    "A": {
                      "type": "常识联想陷阱",
                      "reason": "虽然前文提到 climate change，但末尾解决方案中并未提减少碳排放。"
                    },
                    "C": {
                      "type": "无中生有",
                      "reason": "未提人工投喂食物。"
                    },
                    "D": {
                      "type": "无中生有",
                      "reason": "未提提供避难所。"
                    }
                  }
                }
              ]
            },
            {
              "id": "m2_talk2",
              "title": "Academic Talk 2 · 考古课：苏格兰青铜时代木乃伊 (Q12–Q15)",
              "start": 304.4,
              "end": 450.5,
              "transcript": "Often when we think of mummies, we think of ancient Egyptians and their elaborate methods of preserving bodies. We used to think Egyptians were the only people practicing mummification during the Bronze Age, about 4,000 years ago, because typical mummies are found in places, for example, with very dry climates like Egypt. But then archaeologists discovered a site in Scotland with evidence of mummification, and Scotland is... well, wet, rainy.\n\nThis site is called Cladh Hallan, the only place in Britain where we found prehistoric Bronze Age mummies. So researchers unearthed skeletons at Cladh Hallan, including a man and a woman from around 1500 BCE. Since these were just skeletons, the researchers didn't realize at first that they had actually been mummies. That realization came after doing a test called radiocarbon dating on the bones. Radiocarbon dating revealed that the man and woman had died several hundred years before being buried.\n\nNormally, such a long wait would turn a body into a pile of bones, not an actual skeleton, like what was found. So their bodies must have been purposely preserved for hundreds of years before burial. Why? Well, who knows? But we do know how. The bodies were preserved, mummified in a peat bog. Peat bogs are kinda like swamps, except their conditions prevent organic materials like bodies from fully breaking down. They stay more intact. Prehistoric people in Scotland used to preserve animal fat like butter in peat bogs. So they definitely had the concept.",
              "phonetics": [
                {
                  "category": "reduction",
                  "phrase": "used to think",
                  "ipa": "/juːst tuː θɪŋk/",
                  "spoken": "/ˈjuːstə θɪŋk/",
                  "trap": "used to 缩读为 /juːstə/，提示「过去以为……但其实并非如此」的经典学术反转结构！",
                  "impact": "紧接着的 But then...Scotland 直接引出 Q12 主旨（意想不到的地点发现木乃伊）与 Q13 隐含信息。"
                },
                {
                  "category": "stress",
                  "phrase": "Cladh Hallan / peat bog",
                  "ipa": "/klɑːd ˈhælən/ · /piːt bɑːɡ/",
                  "spoken": "/klaʊd ˈhælən/ · /piːʔ bɑːɡ/",
                  "trap": "专有名词 Cladh Hallan 和生词 peat bog（泥炭沼泽）容易让人分神；注意听后句同位语解释「kinda like swamps」。",
                  "impact": "不用纠结拼写，抓住「泥炭沼泽能防止有机物分解」即可秒杀 Q15。"
                },
                {
                  "category": "reduction",
                  "phrase": "kinda like swamps",
                  "ipa": "/ˈkaɪndə laɪk swɑːmps/",
                  "spoken": "/ˈkaɪnə laɪk swɑːmps/",
                  "trap": "kind of 口语缩读为 kinda /ˈkaɪnə/，d 完全脱落。",
                  "impact": "理解泥炭沼泽与普通沼泽的区别（except their conditions prevent...from fully breaking down）。"
                },
                {
                  "category": "flap",
                  "phrase": "butter in peat bogs",
                  "ipa": "/ˈbʌtər ɪn piːt bɑːɡz/",
                  "spoken": "/ˈbʌɾərɪn piːʔ bɑːɡz/",
                  "trap": "美音 butter 双 t 闪音化为 /ˈbʌɾər/ 并与 in 连读，peat 尾音 t 失爆。",
                  "impact": "紧接最后一句 So they definitely had the concept，直接对应 Q15 答案 B（古人懂得泥炭沼泽的防腐特性）。"
                }
              ],
              "questions": [
                {
                  "qid": "M2_Q12",
                  "num": 12,
                  "stem": "What does the speaker mainly discuss?",
                  "options": {
                    "A": "The differences between Egyptian and Scottish mummies.",
                    "B": "The discovery of prehistoric mummies in a surprising location.",
                    "C": "The processes that gradually turn mummies into skeletons.",
                    "D": "The reasons that Bronze Age people practiced mummification."
                  },
                  "answer": "B",
                  "evidence": "because typical mummies are found in places, for example, with very dry climates like Egypt. But then archaeologists discovered a site in Scotland with evidence of mummification, and Scotland is... well, wet, rainy.",
                  "explanation": "全篇围绕「在潮湿多雨的苏格兰 Cladh Hallan 意外发现史前青铜时代木乃伊，以及考古学家如何确认其身份与保存方式」展开，主旨为 B 项。",
                  "paraphrase": "discovered a site in Scotland (wet, rainy) with prehistoric Bronze Age mummies → discovery of prehistoric mummies in a surprising location",
                  "distractors": {
                    "A": {
                      "type": "局部对比",
                      "reason": "埃及木乃伊只是开头用来引出反差的背景，并非全文核心对比。"
                    },
                    "C": {
                      "type": "无中生有",
                      "reason": "未讲木乃伊逐渐变成骨架的过程。"
                    },
                    "D": {
                      "type": "明确否定",
                      "reason": "原文明确说「Why? Well, who knows?」，根本不知道原因！"
                    }
                  }
                },
                {
                  "qid": "M2_Q13",
                  "num": 13,
                  "stem": "What does the speaker imply about Scotland?",
                  "options": {
                    "A": "Its climate is not favorable for typical methods of preserving bodies.",
                    "B": "Its rainy weather makes archaeological research challenging.",
                    "C": "Its oldest skeletons date back to around 4000 B.C.E.",
                    "D": "It may have many Bronze Age sites similar to Cladh Hallan."
                  },
                  "answer": "A",
                  "evidence": "because typical mummies are found in places, for example, with very dry climates like Egypt. But then archaeologists discovered a site in Scotland with evidence of mummification, and Scotland is... well, wet, rainy.",
                  "explanation": "讲师先说典型木乃伊需要像埃及那样「非常干燥的气候」，接着用 But 转折强调苏格兰「潮湿多雨」，言下之意就是苏格兰气候不利于传统的木乃伊保存方式（A）。",
                  "paraphrase": "typical mummies...very dry climates...But Scotland is wet, rainy → climate is not favorable for typical methods of preserving bodies",
                  "distractors": {
                    "B": {
                      "type": "偷换焦点",
                      "reason": "潮湿多雨是不利于尸体干燥保存，不是说下雨让考古发掘困难。"
                    },
                    "C": {
                      "type": "数字错位",
                      "reason": "4,000 years ago（约公元前2000年）是青铜时代距今时间，不是4000 BCE，且两具骨架约在1500 BCE。"
                    },
                    "D": {
                      "type": "反向细节",
                      "reason": "原文说 Cladh Hallan 是英国「唯一（the only place）」发现青铜时代木乃伊的地方。"
                    }
                  }
                },
                {
                  "qid": "M2_Q14",
                  "num": 14,
                  "stem": "According to the speaker, what did radiocarbon dating reveal?",
                  "options": {
                    "A": "A pile of bones belonged to two different people.",
                    "B": "A man and a woman had died around 1500 B.C.E.",
                    "C": "Two objects that looked like skeletons were not made of bone.",
                    "D": "Two people were buried long after they had died."
                  },
                  "answer": "D",
                  "evidence": "Radiocarbon dating revealed that the man and woman had died several hundred years before being buried.",
                  "explanation": "放射性碳定年法揭示：这对男女「在死后数百年才被下葬（died several hundred years before being buried）」，直接对应 D 项。",
                  "paraphrase": "died several hundred years before being buried → were buried long after they had died",
                  "distractors": {
                    "A": {
                      "type": "曲解原句",
                      "reason": "原文说的是他们保持了完整骨架，而不是散落的骨头堆（a pile of bones）。"
                    },
                    "B": {
                      "type": "细节偷换",
                      "reason": "1500 BCE 是前句背景交代的年代，碳定年法揭示的核心意外发现是「死后数百年才下葬」。"
                    },
                    "C": {
                      "type": "无中生有",
                      "reason": "就是真骨头，不是非骨质物体。"
                    }
                  }
                },
                {
                  "qid": "M2_Q15",
                  "num": 15,
                  "stem": "Why does the speaker mention butter?",
                  "options": {
                    "A": "To point out an animal fat frequently used to preserve bodies.",
                    "B": "To show that ancient people understood a property of peat bogs.",
                    "C": "To help illustrate how swamps break down organic material.",
                    "D": "To suggest an ingredient possibly used in a prehistoric burial ritual."
                  },
                  "answer": "B",
                  "evidence": "Prehistoric people in Scotland used to preserve animal fat like butter in peat bogs. So they definitely had the concept.",
                  "explanation": "结尾举例说史前苏格兰人常把黄油之类的动物脂肪放进泥炭沼泽里保存，紧接着总结「所以他们肯定懂这个原理（So they definitely had the concept）」，对应 B 项「证明古人了解泥炭沼泽的防腐特性」。",
                  "paraphrase": "preserve animal fat like butter in peat bogs. So they definitely had the concept → ancient people understood a property of peat bogs",
                  "distractors": {
                    "A": {
                      "type": "逻辑错位(强干扰)",
                      "reason": "是用泥炭沼泽来保存黄油，而不是用黄油去涂抹保存尸体！"
                    },
                    "C": {
                      "type": "反向细节",
                      "reason": "泥炭沼泽是「阻止」有机物分解，不是说明沼泽如何分解有机物。"
                    },
                    "D": {
                      "type": "无中生有",
                      "reason": "未提葬礼仪式原料。"
                    }
                  }
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
