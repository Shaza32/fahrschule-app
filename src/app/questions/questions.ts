// src/app/questions/questions.ts

export interface Question {
  id: number;
  text: string;
  image: string;
  answers: { text: string; correct: boolean; selected?: boolean }[];
  schwierigkeitsgrad?: string;
  thema?: string;
  ar?: {
    text: string;
    answers: string[];
  };
}


export const ALL_QUESTIONS: Question[] = [
  {
    id: 464,
    text: 'Was zeigt dieses Zeichen an?',
    image: 'assets/images/pedestrian-warning.png', // غيرها حسب اسم الصورة الحقيقي عندك
    answers: [
      { text: 'Es kündigt eine Fußgängerzone an', correct: false },
      { text: 'Es kündigt einen Schutzweg an', correct: true },
      { text: 'Es kündigt eine Radfahrerüberfahrt an', correct: false },
      { text: 'Es zeigt eine Begegnungszone an', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تشير هذه الشاخصة؟',
      answers: [
        'يشير إلى منطقة مشاة',
        'يشير إلى ممر عبور للمشاة',
        'يشير إلى معبر دراجات',
        'يشير إلى منطقة التقاء السير'
      ]
    }
  },

  {
    id: 465,
    text: 'Wie verhalten Sie sich bei diesem Verkehrszeichen?',
    image: 'assets/images/pedestrian-warning.png', // غيّر حسب اسم الصورة الحقيقي
    answers: [
      { text: 'Ich beobachte im Bereich des Schutzweges die Gehsteige besonders genau', correct: true },
      { text: 'Ich rechne mit einem Schutzweg', correct: true },
      { text: 'Ich achte besonders darauf, ob Fußgänger den Schutzweg überqueren wollen', correct: true },
      { text: 'Ich darf ab sofort nicht mehr halten oder parken', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف تتصرف عند رؤية هذه الشاخصة؟',
      answers: [
        'أراقب الأرصفة بدقة خاصة في منطقة ممر المشاة',
        'أتوقع وجود ممر عبور للمشاة',
        'أنتبه بشكل خاص إذا كان المشاة يريدون عبور الطريق',
        'يُمنع الوقوف أو التوقف من هذه النقطة فصاعداً'
      ]
    }
  },

  {
    id: 485,
    text: 'Worauf weist dieses Verkehrszeichen hin?',
    image: 'assets/images/gefahr-kreuzung.png', // اسم الصورة اللي عندك
    answers: [
      { text: 'Eine Kreuzung', correct: true },
      { text: 'Eine Kreuzung mit Kreisverkehr', correct: false },
      { text: 'Eine Eisenbahnkreuzung', correct: false },
      { text: 'Eine Baustelle', correct: false }
    ],
    schwierigkeitsgrad: 'Schwer',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'إلى ماذا يشير هذا الشاخص؟',
      answers: [
        'تقاطع طرق',
        'تقاطع مع دوار',
        'تقاطع مع سكة قطار',
        'منطقة أشغال'
      ]
    }
  },

  {
    id: 486,
    text: 'Welche Aussage trifft dieses Verkehrszeichen bezüglich der Vorfahrt?',
    image: 'assets/images/gefahr-kreuzung.png', // عدلي الاسم حسب الصورة
    answers: [
      { text: 'Nichts', correct: true },
      { text: 'Ich habe auf jeden Fall Vorrang', correct: false },
      { text: 'Ich habe auf jeden Fall Rechtsvorrang', correct: false },
      { text: 'Ich habe auf jeden Fall Wartepflicht', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما الذي تشير إليه هذه الشاخصة بالنسبة لأولوية المرور؟',
      answers: [
        'لا شيء (لا تشير إلى أولوية محددة)',
        'لدي الأفضلية في كل الأحوال',
        'لدي أولوية لليمين دائمًا',
        'عليّ واجب التوقف دائمًا'
      ]
    }
  },

  {
    id: 504,
    text: 'Was zeigt dieses Verkehrszeichen an?',
    image: 'assets/images/kreisverkehr-warnung.png', // عدّلي الاسم حسب اسم الصورة عندك
    answers: [
      { text: 'Ein Umkehrgebot', correct: false },
      { text: 'Eine Kreuzung mit Kreisverkehr', correct: true },
      { text: 'Vorrang geben', correct: false },
      { text: 'Eine Kreuzung mit Straße ohne Vorrang', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما الذي تشير إليه هذه الشاخصة؟',
      answers: [
        'إلزام بالرجوع للخلف (العودة)',
        'تقاطع يحتوي على دوّار',
        'إعطاء الأولوية',
        'تقاطع مع شارع بدون أولوية'
      ]
    }
  },

  {
    id: 505,
    text: 'Sagt dieses Verkehrszeichen etwas über den Vorrang aus?',
    image: 'assets/images/kreisverkehr-warnung.png', // تأكد إن الصورة نفسها مستخدمة
    answers: [
      { text: 'Wartepflicht gegenüber dem Kreisverkehr', correct: false },
      { text: 'Nur, wenn der Kreisverkehr geregelt ist', correct: false },
      { text: 'Ja, ich habe Vorrang gegenüber dem Kreisverkehr', correct: false },
      { text: 'Nein', correct: true }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'هل تشير هذه الشاخصة إلى أي شيء يتعلق بالأولوية؟',
      answers: [
        'واجب التوقف تجاه الدوّار',
        'فقط إذا كان الدوّار منظمًا بإشارات',
        'نعم، لدي أولوية على الدوّار',
        'لا'
      ]
    }
  },

  {
    id: 531,
    text: 'Was wird durch dieses Verkehrszeichen angezeigt?',
    image: 'assets/images/hauptstrasse-mit-seitenstrasse.png', // غيّر حسب اسم الصورة عندك
    answers: [
      { text: 'Der Verlauf einer Vorrangstraße', correct: false },
      { text: 'Eine Kreuzung mit einer Straße ohne Vorrang', correct: true },
      { text: 'Eine gleichrangige Kreuzung', correct: false },
      { text: 'Die vorgeschriebene Fahrtrichtung', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تشير إليه هذه الشاخصة؟',
      answers: [
        'مسار طريق له الأولوية',
        'تقاطع مع طريق بدون أولوية',
        'تقاطع طرق متساوية الأهمية',
        'الاتجاه الإجباري المحدد'
      ]
    }
  },


  {
    id: 552,
    text: 'Was wird hier angekündigt?',
    image: 'assets/images/eisenbahn-ohne-schranken.png', // غير اسم الصورة حسب ملفك
    answers: [
      { text: 'Ein Bahnhof', correct: false },
      { text: 'Eine Eisenbahnkreuzung mit Schranken', correct: false },
      { text: 'Eine Bahnunterführung', correct: false },
      { text: 'Eine Eisenbahnkreuzung ohne Schranken', correct: true }
    ],
    schwierigkeitsgrad: 'Schwer',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما الذي يتم التحذير منه هنا؟',
      answers: [
        'محطة قطار',
        'تقاطع سكة حديد مع حواجز',
        'نفق قطار',
        'تقاطع سكة حديد بدون حواجز'
      ]
    }
  },

  {
    id: 553,
    text: 'Sie fahren im Freiland. In welcher Entfernung müssen Sie mit der Eisenbahnkreuzung rechnen?',
    image: 'assets/images/eisenbahn-ohne-schranken.png', // استخدم نفس صورة القطار بدون حواجز
    answers: [
      { text: '250 m bis 400 m', correct: false },
      { text: '50 m', correct: false },
      { text: '500 m', correct: false },
      { text: '150 m bis 250 m', correct: true }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'أنت تقود خارج المدينة. على أي مسافة يجب أن تتوقع وجود تقاطع سكة حديد؟',
      answers: [
        'من 250 متر حتى 400 متر',
        '50 متر',
        '500 متر',
        'من 150 متر حتى 250 متر'
      ]
    }
  },


  {
    id: 572,
    text: 'Was wird hier angekündigt?',
    image: 'assets/images/eisenbahn-mit-schranken.png', // تأكد من اسم الصورة الحقيقي
    answers: [
      { text: 'Eine Eisenbahnkreuzung ohne Schranken', correct: false },
      { text: 'Eine Eisenbahnkreuzung mit Schranken', correct: true },
      { text: 'Eine Mautstelle', correct: false },
      { text: 'Eine Verkehrskontrolle', correct: false }
    ],
    schwierigkeitsgrad: 'Schwer',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما الذي يُعلَن هنا؟',
      answers: [
        'تقاطع سكة حديد بدون حواجز',
        'تقاطع سكة حديد مع حواجز',
        'محطة تحصيل رسوم (بوابة)',
        'تفتيش مروري'
      ]
    }
  },

  {
    id: 573,
    text: 'Sie fahren im Freiland. In welcher Entfernung müssen Sie mit der Eisenbahnkreuzung rechnen?',
    image: 'assets/images/eisenbahn-mit-schranken.png', // تأكد من اسم الصورة
    answers: [
      { text: '500 m', correct: false },
      { text: '250 m bis 400 m', correct: false },
      { text: '50 m', correct: false },
      { text: '150 m bis 250 m', correct: true }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'أنت تقود في منطقة خارج المدينة. على أي بعد يجب أن تتوقع تقاطع سكة الحديد؟',
      answers: [
        '500 متر',
        'من 250 حتى 400 متر',
        '50 متر',
        'من 150 حتى 250 متر'
      ]
    }
  },

  {
    id: 573,
    text: 'Sie fahren im Freiland. In welcher Entfernung müssen Sie mit der Eisenbahnkreuzung rechnen?',
    image: 'assets/images/eisenbahn-mit-schranken.png', // تأكد من اسم الصورة
    answers: [
      { text: '500 m', correct: false },
      { text: '250 m bis 400 m', correct: false },
      { text: '50 m', correct: false },
      { text: '150 m bis 250 m', correct: true }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'أنت تقود في منطقة خارج المدينة. على أي بعد يجب أن تتوقع تقاطع سكة الحديد؟',
      answers: [
        '500 متر',
        'من 250 حتى 400 متر',
        '50 متر',
        'من 150 حتى 250 متر'
      ]
    }
  },

  {
    id: 590,
    text: 'Was kündigen diese Verkehrszeichen an?',
    image: 'assets/images/eisenbahn-mit-schranken-warnbake.png', // تأكد من اسم الصورة
    answers: [
      { text: 'Eine Eisenbahnkreuzung ohne Schranken', correct: false },
      { text: 'Eine gesperrte Eisenbahnkreuzung', correct: false },
      { text: 'Eine bewachte Eisenbahnkreuzung', correct: false },
      { text: 'Eine Eisenbahnkreuzung mit Schranken', correct: true }
    ],
    schwierigkeitsgrad: 'Schwer',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما الذي تعلنه إشارات المرور هذه؟',
      answers: [
        'تقاطع سكة حديد بدون حواجز',
        'تقاطع سكة حديد مغلق',
        'تقاطع سكة حديد خاضع للمراقبة',
        'تقاطع سكة حديد مزود بحواجز'
      ]
    }
  },

  {
    id: 591,
    text: 'In welcher Entfernung müssen Sie mit der Eisenbahnkreuzung rechnen?',
    image: 'assets/images/eisenbahn-mit-schranken-warnbake.png', // استبدل بالاسم الفعلي للصورة
    answers: [
      { text: '240 m', correct: true },
      { text: '180 m', correct: false },
      { text: '300 m', correct: false },
      { text: '160 m', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'على أي مسافة يجب أن تتوقع تقاطع سكة الحديد؟',
      answers: [
        '240 متر',
        '180 متر',
        '300 متر',
        '160 متر'
      ]
    }
  },

  {
    id: 640,
    text: 'Was kündigt dieses Verkehrszeichen an?',
    image: 'assets/images/bahnzeichen-2streifen.png', // استبدل باسم الصورة الفعلي
    answers: [
      { text: 'Eine unübersichtliche Kurve', correct: false },
      { text: 'Eine Eisenbahnkreuzung', correct: true },
      { text: 'Eine Radfahrüberfahrt', correct: false },
      { text: 'Eine Straßenbaustelle', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما الذي تعلنه إشارة المرور هذه؟',
      answers: [
        'منعطف غير مرئي جيدًا',
        'تقاطع سكة حديد',
        'عبور للدراجات الهوائية',
        'أعمال على الطريق'
      ]
    }
  },

  {
    id: 641,
    text: 'Wie weit ist die Eisenbahnkreuzung von diesem Verkehrszeichen entfernt?',
    image: 'assets/images/bahnzeichen-2streifen.png', // عدّلي اسم الصورة حسب الملف
    answers: [
      { text: '240 m', correct: false },
      { text: '80 m', correct: false },
      { text: '400 m', correct: false },
      { text: '160 m', correct: true }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كم تبعد سكة الحديد عن هذه الإشارة؟',
      answers: [
        '240 متر',
        '80 متر',
        '400 متر',
        '160 متر'
      ]
    }
  },


  {
    id: 794,
    text: 'Was kündigt dieses Verkehrszeichen an?',
    image: 'assets/images/bahnzeichen-1streifen.png', // اسم الصورة حسب ما عندك
    answers: [
      { text: 'Eine Eisenbahnkreuzung', correct: true },
      { text: 'Eine unübersichtliche Kurve', correct: false },
      { text: 'Eine Radfahrüberfahrt', correct: false },
      { text: 'Eine Straßenbaustelle', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني هذه الإشارة المرورية؟',
      answers: [
        'تقاطع سكة حديد 🚉',
        'منعطف غير واضح',
        'ممر عبور دراجات',
        'أشغال طريق'
      ]
    }
  },

  {
    id: 795,
    text: 'Wie weit ist die Eisenbahnkreuzung von diesem Verkehrszeichen entfernt?',
    image: 'assets/images/bahnzeichen-1streifen.png', // أو الاسم اللي عندك للصورة
    answers: [
      { text: '240 m', correct: false },
      { text: '160 m', correct: false },
      { text: '400 m', correct: false },
      { text: '80 m', correct: true }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كم تبعد تقاطع السكة الحديد عن هذه الإشارة؟',
      answers: [
        '٢٤٠ متر',
        '١٦٠ متر',
        '٤٠٠ متر',
        '٨٠ متر ✅'
      ]
    }
  },


  {
    id: 809,
    text: 'Was bedeutet dieses Verkehrszeichen für Sie?',
    image: 'assets/images/andreaskreuz.png',
    answers: [
      { text: 'Dass ich noch 80 m von einer Eisenbahnkreuzung entfernt bin', correct: false },
      { text: 'Dass ich auf jeden Fall anhalten muss', correct: false },
      { text: 'Dass ich unmittelbar vor einer Eisenbahnkreuzung bin', correct: true },
      { text: 'Dass die Eisenbahnkreuzung gesperrt ist', correct: false }
    ],
    schwierigkeitsgrad: 'Schwer',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني لك هذه الإشارة المرورية؟',
      answers: [
        'أنني لا زلت على بُعد ٨٠ متر من تقاطع سكة الحديد',
        'يجب أن أتوقف بكل الأحوال',
        'أنني مباشرةً أمام تقاطع سكة الحديد ✅',
        'أن التقاطع مغلق'
      ]
    }
  },

  {
    id: 810,
    text: 'Sie sehen dieses Verkehrszeichen. Wie viele Gleise hat diese Eisenbahnkreuzung?',
    image: 'assets/images/andreaskreuz.png',
    answers: [
      { text: 'Drei', correct: false },
      { text: 'Zwei', correct: false },
      { text: 'Vier', correct: false },
      { text: 'Eines', correct: true }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'أنت ترى هذه الإشارة المرورية. كم عدد القضبان في هذا التقاطع؟',
      answers: [
        'ثلاثة',
        'اثنين',
        'أربعة',
        'واحد فقط ✅'
      ]
    }
  },


  {
    id: 838,
    text: 'Was bedeutet dieses Verkehrszeichen für Sie?',
    image: 'assets/images/andreaskreuz_doppelt.png',
    answers: [
      { text: 'Dass ich noch 80 m von einer Eisenbahnkreuzung entfernt bin', correct: false },
      { text: 'Dass ich auf jeden Fall anhalten muss', correct: false },
      { text: 'Dass ich unmittelbar vor einer Eisenbahnkreuzung bin', correct: true },
      { text: 'Dass die Eisenbahnkreuzung gesperrt ist', correct: false }
    ],
    schwierigkeitsgrad: 'Schwer',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني لك هذه الإشارة المرورية؟',
      answers: [
        'أنني لا زلت على بعد 80 متر من تقاطع السكة',
        'أنه يجب أن أتوقف بكل الأحوال',
        'أنني مباشرة أمام تقاطع سكة حديد ✅',
        'أن التقاطع مغلق'
      ]
    }
  },

  {
    id: 839,
    text: 'Sie sehen dieses Verkehrszeichen. Was sagt es aus?',
    image: 'assets/images/andreaskreuz_doppelt.png',
    answers: [
      { text: 'Dass die Eisenbahnkreuzung bewacht ist', correct: false },
      { text: 'Dass die Eisenbahnkreuzung besonders breit ist', correct: false },
      { text: 'Dass die Eisenbahnkreuzung mehrere Gleise hat', correct: true },
      { text: 'Dass die Eisenbahnkreuzung ein Gleis hat', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ترى هذه الإشارة. ماذا تعني؟',
      answers: [
        'أن التقاطع مراقب',
        'أن التقاطع عريض جداً',
        'أن التقاطع يحتوي على عدة مسارات ',
        'أن التقاطع يحتوي على مسار واحد'
      ]
    }
  },

  {
    id: 859,
    text: 'Was bedeutet dieses Verkehrszeichen für Sie?',
    image: 'assets/images/unebene_fahrbahn.png',
    answers: [
      { text: 'Ich muss mit einer unebenen Fahrbahn rechnen', correct: true },
      { text: 'Es weist auf eine gefährliche Kurve hin', correct: false },
      { text: 'Es weist auf eine Fahrbahnverengung hin', correct: false },
      { text: 'Ich habe mit Steinschlag zu rechnen', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني هذه الإشارة المرورية؟',
      answers: [
        'يجب أن أتوقع طريق غير مستوي (مطبات أو حفر) ',
        'تشير إلى منعطف خطير',
        'تشير إلى تضييق في الطريق',
        'يجب أن أتوقع تساقط حجارة'
      ]
    }
  },

  {
    id: 860,
    text: 'Wie verhalten Sie sich, wenn Sie jetzt mit einer Geschwindigkeit von 90 km/h unterwegs sind?',
    image: 'assets/images/unebene_fahrbahn.png',
    answers: [
      { text: 'Ich fahre mit 90 km/h weiter, wenn die Fahrbahn trocken ist', correct: false },
      { text: 'Ich werde meine Geschwindigkeit erst dann reduzieren, wenn ich zu einer Geschwindigkeitsbeschränkung komme', correct: false },
      { text: 'Ich passe meine Fahrgeschwindigkeit der Situation an', correct: true },
      { text: 'Ich behalte meine Geschwindigkeit bei, weil nur kleine Unebenheiten folgen', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف تتصرف إذا كنت تقود بسرعة 90 كم/س وظهرت هذه الإشارة؟',
      answers: [
        'أواصل بسرعة 90 كم/س إذا كان الطريق جافًا',
        'أخفض سرعتي فقط عند إشارة تحديد السرعة',
        'أقوم بتعديل سرعتي حسب حالة الطريق ✅',
        'أبقي على سرعتي لأن الحفر صغيرة فقط'
      ]
    }
  },

  {
    id: 872,
    text: 'Was zeigt dieses Verkehrszeichen an?',
    image: 'assets/images/kurve_links.png',
    answers: [
      { text: 'Dass eine Fahrbahnverengung kommt', correct: false },
      { text: 'Dass ich nach links einbiegen muss', correct: false },
      { text: 'Dass eine gefährliche Linkskurve kommt', correct: true },
      { text: 'Es folgen mehrere gefährliche Kurven, die links beginnen', correct: false }
    ],
    schwierigkeitsgrad: '(Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني هذه الإشارة المرورية؟',
      answers: [
        'يوجد تضييق في الطريق',
        'يجب الانعطاف يسارًا',
        'منعطف خطير يسارًا ✅',
        'عدة منعطفات خطيرة تبدأ باتجاه اليسار'
      ]
    }
  },

  {
    id: 873,
    text: 'Wie verhalten Sie sich, wenn Sie dieses Verkehrszeichen sehen?',
    image: 'assets/images/kurve_links.png',
    answers: [
      { text: 'Ich passe meine Geschwindigkeit dem Kurvenverlauf an', correct: true },
      { text: 'Ich blinke vor der Kurve, um andere zu warnen', correct: false },
      { text: 'Ich halte an und lasse den Gegenverkehr durch', correct: false },
      { text: 'Ich hupe, bevor ich in die Kurve fahre', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف تتصرف عند رؤية هذه الإشارة؟',
      answers: [
        'أُخفّض سرعتي بما يناسب المنعطف ',
        'أشغّل الغماز (الإشارة) قبل الدخول',
        'أتوقف وأعطي الأولوية للاتجاه المعاكس',
        'أضغط على البوق قبل الدخول في المنعطف'
      ]
    }
  },

  {
    id: 884,
    text: 'Auf welche Gefahr wird hier hingewiesen?',
    image: 'assets/images/glatte_fahrbahn_warnung.png',
    answers: [
      { text: 'Auf erhöhte Schleudergefahr', correct: true },
      { text: 'Auf eine dicht befahrene Straße', correct: false },
      { text: 'Auf eine schmale Straße', correct: false },
      { text: 'Auf eine kurvenreiche Straße', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما نوع الخطر الذي تشير إليه هذه الإشارة؟',
      answers: [
        'خطر كبير من الانزلاق ',
        'شارع مزدحم جدًا',
        'شارع ضيق',
        'شارع كثير المنعطفات'
      ]
    }
  },

  {
    id: 885,
    text: 'Wie werden Sie sich verhalten, wenn Sie dieses Verkehrszeichen sehen?',
    image: 'assets/images/glatte_fahrbahn_warnung.png',
    answers: [
      { text: 'Ich werde weder stark bremsen noch ruckartig lenken', correct: true },
      { text: 'Ich werde meine Fahrgeschwindigkeit den geänderten Verhältnissen anpassen', correct: true },
      { text: 'Ich muss eine andere Straße suchen', correct: false },
      { text: 'Ich muss das Tempo auf Schrittgeschwindigkeit vermindern', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف تتصرف عند رؤية هذه الإشارة؟',
      answers: [
        'لن أضغط على الفرامل بقوة أو أُدير المقود فجأة ',
        'سوف أعدل سرعتي حسب الظروف ',
        'يجب أن أبحث عن شارع آخر ',
        'يجب أن أُخفض السرعة لسرعة المشي '
      ]
    }
  },

  {
    id: 890,
    text: 'Was kündigt dieses Warnschild an?',
    image: 'assets/images/warnung_rechtskurve.png',
    answers: [
      { text: 'Es folgt eine gefährliche Rechtskurve', correct: true },
      { text: 'Ich muss nach rechts einbiegen', correct: false },
      { text: 'Es folgt eine Fahrbahnverengung', correct: false },
      { text: 'Es folgen mehrere gefährliche Kurven, die rechts beginnen', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني هذه الإشارة التحذيرية؟',
      answers: [
        'يوجد منعطف خطير إلى اليمين ',
        'يجب أن أنعطف يمينًا ',
        'يوجد تضييق في الطريق ',
        'ستتبع عدة منعطفات خطيرة تبدأ من اليمين '
      ]
    }
  },

  {
    id: 891,
    text: 'Wie reagieren Sie richtig, wenn dieses Verkehrszeichen vor Ihnen auftaucht?',
    image: 'assets/images/warnung_rechtskurve.png',
    answers: [
      { text: 'Ich passe die Geschwindigkeit der Kurve an', correct: true },
      { text: 'Ich halte an und gebe dem Gegenverkehr den Vorrang', correct: false },
      { text: 'Ich werde vor der Kurve hupen, um den Gegenverkehr zu warnen', correct: false },
      { text: 'Ich schalte den rechten Blinker ein', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف تتصرف بشكل صحيح عندما ترى هذه الإشارة على الطريق؟',
      answers: [
        'أقوم بتعديل سرعتي حسب المنعطف ',
        'أتوقف وأعطي الأفضلية لحركة المرور القادمة ',
        'أُطلق البوق قبل المنعطف لتحذير القادمين ',
        'أُشغّل الغماز الأيمن '
      ]
    }
  },

  {
    id: 898,
    text: 'Worauf weist dieses Verkehrszeichen hin?',
    image: 'assets/images/doppelkurve_rechts.png',
    answers: [
      { text: 'Es folgt eine rechts beginnende Doppelkurve', correct: true },
      { text: 'Ich muss rechts einbiegen', correct: false },
      { text: 'Es folgt eine links beginnende Doppelkurve', correct: false },
      { text: 'Es folgt eine kurvenreiche Strecke', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'على ماذا تشير هذه الإشارة التحذيرية؟',
      answers: [
        'سيتبع منعطف مزدوج يبدأ من جهة اليمين ',
        'يجب أن أنعطف إلى اليمين ',
        'سيتبع منعطف مزدوج يبدأ من جهة اليسار ',
        'الطريق مليء بالمنعطفات '
      ]
    }
  },

  {
    id: 899,
    text: 'Warum sollten Sie bei dieser Kurve Ihre Geschwindigkeit anpassen?',
    image: 'assets/images/doppelkurve_rechts.png',
    answers: [
      { text: 'Weil ich sonst von der Fahrbahn abkommen könnte', correct: true },
      { text: 'Weil ich sonst den vor mir fahrenden Verkehr behindern könnte', correct: false },
      { text: 'Weil ich sonst den nachfolgenden Verkehr behindern würde', correct: false },
      { text: 'Weil ich sonst andere Verkehrsteilnehmer gefährden könnte', correct: true }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'لماذا يجب عليك تقليل السرعة عند هذا المنعطف المزدوج؟',
      answers: [
        'لأنه من الممكن أن أنحرف عن الطريق ',
        'لأني قد أعيق حركة السير أمامي ',
        'لأني قد أبطئ حركة السير خلفي ',
        'لأني قد أعرض باقي السائقين للخطر '
      ]
    }
  },

  {
    id: 906,
    text: 'Was bedeutet dieses Schild mit zwei Kurven – eine nach links, dann nach rechts?',
    image: 'assets/images/doppelkurve_links.png',
    answers: [
      { text: 'Es folgt eine links beginnende Doppelkurve', correct: true },
      { text: 'Ich muss links einbiegen', correct: false },
      { text: 'Es folgt eine rechts beginnende Doppelkurve', correct: false },
      { text: 'Es folgt eine kurvenreiche Strecke', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني هذه الإشارة التي تظهر منعطفين، الأول لليسار؟',
      answers: [
        'قادم منعطف مزدوج يبدأ من جهة اليسار ',
        'يجب أن أنعطف يسارًا ',
        'قادم منعطف مزدوج يبدأ من جهة اليمين ',
        'الطريق يحتوي على منعطفات كثيرة '
      ]
    }
  },

  {
    id: 907,
    text: 'Warum ist es wichtig, vor einer Doppelkurve die Geschwindigkeit zu reduzieren?',
    image: 'assets/images/doppelkurve_links.png',
    answers: [
      { text: 'Weil ich sonst von der Fahrbahn abkommen könnte', correct: true },
      { text: 'Weil ich sonst andere Verkehrsteilnehmer gefährden könnte', correct: true },
      { text: 'Weil ich sonst den vor mir fahrenden Verkehr behindern könnte', correct: false },
      { text: 'Weil ich sonst den nachfolgenden Verkehr behindern würde', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ليش مهم تخفف السرعة قبل منعطف مزدوج زي اللي بالصورة؟',
      answers: [
        'لأني ممكن أطلع عن الشارع ',
        'لأني ممكن أعرّض باقي السائقين للخطر ',
        'لأني ممكن أبطئ السائق اللي قدامي ',
        'لأني ممكن أبطئ السائقين وراي '
      ]
    }
  },

  {
    id: 916,
    text: 'Worauf weist dieses Verkehrszeichen mit dem Gefälle von 10 % hin?',
    image: 'assets/images/gefaelle_10.png',
    answers: [
      { text: 'Es folgt ein gefährliches Gefälle', correct: true },
      { text: 'Es folgt eine besonders unfallträchtige Strecke', correct: false },
      { text: 'Es folgt eine Mautstrecke', correct: false },
      { text: 'Es folgt eine starke Steigung', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'شو معنى هاي الإشارة اللي فيها نزول 10٪؟',
      answers: [
        'في طريق نازل وخطير ',
        'في طريق كثير حوادث ',
        'في طريق برسوم عبور ',
        'في طلعة قوية '
      ]
    }
  },

  {
    id: 917,
    text: 'Worauf achten Sie beim Befahren einer starken Steigung?',
    image: 'assets/images/steigung_10.png',
    answers: [
      { text: 'Ich beobachte – wenn möglich – die Kühlmitteltemperatur', correct: true },
      { text: 'Ich fahre auf jeden Fall nur mit dem 1. Gang', correct: false },
      { text: 'Ich achte darauf, einen passenden Gang zu wählen', correct: true },
      { text: 'Ich beobachte die Drehzahl des Motors', correct: true }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'شو بتنتبهي لما تكوني سايقة بطريق فيه طلعة قوية؟',
      answers: [
        'براقب حرارة التبريد إذا ممكن ',
        'بظل سايق على الغيار الأول فقط ',
        'باختار الغيار المناسب حسب الوضع ',
        'براقب عدد دورات المحرك '
      ]
    }
  },


  {
    id: 924,
    text: 'Was bedeutet dieses Verkehrszeichen mit 10 % Gefälle?',
    image: 'assets/images/gefaelle_10.png',
    answers: [
      { text: 'Es folgt eine besonders unfallträchtige Strecke', correct: false },
      { text: 'Es folgt ein gefährliches Gefälle', correct: true },
      { text: 'Es folgt eine Mautstrecke', correct: false },
      { text: 'Es folgt eine starke Steigung', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'شو معنى هاي الإشارة اللي فيها نزول 10٪؟',
      answers: [
        'جاي طريق بيصير فيه حوادث كتير ',
        'فيه نزول حاد وخطر ',
        'فيه رسوم مرور ',
        'جاي طلعة قوية '
      ]
    }
  },

  {
    id: 925,
    text: 'Wie verhalten Sie sich, wenn Sie dieses Verkehrszeichen mit 10 % Gefälle sehen?',
    image: 'assets/images/gefaelle_10.png',
    answers: [
      { text: 'Ich schalte auf den Gang, bei dem die Motorbremswirkung ausreicht, damit das Fahrzeug nicht schneller wird', correct: true },
      { text: 'Ich fahre auf jeden Fall nur mit dem 1. Gang', correct: false },
      { text: 'Ich werde nicht ständig mitbremsen', correct: true },
      { text: 'Ich beobachte – wenn möglich – die Kühlmitteltemperatur', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف تتصرف لما تشوف إشارة فيها نزول 10%؟',
      answers: [
        'بنزل غيار مناسب يخلي السيارة ما تسرع ',
        'بمشي بس بالغيار الأول ',
        'ما بضغط فرامل كل الوقت ',
        'براقب حرارة المحرك إذا بقدر '
      ]
    }
  },

  {
    id: 932,
    text: 'Worauf weist Sie dieses Verkehrszeichen hin?',
    image: 'assets/images/fahrbahnverengung_beidseitig.png',
    answers: [
      { text: 'Auf eine beidseitige Fahrbahnverengung', correct: true },
      { text: 'Auf eine einseitige Fahrbahnverengung', correct: false },
      { text: 'Auf eine Brücke', correct: false },
      { text: 'Auf einen Tunnel', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'على ماذا تشير هذه الإشارة؟',
      answers: [
        'الطريق يضيق من الطرفين ',
        'الطريق يضيق من طرف واحد ',
        'في جسر قادم ',
        'في نفق قادم '
      ]
    }
  },

  {
    id: 933,
    text: 'Sie fahren auf einer Freilandstraße und sehen dieses Verkehrszeichen. Wie weit ist die Gefahrenstelle entfernt?',
    image: 'assets/images/fahrbahnverengung_beidseitig.png',
    answers: [
      {
        text: 'Zwischen 150 m und 250 m', correct: true
      },
      { text: 'Auf einer Autobahn zwischen 250 m und 400 m', correct: true },
      { text: 'Zwischen 500 m und 1.000 m', correct: false },
      { text: 'Zwischen 25 m und 50 m', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'أنت تقود على طريق خارج المدينة وشاهدت هذه الإشارة. كم يبعد موقع الخطر؟',
      answers: [
        'بين 150 و250 متر ',
        'على الأوتوبان بين 250 و400 متر ',
        'بين 500 و1000 متر ',
        'بين 25 و50 متر '
      ]
    }
  },

  {
    id: 940,
    text: 'Worauf weist Sie dieses Verkehrszeichen hin?',
    image: 'assets/images/fahrbahnverengung_links.png',
    answers: [
      { text: 'Auf eine linksseitige Fahrbahnverengung', correct: true },
      { text: 'Auf eine beidseitige Fahrbahnverengung', correct: false },
      { text: 'Auf einen Tunnel', correct: false },
      { text: 'Auf eine rechtsseitige Fahrbahnverengung', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'على ماذا تشير هذه الإشارة؟',
      answers: [
        'تضييق من جهة اليسار ',
        'تضييق من الجهتين ',
        'نفق ',
        'تضييق من جهة اليمين '
      ]
    }
  },

  {
    id: 941,
    text: 'Sie fahren auf einer Freilandstraße und sehen dieses Verkehrszeichen. Wie weit ist die Gefahrenstelle entfernt?',
    image: 'assets/images/fahrbahnverengung_links.png',
    answers: [
      { text: 'Auf einer Autobahn zwischen 250 m und 400 m', correct: true },
      { text: 'Zwischen 500 m und 1.000 m', correct: false },
      { text: 'Zwischen 150 m und 250 m', correct: true },
      { text: 'Zwischen 25 m und 50 m', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'أنت تقود في طريق ريفي وترى هذه الإشارة. كم تبعد نقطة الخطر؟',
      answers: [
        'على أوتوبان: بين 250 و400 متر ',
        'بين 500 و1000 متر ',
        'بين 150 و250 متر ',
        'بين 25 و50 متر '
      ]
    }
  },
  {
    id: 950,
    text: 'Worauf weist Sie dieses Verkehrszeichen hin?',
    image: 'assets/images/fahrbahnverengung_rechtsseitig.png',
    answers: [
      { text: 'Auf eine rechtsseitige Fahrbahnverengung', correct: true },
      { text: 'Auf eine linksseitige Fahrbahnverengung', correct: false },
      { text: 'Auf eine beidseitige Fahrbahnverengung', correct: false },
      { text: 'Auf einen Tunnel', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'على ماذا تشير لك هذه الإشارة؟',
      answers: [
        'تضييق في جهة اليمين ',
        'تضييق في جهة اليسار ',
        'تضييق من الجهتين ',
        'نفق '
      ]
    }
  },

  {
    id: 951,
    text: 'Sie fahren auf einer Freilandstraße und sehen dieses Verkehrszeichen. Wie weit ist die Gefahrenstelle entfernt?',
    image: 'assets/images/fahrbahnverengung_rechtsseitig.png',
    answers: [
      { text: 'Zwischen 150 m und 250 m', correct: true },
      { text: 'Auf einer Autobahn zwischen 250 m und 400 m', correct: true },
      { text: 'Zwischen 500 m und 1.000 m', correct: false },
      { text: 'Zwischen 25 m und 50 m', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'أنت تقود في طريق خارج المدينة وترى هذه الإشارة. كم تبعد منطقة الخطر؟',
      answers: [
        'بين 150 و 250 متر ',
        'على أوتوستراد: بين 250 و 400 متر ',
        'بين 500 و 1000 متر ',
        'بين 25 و 50 متر '
      ]
    }
  },

  {
    id: 964,
    text: 'Was zeigt dieses Verkehrszeichen an?',
    image: 'assets/images/seitenwind.png',
    answers: [
      { text: 'Eine Stelle, wo häufig starker Seitenwind auftritt', correct: true },
      { text: 'Starken Flugbetrieb', correct: false },
      { text: 'Windräder', correct: false },
      { text: 'Einen Flugplatz', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني هذه الإشارة؟',
      answers: [
        'مكان توجد فيه رياح جانبية قوية بشكل متكرر ',
        'حركة طيران كثيفة ',
        'عنفات ريحية (توربينات هوائية) ',
        'مطار '
      ]
    }
  },


  {
    id: 965,
    text: 'Wie verhalten Sie sich, wenn Ihr Fahrzeug starkem Seitenwind ausgesetzt ist?',
    image: 'assets/images/seitenwind.png',
    answers: [
      { text: 'Ich halte das Lenkrad bzw. den Lenker fest', correct: true },
      { text: 'Ich fahre erforderlichenfalls langsamer', correct: true },
      { text: 'Ich fahre in der Fahrbahnmitte', correct: false },
      { text: 'Ich halte an und warte, bis der Wind nachlässt', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف تتصرف عندما تتعرض سيارتك لرياح جانبية قوية؟',
      answers: [
        'أُمسك المقود بإحكام ',
        'أقود بسرعة أبطأ إذا لزم الأمر ',
        'أقود في منتصف الطريق ',
        'أتوقف وأنتظر حتى تهدأ الرياح '
      ]
    }
  },

  {
    id: 972,
    text: 'Was kündigt dieses Verkehrszeichen an?',
    image: 'assets/images/ampel_warnung.png',
    answers: [
      { text: 'Eine Ampel', correct: true },
      { text: 'Eine Schule', correct: false },
      { text: 'Eine Eisenbahnkreuzung', correct: false },
      { text: 'Eine Baustelle', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما الذي تُعلنه هذه الإشارة المرورية؟',
      answers: [
        'إشارة مرور 🚦 ',
        'مدرسة ',
        'معبر سكة حديد ',
        'ورشة أو أعمال بناء '
      ]
    }
  },

  {
    id: 973,
    text: 'Mit welchen Signalanlagen müssen Sie rechnen, wenn Sie dieses Verkehrszeichen sehen?',
    image: 'assets/images/ampel_warnung.png',
    answers: [
      { text: 'Mit einer Ampel bei einem Schutzweg', correct: true },
      { text: 'Mit einem Lichtzeichen bei einer Eisenbahnkreuzung', correct: false },
      { text: 'Mit einer Notrufsäule', correct: false },
      { text: 'Mit einer Ampel bei einer Kreuzung', correct: true }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'مع أي إشارات ضوئية يجب أن تتوقعها عندما ترى هذه العلامة؟',
      answers: [
        'إشارة ضوئية عند ممر مشاة ',
        'ضوء عند تقاطع سكة حديد ',
        'عمود طوارئ ',
        'إشارة ضوئية عند تقاطع '
      ]
    }
  },


  {
    id: 980,
    text: 'Welche Gefahr wird hier angezeigt?',
    image: 'assets/images/gegenverkehr_warnung.png',
    answers: [
      { text: 'Eine Überholstelle', correct: false },
      { text: 'Gegenverkehr', correct: true },
      { text: 'Dass nur ein Fahrstreifen zur Verfügung steht', correct: false },
      { text: 'Eine Fahrbahnverengung', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما الخطر الذي تشير إليه هذه العلامة؟',
      answers: [
        'مكان للتجاوز ',
        'حركة مرور مقابلة ',
        'مسار واحد فقط متاح ',
        'تضييق في الطريق '
      ]
    }
  },

  {
    id: 981,
    text: 'Auf welchen Straßenstellen ist dieses Verkehrszeichen angebracht?',
    image: 'assets/images/gegenverkehr_warnung.png',
    answers: [
      { text: 'Dort, wo ich bei Gegenverkehr Wartepflicht habe', correct: false },
      { text: 'Bei Engstellen', correct: false },
      { text: 'Dort, wo der Gegenverkehr Wartepflicht hat', correct: false },
      { text: 'Dort, wo ich das Ende einer Einbahnstraße nicht erkennen kann', correct: true }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'في أي موضع من الطريق تُستخدم هذه العلامة؟',
      answers: [
        'عندما أكون ملزم بانتظار المرور المقابل ',
        'عند مكان ضيق ',
        'عندما يكون المرور المقابل ملزم بالانتظار ',
        'عندما لا أستطيع معرفة نهاية شارع باتجاه واحد '
      ]
    }
  },

  {
    id: 988,
    text: 'Auf welche Gefahr werden Sie durch dieses Verkehrszeichen aufmerksam gemacht?',
    image: 'assets/images/kinder_warnung.png',
    answers: [
      { text: 'Auf Kinder', correct: true },
      { text: 'Auf eine Wohnstraße', correct: false },
      { text: 'Auf eine Fußgängerzone', correct: false },
      { text: 'Auf einen Schutzweg', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Schwer',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'على أي خطر تُحذّرك هذه العلامة؟',
      answers: [
        'وجود أطفال (بالقرب من مدارس أو روضات) ',
        'شارع سكني ',
        'منطقة مشاة فقط ',
        'ممر مشاة (خطوط بيضاء) '
      ]
    }
  },

  {
    id: 989,
    text: 'Wie verhalten Sie sich, wenn Sie dieses Verkehrszeichen sehen?',
    image: 'assets/images/kinder_warnung.png',
    answers: [
      { text: 'Ich fahre langsamer', correct: true },
      { text: 'Ich rechne damit, dass plötzlich Kinder über die Fahrbahn laufen könnten', correct: true },
      { text: 'Ich beobachte die Fahrbahnränder besonders genau', correct: true },
      { text: 'Ich gebe ab hier Hupzeichen', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف تتصرف عند رؤية هذه العلامة؟',
      answers: [
        'أُبطئ السرعة ',
        'أتوقع أن الأطفال قد يعبرون فجأة ',
        'أراقب حواف الطريق بانتباه',
        'أبدأ بالزمور (خطأ)'
      ]
    }
  },


  {
    id: 1078,
    text: 'Worauf weist Sie dieses Verkehrszeichen hin?',
    image: 'assets/images/radfahrer_ueberfahrt.png',
    answers: [
      { text: 'Auf einen Radweg', correct: false },
      { text: 'Auf einen Mehrzweckfahrstreifen', correct: false },
      { text: 'Auf eine Radfahrerüberfahrt', correct: true },
      { text: 'Auf einen Radfahrstreifen', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'على ماذا يُشير هذا الشاخص المروري؟',
      answers: [
        'مسار للدراجات ',
        'مسار متعدد الأغراض ',
        'ممر عبور للدراجات ',
        'شريط دراجات '
      ]
    }
  },


  {
    id: 1079,
    text: 'Wie werden Sie sich hier verhalten?',
    image: 'assets/images/radfahrer_ueberfahrt.png',
    answers: [
      { text: 'Ich halte vor dem Zeichen an, wenn sich ein Radfahrer nähert', correct: false },
      { text: 'Ich muss umkehren, weil diese Straße nur für Radfahrer bestimmt ist', correct: false },
      { text: 'Ich rechne damit, dass eine Radfahrerüberfahrt kommt', correct: true },
      { text: 'Ich fahre langsamer, wenn die Sicht auf die Radfahrerüberfahrt schlecht ist', correct: true }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف تتصرف عند رؤية هذه العلامة؟',
      answers: [
        'أتوقف قبل العلامة عند اقتراب دراجة ',
        'يجب أن أرجع للخلف لأن الطريق مخصص فقط للدراجات ',
        'أتوقع وجود ممر لعبور الدراجات',
        'أُخفف السرعة إذا كانت الرؤية ضعيفة على الممر'
      ]
    }
  },

  {
    id: 1086,
    text: 'Auf welche Gefahr weist dieses Verkehrszeichen hin?',
    image: 'assets/images/weidetiere_warnung.png',
    answers: [
      { text: 'Auf Wildwechsel', correct: false },
      { text: 'Auf einen Zoo', correct: false },
      { text: 'Auf ein Tierschutzgebiet', correct: false },
      { text: 'Auf unbeaufsichtigte Weidetiere', correct: true }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'على أي خطر تشير هذه الإشارة المرورية؟',
      answers: [
        'عبور حيوانات برية (مثل الغزلان)',
        'وجود حديقة حيوان',
        'منطقة محمية للحيوانات',
        'حيوانات رعوية سائبة (بقر، غنم)'
      ]
    }
  },

  {
    id: 1087,
    text: 'Wie werden Sie sich hier verhalten?',
    image: 'assets/images/weidetiere_warnung.png',
    answers: [
      { text: 'Wenn Weidetiere auf der Fahrbahn stehen, fahre ich langsamer. Falls notwendig, bleibe ich stehen.', correct: true },
      { text: 'Ich suche mir eine andere Straße', correct: false },
      { text: 'Ich gebe Warnzeichen mit der Lichthupe', correct: false },
      { text: 'Ich gebe Warnzeichen mit der Hupe', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف تتصرف إذا كانت هناك حيوانات رعوية على الطريق؟',
      answers: [
        'أقود ببطء وإذا لزم الأمر أتوقف',
        'أبحث عن طريق آخر',
        'أشغل الأضواء العالية للتحذير',
        'أستخدم البوق لتحذيرهم'
      ]
    }
  },

  {
    id: 1094,
    text: 'Auf welche Gefahr wird hier hingewiesen?',
    image: 'assets/images/wildwechsel_warnung.png',
    answers: [
      { text: 'Auf Wildwechsel', correct: true },
      { text: 'Auf ein Naturschutzgebiet', correct: false },
      { text: 'Auf ein Tierschutzgebiet', correct: false },
      { text: 'Auf unbeaufsichtigte Weidetiere', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما هو الخطر المشار إليه بهذه الإشارة؟',
      answers: [
        'عبور الحيوانات البرية',
        'منطقة محمية طبيعية',
        'منطقة حماية حيوانات',
        'حيوانات رعوية سائبة'
      ]
    }
  },

  {
    id: 1095,
    text: 'Wie verhalten Sie sich, wenn Sie dieses Verkehrszeichen sehen?',
    image: 'assets/images/wildwechsel_warnung.png',
    answers: [
      { text: 'Ich werde erforderlichenfalls die Geschwindigkeit reduzieren', correct: true },
      { text: 'Ich beobachte auch den Bereich unmittelbar neben den Fahrbahnrändern', correct: true },
      { text: 'Ich werde jeden Lärm vermeiden', correct: false },
      { text: 'Ich werde sofort abblenden', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف تتصرف عند رؤية هذه الإشارة؟',
      answers: [
        'أُخفّض السرعة عند الحاجة',
        'أراقب جانبَي الطريق جيداً',
        'أتجنب إصدار أي ضجيج',
        'أحول فوراً الضوء إلى ضوء منخفض'
      ]
    }
  },

  {
    id: 1102,
    text: 'Worauf weist Sie dieses Verkehrszeichen hin?',
    image: 'assets/images/flugbetrieb_warnung.png',
    answers: [
      { text: 'Auf Flugbetrieb', correct: true },
      { text: 'Auf ein Versuchsgelände', correct: false },
      { text: 'Auf eine Flugzeugwerft', correct: false },
      { text: 'Auf einen Truppenübungsplatz', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'إلى ماذا تشير هذه العلامة التحذيرية؟',
      answers: [
        'نشاط طيران',
        'منطقة تجارب',
        'حظيرة طائرات',
        'ساحة تدريب عسكرية'
      ]
    }
  },

  {
    id: 1103,
    text: 'Womit müssen Sie bei diesem Verkehrszeichen rechnen?',
    image: 'assets/images/flugbetrieb_warnung.png',
    answers: [
      { text: 'Mit tieffliegenden Flugzeugen und entsprechendem Lärm', correct: true },
      { text: 'Damit, dass Flugzeuge auf der Fahrbahn landen', correct: false },
      { text: 'Mit starker Sogwirkung', correct: false },
      { text: 'Mit starkem Seitenwind', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'بماذا يجب أن تتوقع عند رؤية هذه العلامة؟',
      answers: [
        'بطائرات تطير على ارتفاع منخفض وضوضاء عالية',
        'أن تهبط الطائرات على الطريق',
        'تأثير شفط قوي',
        'رياح جانبية قوية'
      ]
    }
  },

  {
    id: 1108,
    text: 'Was bedeuten diese Verkehrszeichen für Sie?',
    image: 'assets/images/unebene_fahrbahn_40m.png',
    answers: [
      { text: 'Dass nach 40 m eine Aufwölbung oder Querrinne kommt', correct: true },
      { text: 'Dass ein 40 m langes Schlagloch kommt', correct: false },
      { text: 'Dass eine 40 m lange Aufwölbung kommt', correct: false },
      { text: 'Dass eine 40 m lange Baustelle kommt', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني لك هذه العلامة المرورية؟',
      answers: [
        'أنه بعد 40 مترًا يوجد ارتفاع أو تجويف عرضي في الطريق',
        'أن هناك حفرة بطول 40 متر',
        'أن هناك ارتفاع بطول 40 متر',
        'أن هناك ورشة بناء بطول 40 متر'
      ]
    }
  },

  {
    id: 1109,
    text: 'Wie verhalten Sie sich, wenn Sie jetzt mit einer Geschwindigkeit von 90 km/h unterwegs sind?',
    image: 'assets/images/unebene_fahrbahn_40m.png',
    answers: [
      { text: 'Ich bremse ab und weiche auf das Bankett aus', correct: false },
      { text: 'Ich muss nur das Lenkrad bzw. den Lenker festhalten', correct: false },
      { text: 'Ich fahre mit 90 km/h weiter, wenn die Fahrbahn trocken ist', correct: false },
      { text: 'Ich passe meine Fahrgeschwindigkeit der Situation an', correct: true }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف تتصرف إذا كنت تسير الآن بسرعة 90 كم/س؟',
      answers: [
        'أبطئ السرعة وأتجه إلى جانب الطريق',
        'يجب فقط أن أمسك المقود بإحكام',
        'أتابع بسرعة 90 كم/س إذا كان الطريق جافًا',
        'أُكيّف سرعتي حسب الموقف'
      ]
    }
  },

  {
    id: 1112,
    text: 'Worauf weist dieses Verkehrszeichen hin?',
    image: 'assets/images/gefahr_allgemein.png',
    answers: [
      { text: 'Auf eine Gefahr, für die es kein eigenes Gefahrenzeichen gibt', correct: true },
      { text: 'Auf eine Unfallstelle', correct: false },
      { text: 'Auf eine Baustelle', correct: false },
      { text: 'Auf eine unklare Verkehrssituation', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'إلى ماذا تشير هذه العلامة التحذيرية؟',
      answers: [
        'تشير إلى خطر لا توجد له علامة تحذير خاصة به',
        'تشير إلى موقع حادث',
        'تشير إلى ورشة بناء',
        'تشير إلى وضع مروري غير واضح'
      ]
    }
  },

  {
    id: 1113,
    text: 'Wie kann Ihnen bei diesem Verkehrszeichen die betreffende Gefahr angezeigt werden?',
    image: 'assets/images/gefahr_allgemein.pn',
    answers: [
      { text: 'Durch ein gelbes Blinklicht', correct: false },
      { text: 'Durch eine Signalscheibe', correct: false },
      { text: 'Durch eine Zusatztafel', correct: true },
      { text: 'Durch die Größe des Verkehrszeichens', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف يمكن توضيح نوع الخطر المشار إليه بهذه العلامة التحذيرية؟',
      answers: [
        'عن طريق ضوء أصفر وامض',
        'عن طريق قرص إشاري',
        'عن طريق لوحة إضافية توضيحية',
        'عن طريق حجم علامة المرور'
      ]
    }
  },

  {
    id: 1200,
    text: 'Welche Gefahr wird hier angezeigt?',
    image: 'assets/images/gegenverkehr_4km.png',
    answers: [
      { text: 'Dass eine Überholstelle kommt', correct: false },
      { text: 'Gegenverkehr', correct: true },
      { text: 'Eine Fahrbahnverengung', correct: false },
      { text: 'Dass nur ein Fahrstreifen zur Verfügung steht', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما هو نوع الخطر الذي تشير إليه هذه العلامة؟',
      answers: [
        'أن هناك مكانًا للتجاوز قادمًا',
        'وجود حركة مرور قادمة من الاتجاه المعاكس',
        'تضييق في الطريق',
        'أن هناك مسارًا واحدًا فقط متاحًا'
      ]
    }
  },

  {
    id: 1201,
    text: 'Was bedeutet die Zusatztafel unter diesem Verkehrszeichen?',
    image: 'assets/images/gegenverkehr_4km.png',
    answers: [
      { text: 'Ich muss in 4 km Entfernung mit Gegenverkehr rechnen', correct: false },
      { text: 'Ich muss auf einer Länge von 4 km mit Gegenverkehr rechnen', correct: true },
      { text: 'Auf einer Länge von 4 km bestehen getrennte Richtungsfahrbahnen', correct: false },
      { text: 'Auf einer Länge von 4 km sind zwei Fahrstreifen für meine Fahrtrichtung vorhanden', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني اللوحة الإضافية تحت هذه العلامة المرورية؟',
      answers: [
        'يجب أن أتوقع وجود حركة مرور معاكسة على بُعد 4 كم',
        'يجب أن أتوقع وجود حركة مرور معاكسة على طول 4 كم',
        'يوجد في مسافة 4 كم مساران منفصلان للاتجاهين',
        'يوجد في مسافة 4 كم مساران في اتجاهي فقط'
      ]
    }
  },


  {
    id: 1208,
    text: 'Auf welche Gefahr wird hier hingewiesen?',
    image: 'assets/images/schleudergefahr_regen.png',
    answers: [
      { text: 'Auf erhöhte Schleudergefahr bei nasser Fahrbahn', correct: true },
      { text: 'Auf eine kurvenreiche Straße', correct: false },
      { text: 'Auf eine dicht befahrene Straße', correct: false },
      { text: 'Auf eine schmale Straße', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما هو نوع الخطر المشار إليه هنا؟',
      answers: [
        'خطر متزايد للانزلاق عند بلل الطريق',
        'طريق يحتوي على العديد من المنعطفات',
        'طريق مزدحم بكثافة مرورية',
        'طريق ضيق'
      ]
    }
  },

  {
    id: 1209,
    text: 'Wie werden Sie sich verhalten, wenn Sie diese Verkehrszeichen sehen?',
    image: 'assets/images/schleudergefahr_regen.png',
    answers: [
      { text: 'Ich achte besonders auf wassergefüllte Spurrinnen', correct: true },
      { text: 'Ich werde meine Fahrgeschwindigkeit den gegebenen Verhältnissen anpassen', correct: true },
      { text: 'Ich vermeide ruckartiges Lenken', correct: true },
      { text: 'Ich muss das Tempo auf Schrittgeschwindigkeit vermindern', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف تتصرف عندما ترى هذه العلامة المرورية؟',
      answers: [
        'أنتبه بشكل خاص للأخاديد المليئة بالماء على الطريق',
        'سأقوم بتعديل سرعتي حسب ظروف الطريق',
        'أتجنب التوجيه المفاجئ أو الحاد',
        'يجب أن أخفّض سرعتي إلى سرعة المشي'
      ]
    }
  },

  {
    id: 1216,
    text: 'Womit müssen Sie bei diesen Verkehrszeichen rechnen?',
    image: 'assets/images/schleudergefahr_schnee.png',
    answers: [
      { text: 'Mit Schleudergefahr bei Eisbildung', correct: true },
      { text: 'Mit Aquaplaning', correct: false },
      { text: 'Mit einer gefährlichen Kurve', correct: false },
      { text: 'Mit Schleudergefahr bei Schneelage', correct: true }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'بماذا يجب أن تتوقع عند رؤية هذه العلامة المرورية؟',
      answers: [
        'خطر الانزلاق عند تشكل الجليد',
        'خطر الانزلاق نتيجة الانزلاق المائي (Aquaplaning)',
        'وجود منعطف خطر',
        'خطر الانزلاق عند وجود طبقة من الثلج على الطريق'
      ]
    }
  },

  {
    id: 1217,
    text: 'Wie werden Sie sich verhalten, wenn Sie diese Verkehrszeichen sehen?',
    image: 'assets/images/schleudergefahr_schnee.png',
    answers: [
      { text: 'Ich muss das Tempo auf Schrittgeschwindigkeit vermindern', correct: false },
      { text: 'Ich werde mit rutschigen Fahrbahnstellen rechnen', correct: true },
      { text: 'Ich muss eine andere Straße suchen', correct: false },
      { text: 'Ich werde meine Fahrgeschwindigkeit vor allem bei Schnee oder Eis den gegebenen Verhältnissen anpassen', correct: true }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف ستتصرف عندما ترى هذه العلامة المرورية؟',
      answers: [
        'يجب أن أخفف السرعة إلى سرعة المشي',
        'سأتوقع وجود أماكن زلقة على الطريق',
        'يجب أن أبحث عن طريق بديل',
        'سأكيّف سرعتي حسب الظروف، خاصة عند وجود ثلج أو جليد'
      ]
    }
  },

  {
    id: 1248,
    text: 'Auf welche Gefahr werden Sie hier hingewiesen?',
    image: 'assets/images/gefaehrliches_gefaelle_1800m.png',
    answers: [
      { text: 'Es folgt ein 1.800 m langes, gefährliches Gefälle', correct: true },
      { text: 'In 1.800 m folgt ein gefährliches Gefälle', correct: false },
      { text: 'In 1.800 m folgt eine starke Steigung', correct: false },
      { text: 'Ich habe auf einer Strecke von 1.800 m mit Bodenunebenheiten zu rechnen', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما هو الخطر المشار إليه هنا؟',
      answers: [
        'يوجد منحدر خطير بطول 1800 متر قادم',
        'بعد 1800 متر يوجد منحدر خطير',
        'بعد 1800 متر يوجد صعود شديد',
        'أتوقع وجود مطبات على امتداد 1800 متر'
      ]
    }
  },

  {
    id: 1249,
    text: 'Wie verhalten Sie sich, wenn Sie zu diesen Verkehrszeichen kommen?',
    image: 'assets/images/gefaehrliches_gefaelle_1800m.png',
    answers: [
      { text: 'Ich schalte auf einen höheren Gang', correct: false },
      { text: 'Ich schalte auf den Gang, bei dem die Motorbremswirkung ausreicht, damit das Fahrzeug nicht schneller wird', correct: true },
      { text: 'Ich werde nicht ständig mitbremsen', correct: true },
      { text: 'Ich verzögere auf Schritttempo, um die Bremsen nicht zu überhitzen', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف تتصرف عند وصولك إلى هذه العلامة المرورية؟',
      answers: [
        'أبدّل إلى غيار أعلى',
        'أبدّل إلى غيار يوفر كبحًا كافيًا من المحرك حتى لا تزداد سرعة السيارة',
        'لن أضغط على الفرامل بشكل متواصل',
        'أبطئ إلى سرعة المشي لتجنب ارتفاع حرارة الفرامل'
      ]
    }
  },


  {
    id: 1272,
    text: 'Was wird hier angezeigt?',
    image: 'assets/images/zwei_kreuzungen_ohne_vorrang.png',
    answers: [
      { text: 'Es folgen zwei Kreuzungen mit Straßen ohne Vorrang', correct: true },
      { text: 'Es folgt eine Kreuzung mit zwei Straßen', correct: false },
      { text: 'Ich befinde mich auf jeden Fall auf einer Vorrangstraße', correct: false },
      { text: 'Es folgen zwei gleichrangige Kreuzungen', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تشير هذه العلامة؟',
      answers: [
        'يوجد تقاطعان متتاليان مع شوارع بدون أولوية',
        'يوجد تقاطع مع شارعين قادمين',
        'أنا بالتأكيد على طريق رئيسي له الأولوية',
        'يوجد تقاطعان متساويان في الأهمية'
      ]
    }
  },

  {
    id: 1273,
    text: 'Haben Sie auf den nächsten beiden Kreuzungen Wartepflicht oder Vorrang?',
    image: 'assets/images/zwei_kreuzungen_ohne_vorrang.png',
    answers: [
      { text: 'Ich habe Vorrang gegenüber dem Querverkehr', correct: true },
      { text: 'Ich habe Wartepflicht gegenüber Rechtskommenden, aber Vorrang gegenüber Linkskommenden', correct: false },
      { text: 'Ich habe Wartepflicht gegenüber dem Fließverkehr', correct: false },
      { text: 'Ich habe Vorrang gegenüber dem Gegenverkehr', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'هل لديك حق الأسبقية أو عليك الالتزام بالانتظار عند التقاطعين القادمين؟',
      answers: [
        'لدي أولوية على حركة المرور المتقاطعة (من الجانبين)',
        'عليّ الالتزام بالانتظار للقادمين من اليمين، ولكن لي الأسبقية على القادمين من اليسار',
        'عليّ الالتزام بالانتظار أمام حركة المرور المستمرة',
        'لدي أولوية على حركة المرور القادمة من الاتجاه المعاكس'
      ]
    }
  },


  {
    id: 1547,
    text: 'Auf welche Gefahr macht dieses Verkehrszeichen aufmerksam?',
    image: 'assets/images/steinschlag.png',
    answers: [
      { text: 'Auf Steinschlag', correct: true },
      { text: 'Auf Schleudergefahr', correct: false },
      { text: 'Auf Sprengarbeiten', correct: false },
      { text: 'Auf eine Baustelle', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما هو نوع الخطر الذي تشير إليه هذه العلامة؟',
      answers: [
        'خطر تساقط الصخور',
        'خطر الانزلاق',
        'أعمال تفجير',
        'منطقة أشغال (ورشة بناء)'
      ]
    }
  },

  {
    id: 1548,
    text: 'Wie werden Sie sich hier verhalten?',
    image: 'assets/images/steinschlag.png',
    answers: [
      { text: 'Ich achte auf Steine auf der Fahrbahn', correct: true },
      { text: 'Ich wähle die Geschwindigkeit so, dass ich vor Steinen auf der Fahrbahn sicher anhalten kann', correct: true },
      { text: 'Ich werde die Gefahrenstelle mit hoher Geschwindigkeit passieren', correct: false },
      { text: 'Ich muss vor dem Gefahrenzeichen anhalten', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف ستتصرف في هذا الموقف؟',
      answers: [
        'أنتبه لاحتمال وجود حجارة على الطريق',
        'أختار السرعة بحيث أتمكن من التوقف بأمان أمام أي حجارة على الطريق',
        'سأمر بمنطقة الخطر بسرعة عالية',
        'يجب أن أتوقف قبل علامة التحذير'
      ]
    }
  },

  {
    id: 2112,
    text: 'Auf welche Gefahren macht dieses Verkehrszeichen aufmerksam?',
    image: 'assets/images/baustelle.png',
    answers: [
      { text: 'Auf einen Schutzweg', correct: false },
      { text: 'Auf Steinschlag', correct: false },
      { text: 'Auf spielende Kinder', correct: false },
      { text: 'Auf eine Baustelle und die damit verbundenen Gefahren', correct: true }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'على أي نوع من المخاطر تشير هذه العلامة المرورية؟',
      answers: [
        'تشير إلى ممر مشاة محمي (شوتسفيغ)',
        'تشير إلى خطر تساقط الحجارة',
        'تشير إلى وجود أطفال يلعبون',
        'تشير إلى ورشة بناء والمخاطر المرتبطة بها'
      ]
    }
  },

  {
    id: 2113,
    text: 'Wie werden Sie sich hier verhalten?',
    image: 'assets/images/baustelle.png',
    answers: [
      { text: 'Ich muss sofort anhalten', correct: false },
      { text: 'Ich achte darauf, ob Bauarbeiter die Fahrbahn betreten', correct: true },
      { text: 'Ich achte auch auf andere für Baustellenabschnitte typische Verkehrszeichen', correct: true },
      { text: 'Ich verringere gegebenenfalls meine Geschwindigkeit, da ich mit Verunreinigungen der Straße rechnen muss', correct: true }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف ستتصرف في هذا الموقف؟',
      answers: [
        'يجب أن أتوقف فورًا',
        'أنتبه إذا كان عمال البناء قد يدخلون الطريق',
        'أنتبه أيضًا إلى علامات مرورية أخرى خاصة بمناطق الورش',
        'أقوم بتخفيف السرعة إذا لزم الأمر، لأنني قد أتوقع وجود أوساخ أو عوائق على الطريق'
      ]
    }
  },

  {
    id: 466,
    text: 'Wie schnell dürfen Sie ab diesem Verkehrszeichen fahren?',
    image: 'assets/images/zone_30.png',
    answers: [
      { text: 'Durchschnittlich 30 km/h', correct: false },
      { text: 'In der Zone nur Schrittgeschwindigkeit, auf den anderen Straßen höchstens 30 km/h', correct: false },
      { text: 'Mindestens 30 km/h', correct: false },
      { text: 'Höchstens 30 km/h', correct: true }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Schwer',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كم يجب أن تكون سرعتك القصوى بعد هذه العلامة؟',
      answers: [
        'بمعدل وسطي 30 كم/س',
        'داخل المنطقة بسرعة المشي فقط، وفي الشوارع الأخرى بحد أقصى 30 كم/س',
        'الحد الأدنى 30 كم/س',
        'بحد أقصى 30 كم/س'
      ]
    }
  },

  {
    id: 467,
    text: 'Für welche Strecke gilt die Geschwindigkeitsbeschränkung?',
    image: 'assets/images/zone_30.png',
    answers: [
      { text: 'Bis zum Ende dieser Straße', correct: false },
      { text: 'Auf allen Straßen dieser Zone', correct: true },
      { text: 'Auf dieser Straße nur bis zur nächsten Kreuzung', correct: false },
      { text: 'Bis zum Verkehrszeichen "Ende der Zonenbeschränkung"', correct: true }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'على أي مسافة تسري حدود السرعة هذه؟',
      answers: [
        'حتى نهاية هذا الشارع فقط',
        'في جميع شوارع هذه المنطقة',
        'فقط حتى التقاطع التالي في هذا الشارع',
        'حتى ظهور علامة "نهاية منطقة تحديد السرعة"'
      ]
    }
  },
 
  {
    id: 472,
    text: 'Was ist bei diesem Verkehrszeichen verboten?',
    image: 'assets/images/linksabbiegen_verboten.png',
    answers: [
      { text: 'Das Einbiegen nach rechts', correct: false },
      { text: 'Das Geradeausfahren', correct: false },
      { text: 'Das Linkszufahren', correct: false },
      { text: 'Das Einbiegen nach links', correct: true }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما هو المحظور عند رؤية هذه العلامة المرورية؟',
      answers: [
        'الانعطاف إلى اليمين',
        'المتابعة بشكل مستقيم',
        'الاقتراب من جهة اليسار',
        'الانعطاف إلى اليسار'
      ]
    }
  },

  {
    id: 473,
    text: 'Dürfen Sie bei diesem Zeichen umkehren?',
    image: 'assets/images/linksabbiegen_verboten.png',
    answers: [
      { text: 'Ja', correct: false },
      { text: 'Nein', correct: true },
      { text: 'Ja, wenn in einem Zug gewendet wird', correct: false },
      { text: 'Ja, wenn es auf einer geregelten Kreuzung erfolgt', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'هل يُسمح لك بالدوران (العودة) عند وجود هذه العلامة؟',
      answers: [
        'نعم',
        'لا',
        'نعم، إذا تم الدوران في حركة واحدة متصلة',
        'نعم، إذا تم ذلك في تقاطع منظّم بإشارات مرور'
      ]
    }
  },

  {
    id: 486,
    text: 'Was bedeutet dieses Verkehrszeichen?',
    image: 'assets/images/ende_aller_verbote.png',
    answers: [
      { text: 'Das Ende von Überholverboten und Geschwindigkeitsbeschränkungen', correct: true },
      { text: 'Dass die Einfahrt verboten ist', correct: false },
      { text: 'Das Ende eines Überholverbotes für Lastkraftfahrzeuge', correct: false },
      { text: 'Ein Fahrverbot in beiden Richtungen', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما معنى هذه العلامة المرورية؟',
      answers: [
        'نهاية منع التجاوز وحدود السرعة',
        'دخول الطريق ممنوع',
        'نهاية منع التجاوز للشاحنات فقط',
        'ممنوع القيادة في كلا الاتجاهين'
      ]
    }
  },

  {
    id: 487,
    text: 'Dürfen Sie nach diesem Zeichen ein vierrädriges Leichtkraftfahrzeug (Mopedauto) überholen?',
    image: 'assets/images/ende_aller_verbote.png',
    answers: [
      { text: 'Ja', correct: true },
      { text: 'Ja, aber nur auf einer Freilandstraße', correct: false },
      { text: 'Ja, aber nur auf der rechten Seite', correct: false },
      { text: 'Nein', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'هل يُسمح لك بعد هذه العلامة بتجاوز مركبة خفيفة رباعية العجلات (مثل Mopedauto)؟',
      answers: [
        'نعم',
        'نعم، ولكن فقط على طريق خارج المدينة',
        'نعم، ولكن فقط من الجانب الأيمن',
        'لا'
      ]
    }
  },

  {
    id: 514,
    text: 'Was bedeutet dieses Verkehrszeichen mit der Zusatztafel für Sie?',
    image: 'assets/images/halteverbot_ausgenommen_elektro.png',
    answers: [
      { text: 'In diesem Bereich ist nur das Parken verboten. Davon sind nur Elektrofahrzeuge während des Ladevorganges ausgenommen', correct: false },
      { text: 'In diesem Bereich ist das Halten und Parken verboten. Davon sind nur Lieferfahrzeuge von Energieversorgungsunternehmen ausgenommen', correct: false },
      { text: 'In diesem Bereich ist das Halten und Parken verboten. Davon sind nur Fahrzeuge ausgenommen, die elektrisch beleuchtet werden', correct: false },
      { text: 'In diesem Bereich ist das Halten und Parken verboten. Davon sind nur Elektrofahrzeuge während des Ladevorganges ausgenommen', correct: true }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما معنى هذه العلامة المرورية مع اللوحة الإضافية؟',
      answers: [
        'في هذه المنطقة يُمنع الوقوف فقط. يُستثنى من ذلك المركبات الكهربائية أثناء عملية الشحن فقط',
        'في هذه المنطقة يُمنع الوقوف والتوقف. يُستثنى فقط مركبات شركات الطاقة',
        'في هذه المنطقة يُمنع الوقوف والتوقف. يُستثنى فقط المركبات التي تحتوي على إضاءة كهربائية',
        'في هذه المنطقة يُمنع الوقوف والتوقف. يُستثنى فقط المركبات الكهربائية أثناء عملية الشحن'
      ]
    }
  },

  {
    id: 522,
    text: 'Was ist bei diesem Verkehrszeichen verboten?',
    image: 'assets/images/rechtsabbiegen_verboten.png',
    answers: [
      { text: 'Das Einbiegen nach links', correct: false },
      { text: 'Das Geradeausfahren', correct: false },
      { text: 'Das Rechtszufahren', correct: false },
      { text: 'Das Einbiegen nach rechts', correct: true }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما الذي يُمنع عند رؤية هذه العلامة المرورية؟',
      answers: [
        'الانعطاف إلى اليسار',
        'القيادة بشكل مستقيم',
        'الدخول من اليمين',
        'الانعطاف إلى اليمين'
      ]
    }
  },


  {
    id: 523,
    text: 'Dürfen Sie bei diesem Zeichen umkehren?',
    image: 'assets/images/rechtsabbiegen_verboten.png',
    answers: [
      { text: 'Ja', correct: true },
      { text: 'Nein, außer wenn in einem Zug gewendet wird', correct: false },
      { text: 'Nein, außer wenn es auf einer geregelten Kreuzung erfolgt', correct: false },
      { text: 'Nein', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'هل يُسمح لك بالرجوع (اليو-تيرن) عند وجود هذه العلامة؟',
      answers: [
        'نعم',
        'لا، إلا إذا تم الرجوع بحركة واحدة متصلة',
        'لا، إلا إذا كان عند تقاطع منظم بإشارة مرور',
        'لا'
      ]
    }
  },

  {
    id: 592,
    text: 'Was verbietet dieses Verkehrszeichen?',
    image: 'assets/images/ueberholverbot_auto.png',
    answers: [
      { text: 'Dass ich ein vor mir fahrendes Moped überhole', correct: false },
      { text: 'Dass ich einen vor mir fahrenden LKW überhole', correct: true },
      { text: 'Dass ich ein vor mir fahrendes vierrädriges Leichtkraftfahrzeug (Mopedauto) überhole', correct: true },
      { text: 'Dass ich ein vor mir fahrendes Motorrad überhole', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Schwer',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما الذي تحظره هذه الإشارة المرورية؟',
      answers: [
        'أن أتجاوز دراجة نارية تسير أمامي',
        'أن أتجاوز شاحنة تسير أمامي',
        'أن أتجاوز سيارة رباعية خفيفة (موبيد أوتو) أمامي',
        'أن أتجاوز دراجة نارية أمامي'
      ]
    }
  },

  {
    id: 593,
    text: 'Sie kommen zu diesem Verkehrszeichen. Vor Ihnen fährt ein Traktor. Dieser Traktor blinkt links, um in einen Feldweg einzubiegen. Dürfen Sie rechts überholen?',
    image: 'assets/images/ueberholverbot_auto.png',
    answers: [
      { text: 'Nein, das ist in jedem Fall verboten', correct: false },
      { text: 'Nur dann, wenn der Traktorfahrer ein Handzeichen gibt', correct: false },
      { text: 'Ja, wenn genügend seitlicher Sicherheitsabstand zum Traktor eingehalten werden kann', correct: true },
      { text: 'Ja, wenn der Traktor zum Linkseinbiegen eingeordnet ist', correct: true }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'أمامك جرار يومض يسارًا ليدخل طريقًا زراعيًا. هل يُسمح لك بتجاوزه من اليمين؟',
      answers: [
        'لا، هذا ممنوع في كل الحالات',
        'فقط إذا أعطى سائق الجرار إشارة يدوية',
        'نعم، إذا تم الحفاظ على مسافة أمان جانبية كافية',
        'نعم، إذا تموضع الجرار بشكل صحيح للانعطاف إلى اليسار'
      ]
    }
  },

  {
    id: 614,
    text: 'Was zeigt dieses Verkehrszeichen mit Zusatztafel an?',
    image: 'assets/images/kurzparkzone.png',
    answers: [
      { text: 'Den Beginn einer Kurzparkzone mit Gebührenpflicht', correct: false },
      { text: 'Den Beginn eines Parkverbotes', correct: false },
      { text: 'Ein Parkverbot an Werktagen', correct: false },
      { text: 'Den Beginn einer Kurzparkzone ohne Gebührenpflicht', correct: true }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما الذي تعنيه هذه الإشارة مع اللافتة الإضافية؟',
      answers: [
        'بداية منطقة وقوف قصير مع رسوم إلزامية',
        'بداية حظر للوقوف',
        'حظر وقوف خلال أيام الأسبوع',
        'بداية منطقة وقوف قصير بدون رسوم إلزامية'
      ]
    }
  },

  {
    id: 615,
    text: 'Für welche Fahrzeuge gilt diese Kurzparkzone?',
    image: 'assets/images/kurzparkzone.png',
    answers: [
      { text: 'Nur für einspurige Fahrzeuge', correct: false },
      { text: 'Für alle Fahrzeuge', correct: true },
      { text: 'Nur für Kraftfahrzeuge', correct: false },
      { text: 'Nur für mehrspurige Fahrzeuge', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'لأي مركبات تنطبق منطقة الوقوف القصير هذه؟',
      answers: [
        'فقط للمركبات ذات العجلة الواحدة (مثل الدراجات)',
        'لجميع المركبات',
        'فقط للمركبات ذات المحرك',
        'فقط للمركبات ذات العجلتين أو أكثر'
      ]
    }
  },

  {
    id: 642,
    text: 'Was zeigt dieses Verkehrszeichen mit Zusatztafel an?',
    image: 'assets/images/kurzparkzone_gebuehr.png',
    answers: [
      { text: 'Den Beginn eines Parkverbotes', correct: false },
      { text: 'Den Beginn einer Kurzparkzone mit Gebührenpflicht', correct: true },
      { text: 'Den Beginn einer Kurzparkzone ohne Gebührenpflicht', correct: false },
      { text: 'Ein Parkverbot an Werktagen', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تُظهر لك هذه الإشارة المرورية مع اللوحة الإضافية؟',
      answers: [
        'بداية منع الوقوف',
        'بداية منطقة الوقوف القصير مع التزام بدفع الرسوم',
        'بداية منطقة الوقوف القصير بدون رسوم',
        'منع الوقوف في أيام الأسبوع'
      ]
    }
  },

  {
    id: 643,
    text: 'Für welche Fahrzeuge müssen Sie in dieser Kurzparkzone Gebühren entrichten?',
    image: 'assets/images/kurzparkzone_gebuehr.png',
    answers: [
      { text: 'Für alle Kraftfahrzeuge', correct: false },
      { text: 'Nur für einspurige Fahrzeuge', correct: false },
      { text: 'Nur für mehrspurige Fahrzeuge', correct: true },
      { text: 'Für alle Fahrzeuge', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'لأي المركبات يجب دفع رسوم في منطقة الوقوف القصير هذه؟',
      answers: [
        'لكل المركبات الآلية',
        'فقط للمركبات ذات العجلة الواحدة (مثل الدراجة النارية)',
        'فقط للمركبات متعددة العجلات (مثل السيارات)',
        'لكل أنواع المركبات'
      ]
    }
  },

  {
    id: 650,
    text: 'Welches Verbot gilt ab dem Verkehrszeichen?',
    image: 'assets/images/fahrverbot_breite_2m.png',
    answers: [
      { text: 'Ein Fahrverbot für Fahrzeuge, die höher als 2 m sind', correct: false },
      { text: 'Ein Fahrverbot für Fahrzeuge, deren Ladefläche länger als 2 m ist', correct: false },
      { text: 'Ein Fahrverbot für Fahrzeuge, die länger als 2 m sind', correct: false },
      { text: 'Ein Fahrverbot für Fahrzeuge, die breiter als 2 m sind', correct: true }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما هو الحظر الذي ينطبق ابتداءً من هذه الإشارة المرورية؟',
      answers: [
        'حظر مرور المركبات التي يزيد ارتفاعها عن 2 متر',
        'حظر مرور المركبات التي يزيد طول مساحة التحميل فيها عن 2 متر',
        'حظر مرور المركبات التي يزيد طولها عن 2 متر',
        'حظر مرور المركبات التي يزيد عرضها عن 2 متر'
      ]
    }
  },

  {
    id: 651,
    text: 'Sie ziehen mit Ihrem mehrspurigen Kraftfahrzeug einen Anhänger. Auf welche Breite bezieht sich dieses Verbot?',
    image: 'assets/images/fahrverbot_breite_2m.png',
    answers: [
      { text: 'Auf die durchschnittliche Breite beider Fahrzeuge gemeinsam', correct: false },
      { text: 'Auf die Breite des Zugfahrzeuges und die Breite des Anhängers', correct: true },
      { text: 'Nur auf die Breite des Zugfahrzeuges', correct: false },
      { text: 'Nur auf die Breite des Anhängers', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'أنت تجر مقطورة بسيارتك متعددة المسارات. على أي عرض ينطبق هذا الحظر؟',
      answers: [
        'على متوسط عرض المركبتين معًا',
        'على عرض السيارة القاطرة *وعرض* المقطورة',
        'فقط على عرض السيارة القاطرة',
        'فقط على عرض المقطورة'
      ]
    }
  },


  {
    id: 796,
    text: 'Was bedeuten diese Verkehrszeichen für Sie?',
    image: 'assets/images/tempolimit_80_nass.png',
    answers: [
      { text: 'Ich muss mit mindestens 80 km/h fahren', correct: false },
      { text: 'Ich darf bei bewölktem Himmel höchstens 80 km/h fahren', correct: false },
      { text: 'Ich darf bei nasser Fahrbahn höchstens 80 km/h fahren', correct: true },
      { text: 'Ich muss bei trockener Fahrbahn schneller als 80 km/h fahren', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Schwer',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني لك هذه الإشارة المرورية؟',
      answers: [
        'يجب أن أقود بسرعة لا تقل عن 80 كم/س',
        'يسمح لي بالقيادة بسرعة قصوى 80 كم/س عند وجود غيوم فقط',
        'يسمح لي بالقيادة بسرعة قصوى 80 كم/س عند وجود طريق مبلل',
        'يجب أن أقود بسرعة أكثر من 80 كم/س إذا كان الطريق جافًا'
      ]
    }
  },

  {
    id: 797,
    text: 'Bei welchen Umständen dürfen Sie hier nicht schneller als 80 km/h fahren?',
    image: 'assets/images/tempolimit_80_nass.png',
    answers: [
      { text: 'Wenn die Fahrbahn mit einem durchgehenden Wasserfilm bedeckt ist', correct: true },
      { text: 'Wenn die Fahrbahn trocken, aber das Bankett neben der Fahrbahn durchgehend feucht ist', correct: false },
      { text: 'Wenn die Fahrbahn an einigen Stellen feucht ist', correct: false },
      { text: 'Wenn die Fahrbahn mit Schnee oder Eis bedeckt ist', correct: true }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'في أي ظروف لا يُسمح لك هنا بالقيادة بسرعة تزيد عن 80 كم/س؟',
      answers: [
        'إذا كانت الطريق مغطاة بطبقة مائية مستمرة',
        'إذا كانت الطريق جافة لكن جانبها مبلل بالكامل',
        'إذا كانت بعض أجزاء الطريق فقط مبللة',
        'إذا كانت الطريق مغطاة بالثلج أو الجليد'
      ]
    }
  },

  {
    id: 811,
    text: 'Dürfen Sie nach diesen Verkehrszeichen einen Traktor oder einen Mähdrescher überholen?',
    image: 'assets/images/ueberholverbot_ausnahme_traktor.png',
    answers: [
      { text: 'Ja', correct: true },
      { text: 'Ja, aber nur, wenn der Traktor einen Anhänger zieht', correct: false },
      { text: 'Ja, aber nur auf der rechten Seite', correct: false },
      { text: 'Nein, auf keinen Fall', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Schwer',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'هل يُسمح لك بعد هذه الإشارة بتجاوز جرار أو آلة حصاد؟',
      answers: [
        'نعم',
        'نعم، ولكن فقط إذا كان الجرار يجر مقطورة',
        'نعم، ولكن فقط من الجهة اليمنى',
        'لا، على الإطلاق'
      ]
    }
  },

  {
    id: 812,
    text: 'Dürfen Sie nach diesen Verkehrszeichen ein vierrädriges Leichtkraftfahrzeug (Mopedauto) überholen?',
    image: 'assets/images/ueberholverbot_ausnahme_traktor.png',
    answers: [
      { text: 'Ja, aber nur auf der rechten Seite', correct: false },
      { text: 'Ja, aber nur im Freiland', correct: false },
      { text: 'Nein, auf keinen Fall', correct: false },
      { text: 'Ja', correct: true }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'هل يُسمح لك بعد هذه الإشارة بتجاوز مركبة خفيفة رباعية العجلات (مثل ميني كار)؟',
      answers: [
        'نعم، ولكن فقط من الجهة اليمنى',
        'نعم، ولكن فقط خارج المناطق الحضرية',
        'لا، على الإطلاق',
        'نعم'
      ]
    }
  },


  {
    id: 818,
    text: 'Was bedeutet dieses Verkehrszeichen für Sie?',
    image: 'assets/images/umkehren_verboten.png',
    answers: [
      { text: 'Dass ich umkehren muss', correct: false },
      { text: 'Dass ich nicht auf den linken Fahrstreifen wechseln darf', correct: false },
      { text: 'Dass ich nur nach rechts einbiegen darf', correct: false },
      { text: 'Dass das Umkehren verboten ist', correct: true }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني لك هذه الإشارة المرورية؟',
      answers: [
        'يجب أن أقوم بالالتفاف (U-Turn)',
        'لا يُسمح لي بالانتقال إلى المسار الأيسر',
        'يسمح لي بالانعطاف إلى اليمين فقط',
        'يُمنع القيام بالالتفاف (U-Turn)'
      ]
    }
  },

  {
    id: 819,
    text: 'Dürfen Sie bei diesem Verkehrszeichen nach links einbiegen?',
    image: 'assets/images/umkehren_verboten.png',
    answers: [
      { text: 'Ja, außer ich fahre in einer Einbahnstraße', correct: false },
      { text: 'Ja, außer ich fahre auf einer Vorrangstraße', correct: false },
      { text: 'Ja', correct: true },
      { text: 'Nein', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'هل يُسمح لك بالانعطاف إلى اليسار عند وجود هذه الإشارة؟',
      answers: [
        'نعم، إلا إذا كنت في شارع باتجاه واحد',
        'نعم، إلا إذا كنت في طريق له أولوية المرور',
        'نعم',
        'لا'
      ]
    }
  },

  {
    id: 829,
    text: 'Was bedeutet dieses Verkehrszeichen für Sie?',
    image: 'assets/images/wartepflicht_gegenverkehr.png',
    answers: [
      { text: 'Ich habe Vorrang gegenüber dem Gegenverkehr', correct: false },
      { text: 'Ich muss geradeaus weiterfahren', correct: false },
      { text: 'Ich muss umkehren, da meine Fahrtrichtung gesperrt ist', correct: false },
      { text: 'Ich habe Wartepflicht gegenüber dem Gegenverkehr', correct: true }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني لك هذه الإشارة المرورية؟',
      answers: [
        'لدي أولوية المرور بالنسبة لحركة المرور القادمة',
        'يجب أن أواصل السير مباشرةً',
        'يجب أن أعود لأن اتجاهي مغلق',
        'عليّ التوقف وإعطاء الأولوية لحركة المرور القادمة'
      ]
    }
  },

  {
    id: 830,
    text: 'Sie sind bei diesem Verkehrszeichen bereits in die Engstelle eingefahren. Entgegenkommende Fahrzeuge nähern sich der Engstelle. Wie verhalten Sie sich?',
    image: 'assets/images/vorrang_gegenverkehr.png',
    answers: [
      { text: 'Ich halte an, steige aus und winke den Gegenverkehr vorbei', correct: false },
      { text: 'Ich halte an und schiebe zurück', correct: false },
      { text: 'Ich fahre weiter, da in diesem Fall der Gegenverkehr warten muss', correct: true },
      { text: 'Ich fahre an den rechten Fahrbahnrand und halte an', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'لقد دخلت بالفعل إلى الممر الضيق عند وجود هذه الإشارة. وتقترب مركبات من الاتجاه المعاكس. كيف تتصرف؟',
      answers: [
        'أتوقف، أنزل من السيارة وأُلوّح لحركة المرور القادمة لتتجاوزني',
        'أتوقف وأرجع للخلف',
        'أتابع السير، لأن حركة المرور القادمة يجب أن تنتظر في هذه الحالة',
        'أتحرك إلى حافة الطريق اليمنى وأتوقف'
      ]
    }
  },

  {
    id: 845,
    text: 'Vor Ihnen fährt ein Traktor. Dürfen Sie diesen Traktor nach diesen beiden Verkehrszeichen überholen? Warum?',
    image: 'assets/images/ueberholverbot_2km.png',
    answers: [
      { text: 'Ja, weil ich nach diesen Verkehrszeichen Traktoren überholen darf', correct: false },
      { text: 'Ja, aber nur, wenn der Traktor einen Anhänger zieht', correct: false },
      { text: 'Ja, weil das Überholverbot erst 2 km später beginnt', correct: false },
      { text: 'Nein, weil das Überholverbot ab hier 2 km lang gilt', correct: true }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Schwer',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'أمامك جرار. هل يُسمح لك بتجاوزه بعد وجود هاتين الإشارتين؟ ولماذا؟',
      answers: [
        'نعم، لأن بعد هذه الإشارة يُسمح بتجاوز الجرارات',
        'نعم، ولكن فقط إذا كان الجرار يجر مقطورة',
        'نعم، لأن منع التجاوز يبدأ بعد 2 كم',
        'لا، لأن منع التجاوز يبدأ من هنا ويستمر لمسافة 2 كم'
      ]
    }
  },

  {
    id: 846,
    text: 'Dürfen Sie ab diesen Verkehrszeichen einen LKW überholen, der auf dem rechten Fahrstreifen fährt?',
    image: 'assets/images/ueberholverbot_2km.png',
    answers: [
      { text: 'Ja, aber nur auf der rechten Seite', correct: false },
      { text: 'Nein', correct: true },
      { text: 'Ja, aber nur im Freiland', correct: false },
      { text: 'Ja', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'هل يُسمح لك بعد هذه الإشارة بتجاوز شاحنة تسير في المسار الأيمن؟',
      answers: [
        'نعم، ولكن فقط من الجهة اليمنى',
        'لا',
        'نعم، ولكن فقط خارج المناطق الحضرية',
        'نعم'
      ]
    }
  },


  {
    id: 847,
    text: 'Welches Verbot gilt ab dem Verkehrszeichen?',
    image: 'assets/images/hoehe_verbot_3_5m.png',
    answers: [
      { text: 'Ein Fahrverbot für Fahrzeuge, deren Ladefläche länger als 3,5 m ist', correct: false },
      { text: 'Ein Fahrverbot für Fahrzeuge, die länger als 3,5 m sind', correct: false },
      { text: 'Ein Fahrverbot für Fahrzeuge, die höher als 3,5 m sind', correct: true },
      { text: 'Ein Fahrverbot für Fahrzeuge, die breiter als 3,5 m sind', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما هو الحظر الذي يبدأ من هذه الإشارة المرورية؟',
      answers: [
        'منع مرور المركبات التي يزيد طول سطح التحميل فيها عن 3.5 متر',
        'منع مرور المركبات التي يزيد طولها عن 3.5 متر',
        'منع مرور المركبات التي يزيد ارتفاعها عن 3.5 متر',
        'منع مرور المركبات التي يزيد عرضها عن 3.5 متر'
      ]
    }
  },

  {
    id: 848,
    text: 'Sie ziehen mit Ihrem mehrspurigen Kraftfahrzeug einen Anhänger. Auf welche Höhe bezieht sich dieses Verbot?',
    image: 'assets/images/hoehe_verbot_3_5m.png',
    answers: [
      { text: 'Nur auf die Höhe des Anhängers', correct: false },
      { text: 'Nur auf die Höhe des Zugfahrzeuges', correct: false },
      { text: 'Auf die Höhe des Zugfahrzeuges und die Höhe des Anhängers', correct: true },
      { text: 'Auf die durchschnittliche Höhe beider Fahrzeuge gemeinsam', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'أنت تجر مقطورة بسيارتك متعددة المسارات. على أي ارتفاع ينطبق هذا الحظر؟',
      answers: [
        'فقط على ارتفاع المقطورة',
        'فقط على ارتفاع السيارة القاطرة',
        'على ارتفاع السيارة القاطرة وارتفاع المقطورة معًا',
        'على متوسط ارتفاع المركبتين معًا'
      ]
    }
  },

  {
    id: 853,
    text: 'Was bedeutet dieses Verkehrszeichen mit der Zusatztafel für Sie?',
    image: 'assets/images/halteverbot_ausnahme_taxi_ende.png',
    answers: [
      { text: 'Vor den Verkehrszeichen ist das Halten und Parken verboten. Davon sind nur Taxis ausgenommen', correct: true },
      { text: 'Nach den Verkehrszeichen ist nur das Parken verboten. Davon sind nur Taxis ausgenommen', correct: false },
      { text: 'Nach den Verkehrszeichen ist das Halten und Parken verboten. Davon sind nur Taxis ausgenommen', correct: false },
      { text: 'Vor den Verkehrszeichen ist nur das Parken verboten. Davon sind nur Taxis ausgenommen', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني لك هذه الإشارة المرورية مع اللوحة الإضافية؟',
      answers: [
        'قبل الإشارة، يُمنع الوقوف والتوقف، ويُستثنى من ذلك فقط سيارات الأجرة',
        'بعد الإشارة، يُمنع فقط الوقوف، ويُستثنى من ذلك فقط سيارات الأجرة',
        'بعد الإشارة، يُمنع الوقوف والتوقف، ويُستثنى من ذلك فقط سيارات الأجرة',
        'قبل الإشارة، يُمنع فقط الوقوف، ويُستثنى من ذلك فقط سيارات الأجرة'
      ]
    }
  },

  {
    id: 854,
    text: 'Dürfen Sie hier halten?',
    image: 'assets/images/halteverbot_ausnahme_taxi_ende.png',
    answers: [
      { text: 'Ja, wenn kein Taxi abgestellt ist', correct: false },
      { text: 'Ja, wenn ich kurz halte, um jemanden aus- oder einsteigen zu lassen', correct: true },
      { text: 'Ja, wenn ich eine Ladetätigkeit durchführe', correct: false },
      { text: 'Nein, nie', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'هل يُسمح لك بالتوقف هنا؟',
      answers: [
        'نعم، إذا لم تكن هناك سيارة أجرة متوقفة',
        'نعم، إذا توقفت لفترة قصيرة لإنزال أو صعود شخص',
        'نعم، إذا كنت تقوم بتحميل أو تفريغ البضائع',
        'لا، أبدًا'
      ]
    }
  },

  {
    id: 855,
    text: 'Was bedeutet dieses Verkehrszeichen?',
    image: 'assets/images/moped_verbot.png',
    answers: [
      { text: 'Dass man mit Fahrrädern nicht weiterfahren darf', correct: false },
      { text: 'Dass man mit Motorrädern nicht weiterfahren darf', correct: false },
      { text: 'Dass man mit Motorfahrrädern (Mopeds) nicht weiterfahren darf', correct: true },
      { text: 'Dass man mit allen einspurigen Kraftfahrzeugen nicht weiterfahren darf', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني لك هذه الإشارة المرورية؟',
      answers: [
        'لا يُسمح بمتابعة السير باستخدام الدراجات الهوائية',
        'لا يُسمح بمتابعة السير باستخدام الدراجات النارية',
        'لا يُسمح بمتابعة السير باستخدام الدراجات النارية الخفيفة (الموبيـد)',
        'لا يُسمح بمتابعة السير باستخدام جميع المركبات ذات العجلة الواحدة'
      ]
    }
  },

  {
    id: 856,
    text: 'Dürfen Sie in diese Straße mit einem Motorfahrrad (Moped) einfahren?',
    image: 'assets/images/moped_verbot.png',
    answers: [
      { text: 'Ja, wenn ich es ohne laufenden Motor schiebe. Es gilt dann als Fahrrad', correct: true },
      { text: 'Ja, wenn ich damit wie mit einem Fahrrad ohne laufenden Motor fahre. Es gilt dann als Fahrrad', correct: true },
      { text: 'Nein, nie', correct: false },
      { text: 'Ja, mit laufendem Motor', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'هل يُسمح لك بدخول هذا الشارع بدراجة نارية خفيفة (Moped)؟',
      answers: [
        'نعم، إذا كنت أدفعها بدون تشغيل المحرك. تُعتبر حينها دراجة هوائية',
        'نعم، إذا قدتُها كما لو أنها دراجة هوائية بدون تشغيل المحرك. تُعتبر حينها دراجة هوائية',
        'لا، أبداً',
        'نعم، مع تشغيل المحرك'
      ]
    }
  },

  {
    id: 861,
    text: 'Was bedeuten diese Verkehrszeichen für Sie?',
    image: 'assets/images/halteverbot_anfang.png',
    answers: [
      { text: 'Nach den Verkehrszeichen darf ich nicht halten oder parken', correct: false },
      { text: 'Vor den Verkehrszeichen darf ich nicht halten oder parken', correct: false },
      { text: 'Nach den Verkehrszeichen darf ich nicht parken. Halten ist erlaubt', correct: true },
      { text: 'Vor den Verkehrszeichen darf ich nicht parken. Halten ist erlaubt', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني لك هذه العلامة المرورية؟',
      answers: [
        'بعد الإشارة لا يُسمح لي لا بالتوقف ولا بالوقوف',
        'قبل الإشارة لا يُسمح لي لا بالتوقف ولا بالوقوف',
        'بعد الإشارة لا يُسمح لي بالوقوف (الباركن). التوقف مسموح',
        'قبل الإشارة لا يُسمح لي بالوقوف. التوقف مسموح'
      ]
    }
  },

  {
    id: 862,
    text: 'Sie wollen nach diesen Verkehrszeichen Ihr Fahrzeug abstellen, um eine Ladetätigkeit durchzuführen. Dürfen Sie das?',
    image: 'assets/images/halteverbot_anfang.png',
    answers: [
      { text: 'Ja, auch wenn ich die Ladetätigkeit zeitweise unterbreche', correct: false },
      { text: 'Ja, aber nur, wenn die Ladetätigkeit mit einem LKW erfolgt', correct: false },
      { text: 'Ja, solang ich die Ladetätigkeit nicht unterbreche', correct: true },
      { text: 'Nein', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'تريد إيقاف سيارتك بعد هذه الإشارة لتنفيذ عملية تحميل أو تفريغ. هل مسموح بذلك؟',
      answers: [
        'نعم، حتى لو أوقفت عملية التحميل مؤقتًا',
        'نعم، ولكن فقط إذا كانت عملية التحميل تتم بشاحنة',
        'نعم، طالما أنني لا أُوقف عملية التحميل',
        'لا'
      ]
    }
  },

  {
    id: 868,
    text: 'Was bedeutet dieses Verkehrszeichen?',
    image: 'assets/images/verbot_mehrspurige_kfz.png',
    answers: [
      { text: 'Dass man mit allen einspurigen Kraftfahrzeugen nicht weiterfahren darf', correct: false },
      { text: 'Dass man mit mehrspurigen Kraftfahrzeugen nicht weiterfahren darf', correct: true },
      { text: 'Dass man mit Fahrrädern nicht weiterfahren darf', correct: false },
      { text: 'Dass man mit Motorfahrrädern (Mopeds) nicht weiterfahren darf', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني هذه الإشارة المرورية؟',
      answers: [
        'أنه لا يُسمح بالاستمرار بالمركبات ذات العجلة الواحدة (مثل الدراجات النارية)',
        'أنه لا يُسمح بالاستمرار بالمركبات ذات العجلات المتعددة (مثل السيارات)',
        'أنه لا يُسمح بالدراجات الهوائية بالاستمرار',
        'أنه لا يُسمح بالدراجات النارية الخفيفة (Mopeds) بالاستمرار'
      ]
    }
  },

  {
    id: 869,
    text: 'Wie verhalten Sie sich, wenn Sie dieses Verkehrszeichen sehen?',
    image: 'assets/images/verbot_mehrspurige_kfz.png',
    answers: [
      { text: 'Mit einem Traktor darf ich weiterfahren', correct: false },
      { text: 'Mit einem Motorrad darf ich weiterfahren', correct: true },
      { text: 'Mit einem Motorfahrrad (Moped) darf ich weiterfahren', correct: true },
      { text: 'Mit einem PKW darf ich weiterfahren', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف تتصرف عندما ترى هذه الإشارة المرورية؟',
      answers: [
        'يُسمح لي بالاستمرار إذا كنت أقود جرارًا زراعيًا',
        'يُسمح لي بالاستمرار إذا كنت أقود دراجة نارية',
        'يُسمح لي بالاستمرار إذا كنت أقود دراجة نارية خفيفة (Moped)',
        'يُسمح لي بالاستمرار إذا كنت أقود سيارة (PKW)'
      ]
    }
  },

  {
    id: 876,
    text: 'Was bedeuten diese Verkehrszeichen für Sie?',
    image: 'assets/images/halteverbot_ende_7-19.png',
    answers: [
      { text: 'Vor dem Verkehrszeichen darf ich nicht parken. Halten ist erlaubt', correct: true },
      { text: 'Nach dem Verkehrszeichen darf ich nicht parken. Halten ist erlaubt', correct: false },
      { text: 'Nach dem Verkehrszeichen darf ich nicht halten oder parken', correct: false },
      { text: 'Vor dem Verkehrszeichen darf ich nicht halten oder parken', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني لك هذه العلامة المرورية؟',
      answers: [
        'قبل الإشارة لا يُسمح لي بالوقوف. التوقف مسموح',
        'بعد الإشارة لا يُسمح لي بالوقوف. التوقف مسموح',
        'بعد الإشارة لا يُسمح لي لا بالتوقف ولا بالوقوف',
        'قبل الإشارة لا يُسمح لي لا بالتوقف ولا بالوقوف'
      ]
    }
  },

  {
    id: 877,
    text: 'Was bedeutet die Zeitangabe auf der Zusatztafel?',
    image: 'assets/images/halteverbot_ende_7-19.png',
    answers: [
      { text: 'Dass ich das Verbot täglich in der Zeit von 19 bis 7 Uhr beachten muss', correct: false },
      { text: 'Dass ich das Verbot nur an Werktagen in der Zeit von 19 bis 7 Uhr beachten muss', correct: false },
      { text: 'Dass ich das Verbot nur an Werktagen in der Zeit von 7 bis 19 Uhr beachten muss', correct: false },
      { text: 'Dass ich das Verbot täglich in der Zeit von 7 bis 19 Uhr beachten muss', correct: true }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني المدة الزمنية الموجودة على اللوحة الإضافية؟',
      answers: [
        'يجب عليّ احترام المنع يوميًا من الساعة 19 حتى الساعة 7 صباحًا',
        'يجب عليّ احترام المنع فقط في أيام الأسبوع من الساعة 19 حتى الساعة 7 صباحًا',
        'يجب عليّ احترام المنع فقط في أيام الأسبوع من الساعة 7 حتى الساعة 19',
        'يجب عليّ احترام المنع يوميًا من الساعة 7 حتى الساعة 19'
      ]
    }
  },

  {
    id: 882,
    text: 'Was bedeutet dieses Verkehrszeichen?',
    image: 'assets/images/verbot_motorrad.png',
    answers: [
      { text: 'Dass man mit Motorrädern nicht weiterfahren darf', correct: true },
      { text: 'Dass man mit Fahrrädern nicht weiterfahren darf', correct: false },
      { text: 'Dass man mit Motorfahrrädern (Mopeds) nicht weiterfahren darf', correct: true },
      { text: 'Dass man mit PKW nicht weiterfahren darf', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني هذه العلامة المرورية؟',
      answers: [
        'لا يُسمح بمتابعة السير بالدراجات النارية',
        'لا يُسمح بمتابعة السير بالدراجات الهوائية',
        'لا يُسمح بمتابعة السير بالدراجات النارية الخفيفة (Moped)',
        'لا يُسمح بمتابعة السير بالسيارات (PKW)'
      ]
    }
  },

  {
    id: 883,
    text: 'Wie verhalten Sie sich, wenn Sie dieses Verkehrszeichen sehen?',
    image: 'assets/images/verbot_motorrad.png',
    answers: [
      { text: 'Mit einem Traktor darf ich weiterfahren', correct: true },
      { text: 'Mit einem LKW darf ich weiterfahren', correct: true },
      { text: 'Mit einem PKW darf ich weiterfahren', correct: true },
      { text: 'Mit einem Fahrrad darf ich weiterfahren', correct: true }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف تتصرف عند رؤية هذه الإشارة؟',
      answers: [
        'يُسمح لي بالاستمرار إذا كنت أقود جرارًا زراعيًا (Traktor)',
        'يُسمح لي بالاستمرار إذا كنت أقود شاحنة (LKW)',
        'يُسمح لي بالاستمرار إذا كنت أقود سيارة (PKW)',
        'يُسمح لي بالاستمرار إذا كنت أقود دراجة هوائية'
      ]
    }
  },

  {
    id: 892,
    text: 'Welches Verbot wird hier angezeigt?',
    image: 'assets/images/wechselparkverbot_ungerade.png',
    answers: [
      { text: 'Dass ich an Werktagen nicht parken darf', correct: false },
      { text: 'Dass ich an ungeraden Tagen nicht halten darf', correct: false },
      { text: 'Dass ich an ungeraden Tagen nicht parken darf', correct: true },
      { text: 'Dass ich an geraden Tagen nicht parken darf', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما هو المنع الذي تشير إليه هذه العلامة؟',
      answers: [
        'أنه لا يُسمح لي بالوقوف في أيام العمل (من الإثنين إلى الجمعة)',
        'أنه لا يُسمح لي بالتوقف في الأيام الفردية من الشهر',
        'أنه لا يُسمح لي بالوقوف في الأيام الفردية من الشهر',
        'أنه لا يُسمح لي بالوقوف في الأيام الزوجية من الشهر'
      ]
    }
  },

  {
    id: 893,
    text: 'Was bedeutet die Zeitangabe auf der Zusatztafel?',
    image: 'assets/images/wechselparkverbot_ungerade.png',
    answers: [
      { text: 'Dass ich das Verbot an allen ungeraden Tagen ab 0 Uhr bis 18 Uhr beachten muss', correct: false },
      { text: 'Dass ich das Verbot an geraden Tagen ab 18 Uhr bis 24 Uhr beachten muss', correct: false },
      { text: 'Dass ich das Verbot an ungeraden Tagen ab 18 Uhr die nächsten 24 Stunden lang beachten muss', correct: true },
      { text: 'Dass ich das Verbot an geraden Tagen ab 18 Uhr die nächsten 24 Stunden lang beachten muss', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني المدة الزمنية الموجودة على اللوحة الإضافية؟',
      answers: [
        'يجب علي احترام المنع في كل الأيام الفردية من الساعة 0 حتى 18',
        'يجب علي احترام المنع في الأيام الزوجية من الساعة 18 حتى منتصف الليل',
        'يجب علي احترام المنع في الأيام الفردية ابتداءً من الساعة 18 ولمدة 24 ساعة',
        'يجب علي احترام المنع في الأيام الزوجية ابتداءً من الساعة 18 ولمدة 24 ساعة'
      ]
    }
  },

  {
    id: 894,
    text: 'Was bedeutet dieses Verkehrszeichen?',
    image: 'assets/images/verbot_kfz_und_motorrad.png',
    answers: [
      { text: 'Dass man mit Motorfahrrädern (Mopeds) nicht weiterfahren darf', correct: true },
      { text: 'Dass man mit Motorrädern nicht weiterfahren darf', correct: true },
      { text: 'Dass man mit PKW nicht weiterfahren darf', correct: true },
      { text: 'Dass man mit Fahrrädern nicht weiterfahren darf', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني هذه الإشارة المرورية؟',
      answers: [
        'لا يُسمح بمتابعة السير بالدراجات النارية الخفيفة (Mopeds)',
        'لا يُسمح بمتابعة السير بالدراجات النارية',
        'لا يُسمح بمتابعة السير بالسيارات (PKW)',
        'لا يُسمح بمتابعة السير بالدراجات الهوائية'
      ]
    }
  },

  {
    id: 895,
    text: 'Wie verhalten Sie sich, wenn Sie dieses Verkehrszeichen sehen?',
    image: 'assets/images/verbot_kfz_und_motorrad.png',
    answers: [
      { text: 'Mit einem PKW darf ich weiterfahren', correct: false },
      { text: 'Mit einem Traktor darf ich weiterfahren', correct: false },
      { text: 'Mit einem Fahrrad darf ich weiterfahren', correct: true },
      { text: 'Mit einem Klein-LKW darf ich weiterfahren', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'كيف تتصرف عندما ترى هذه الإشارة؟',
      answers: [
        'يُسمح لي بالاستمرار إذا كنت أقود سيارة (PKW)',
        'يُسمح لي بالاستمرار إذا كنت أقود جرارًا زراعيًا (Traktor)',
        'يُسمح لي بالاستمرار إذا كنت أقود دراجة هوائية',
        'يُسمح لي بالاستمرار إذا كنت أقود شاحنة صغيرة (Klein-LKW)'
      ]
    }
  },

  {
    id: 900,
    text: 'Welches Verbot wird hier angezeigt?',
    image: 'assets/images/wechselparkverbot_gerade.png',
    answers: [
      { text: 'Dass ich an ungeraden Tagen nicht parken darf', correct: false },
      { text: 'Dass ich an geraden Tagen nicht parken darf', correct: true },
      { text: 'Dass ich an Werktagen nicht parken darf', correct: false },
      { text: 'Dass ich an geraden Tagen nicht halten darf', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما هو المنع الذي تشير إليه هذه العلامة؟',
      answers: [
        'أنه لا يُسمح لي بالوقوف في الأيام الفردية من الشهر',
        'أنه لا يُسمح لي بالوقوف في الأيام الزوجية من الشهر',
        'أنه لا يُسمح لي بالوقوف في أيام العمل فقط (من الإثنين إلى الجمعة)',
        'أنه لا يُسمح لي بالتوقف في الأيام الزوجية من الشهر'
      ]
    }
  },

  {
    id: 901,
    text: 'Was bedeutet die Zeitangabe auf der Zusatztafel?',
    image: 'assets/images/wechselparkverbot_gerade.png',
    answers: [
      { text: 'Dass ich das Verbot an ungeraden Tagen ab 7 Uhr die nächsten 24 Stunden lang beachten muss', correct: false },
      { text: 'Dass ich das Verbot an ungeraden Tagen ab 7 Uhr bis 24 Uhr beachten muss', correct: false },
      { text: 'Dass ich das Verbot an geraden Tagen ab 7 Uhr die nächsten 24 Stunden lang beachten muss', correct: true },
      { text: 'Dass ich das Verbot an ungeraden Tagen nur um 7 Uhr beachten muss', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني المدة الزمنية الموجودة على اللوحة الإضافية؟',
      answers: [
        'يجب عليّ احترام المنع في الأيام الفردية ابتداءً من الساعة 7 صباحًا ولمدة 24 ساعة',
        'يجب عليّ احترام المنع في الأيام الفردية من الساعة 7 حتى منتصف الليل فقط',
        'يجب عليّ احترام المنع في الأيام الزوجية ابتداءً من الساعة 7 صباحًا ولمدة 24 ساعة',
        'يجب عليّ احترام المنع في الأيام الفردية فقط عند الساعة 7 صباحًا'
      ]
    }
  },

  {
    id: 902,
    text: 'Dürfen Sie in eine Straße einfahren, wenn Sie dieses Verkehrszeichen sehen?',
    image: 'assets/images/einfahrt_verboten.png',
    answers: [
      { text: 'Ja, aber nur zum Zufahren', correct: false },
      { text: 'Nein', correct: true },
      { text: 'Nein, da in solchen Straßen jeglicher Fahrzeugverkehr verboten ist', correct: false },
      { text: 'Ja', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Schwer',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'هل يُسمح لك بالدخول إلى شارع عند رؤية هذه الإشارة؟',
      answers: [
        'نعم، لكن فقط للدخول إلى العقار',
        'لا',
        'لا، لأن كل أنواع المركبات ممنوعة في هذا الشارع',
        'نعم'
      ]
    }
  },

  {
    id: 903,
    text: 'Sie sehen dieses Verkehrszeichen vor sich. Müssen Sie damit rechnen, dass aus dieser Straße ein Fahrzeug kommt?',
    image: 'assets/images/einfahrt_verboten.png',
    answers: [
      { text: 'Nein', correct: false },
      { text: 'Ja, aber nur Radfahrer', correct: false },
      { text: 'Ja', correct: true },
      { text: 'Ja, aber nur eines, das einem Anrainer gehört', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ترى هذه الإشارة أمامك. هل يجب أن تتوقع خروج مركبة من هذا الشارع؟',
      answers: [
        'لا',
        'نعم، لكن فقط دراجات هوائية',
        'نعم',
        'نعم، لكن فقط إذا كانت سيارة تابعة لسكان الشارع'
      ]
    }
  },

  {
    id: 908,
    text: 'Was bedeuten diese Verkehrszeichen für Sie?',
    image: 'assets/images/halteverbot_total_ladetätigkeit_anfang.png',
    answers: [
      { text: 'Vor den Verkehrszeichen darf ich nicht parken. Halten ist erlaubt', correct: false },
      { text: 'Nach den Verkehrszeichen darf ich nicht halten oder parken', correct: true },
      { text: 'Nach den Verkehrszeichen darf ich nicht parken. Halten ist erlaubt', correct: false },
      { text: 'Vor den Verkehrszeichen darf ich nicht halten oder parken', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني هذه الإشارة المرورية بالنسبة لك؟',
      answers: [
        'قبل الإشارة لا يُسمح لي بالوقوف. التوقف مسموح',
        'بعد الإشارة لا يُسمح لي لا بالتوقف ولا بالوقوف',
        'بعد الإشارة لا يُسمح لي بالوقوف. التوقف مسموح',
        'قبل الإشارة لا يُسمح لي لا بالتوقف ولا بالوقوف'
      ]
    }
  },

  {
    id: 909,
    text: 'Für welche Tätigkeiten dürfen Sie nach diesen Verkehrszeichen Ihr Fahrzeug abstellen?',
    image: 'assets/images/halteverbot_total_ladetätigkeit_anfang.png',
    answers: [
      { text: 'Ich darf den Akku eines Elektrofahrzeuges an einer öffentlichen Ladestation aufladen', correct: false },
      { text: 'Ich darf halten, um mein Fahrzeug zu be- oder entladen', correct: true },
      { text: 'Ich darf halten, um einkaufen zu gehen', correct: false },
      { text: 'Ich darf kurz halten, um einen Beifahrer aussteigen zu lassen', correct: true }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'من أجل أي أنشطة يُسمح لك بإيقاف سيارتك بعد هذه الإشارة؟',
      answers: [
        'يسمح لي بشحن بطارية سيارة كهربائية في محطة شحن عامة',
        'يسمح لي بالتوقف من أجل تحميل أو تفريغ السيارة',
        'يسمح لي بالتوقف من أجل الذهاب للتسوق',
        'يسمح لي بالتوقف القصير لإنزال راكب'
      ]
    }
  },

  {
    id: 912,
    text: 'Dürfen Sie in diese Straße einfahren, um einen Anrainer zu besuchen?',
    image: 'assets/images/verbot_fahrzeuge_ausgenommen_anrainer.png',
    answers: [
      { text: 'Ja', correct: false },
      { text: 'Nein', correct: true },
      { text: 'Ja, wenn mir der Anrainer eine Berechtigungskarte ausgestellt hat', correct: false },
      { text: 'Ja, wenn der Anrainer dort einen eigenen Parkplatz hat', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'هل يُسمح لك بالدخول إلى هذا الشارع لزيارة أحد السكان؟',
      answers: [
        'نعم',
        'لا',
        'نعم، إذا أعطاني الساكن بطاقة تصريح',
        'نعم، إذا كان لدى الساكن موقف خاص هناك'
      ]
    }
  },

  {
    id: 913,
    text: 'Welche Personen dürfen in diese Straße einfahren?',
    image: 'assets/images/verbot_fahrzeuge_ausgenommen_anrainer.png',
    answers: [
      { text: 'Nur Wohnungsmieter und Handwerker', correct: false },
      { text: 'Anrainer', correct: true },
      { text: 'Alle Personen, die Anrainer besuchen wollen', correct: false },
      { text: 'Personen des Straßendienstes, der Müllabfuhr, der Kanalwartung usw.', correct: true }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'من هم الأشخاص المسموح لهم بالدخول إلى هذا الشارع؟',
      answers: [
        'فقط المستأجرون والعمال الحرفيون',
        'السكان (Anrainer)',
        'جميع الأشخاص الذين يريدون زيارة السكان',
        'أفراد خدمات البلدية، جمع النفايات، صيانة المجاري، إلخ'
      ]
    }
  },

  {
    id: 918,
    text: 'Was bedeuten diese Verkehrszeichen für Sie?',
    image: 'assets/images/halteverbot_ende_zustelldienste.png',
    answers: [
      { text: 'Vor den Verkehrszeichen darf ich nicht halten oder parken', correct: true },
      { text: 'Nach den Verkehrszeichen darf ich nicht halten oder parken', correct: false },
      { text: 'Vor den Verkehrszeichen darf ich nicht parken. Halten ist erlaubt', correct: false },
      { text: 'Nach den Verkehrszeichen darf ich nicht parken. Halten ist erlaubt', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني لك هذه الإشارة المرورية؟',
      answers: [
        'قبل الإشارة لا يُسمح لي لا بالتوقف ولا بالوقوف',
        'بعد الإشارة لا يُسمح لي لا بالتوقف ولا بالوقوف',
        'قبل الإشارة لا يُسمح لي بالوقوف، لكن التوقف مسموح',
        'بعد الإشارة لا يُسمح لي بالوقوف، لكن التوقف مسموح'
      ]
    }
  },

  {
    id: 919,
    text: 'Für welche Tätigkeiten dürfen Sie Ihr Fahrzeug vor diesen Verkehrszeichen abstellen?',
    image: 'assets/images/halteverbot_ende_zustelldienste.png',
    answers: [
      { text: 'Ich darf dort stehenbleiben, um auf eine Kundschaft zu warten', correct: false },
      { text: 'Ich darf kurz halten, um einen Beifahrer aussteigen zu lassen', correct: false },
      { text: 'Ich darf als Privatperson halten, um eine Zeitung zu holen', correct: false },
      { text: 'Ich darf halten, wenn ich z.B. für einen Botendienst arbeite und kleine Warenmengen liefere', correct: true }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'لأي أنشطة يُسمح لك بإيقاف سيارتك أمام هذه الإشارة؟',
      answers: [
        'يُسمح لي بالتوقف بانتظار زبون',
        'يُسمح لي بالتوقف مؤقتًا لإنزال راكب',
        'يُسمح لي كمواطن عادي أن أتوقف لأجل شراء جريدة',
        'يُسمح لي بالتوقف إذا كنت أعمل في خدمة توصيل وأسلم كميات صغيرة من البضائع'
      ]
    }
  },

  {
    id: 926,
    text: 'Was bedeutet dieses Verkehrszeichen mit der Zusatztafel für Sie?',
    image: 'assets/images/halteverbot_links_rechts.png',
    answers: [
      { text: 'Im Bereich links und rechts dieser Verkehrszeichen ist das Halten und Parken verboten', correct: true },
      { text: 'Nur vor den Verkehrszeichen ist das Halten verboten, das Parken erlaubt', correct: false },
      { text: 'Nur vor den Verkehrszeichen ist das Halten und Parken verboten', correct: false },
      { text: 'Im Bereich dieser Verkehrszeichen ist nur das Parken verboten', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني لك هذه العلامة المرورية مع اللوحة الإضافية؟',
      answers: [
        'في المنطقة يمين ويسار هذه العلامة، يُمنع التوقف والوقوف',
        'فقط أمام العلامة يُمنع التوقف، لكن الوقوف مسموح',
        'فقط أمام العلامة يُمنع التوقف والوقوف',
        'في نطاق هذه العلامة يُمنع فقط الوقوف'
      ]
    }
  },


  {
    id: 927,
    text: 'Wie weit erstreckt sich der Bereich dieses Halte- und Parkverbotes?',
    image: 'assets/images/halteverbot_links_rechts.png',
    answers: [
      { text: 'Bis zum nächsten Verkehrszeichen', correct: false },
      { text: 'So weit, bis Bodenmarkierungen am Fahrbahnrand zu sehen sind', correct: false },
      { text: 'Bis zur nächsten Kreuzung', correct: false },
      { text: 'Bis zu den Verkehrszeichen "Halten und Parken verboten - Ende"', correct: true }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما مدى امتداد منطقة حظر التوقف والوقوف هذه؟',
      answers: [
        'حتى العلامة المرورية التالية',
        'حتى تظهر علامات على جانب الطريق',
        'حتى التقاطع التالي',
        'حتى تظهر العلامة "نهاية حظر التوقف والوقوف"'
      ]
    }
  },

  {
    id: 934,
    text: 'Vor Ihnen fährt ein Traktor mit 50 km/h. Dürfen Sie diesen Traktor nach diesen beiden Verkehrszeichen überholen? Warum?',
    image: 'assets/images/ueberholverbot_in_80m.png',
    answers: [
      { text: 'Ja, aber nur, wenn der Traktor einen Anhänger zieht', correct: false },
      { text: 'Nein. Das Überholverbot gilt zwar erst in 80 m, ich kann aber den Überholvorgang nicht mehr vorher abschließen', correct: true },
      { text: 'Ja, weil ich nach diesen Verkehrszeichen Traktoren überholen darf', correct: false },
      { text: 'Nein, weil das Überholverbot ab hier 80 m lang gilt', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Schwer',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'أمامك جرار يسير بسرعة 50 كم/س. هل يُسمح لك بتجاوزه بعد هاتين العلامتين؟ ولماذا؟',
      answers: [
        'نعم، ولكن فقط إذا كان الجرار يجر مقطورة',
        'لا. صحيح أن حظر التجاوز يبدأ بعد 80 مترًا، لكن لا يمكنني إنهاء عملية التجاوز قبل ذلك',
        'نعم، لأنني بعد هذه العلامة مسموح لي بتجاوز الجرارات',
        'لا، لأن حظر التجاوز يبدأ من هنا ويستمر لمسافة 80 مترًا'
      ]
    }
  },

  {
    id: 935,
    text: 'Dürfen Sie nach diesen Verkehrszeichen ein Motorfahrrad (Moped) überholen?',
    image: 'assets/images/ueberholverbot_in_80m.png',
    answers: [
      { text: 'Ja', correct: true },
      { text: 'Ja, aber nur im Freiland', correct: false },
      { text: 'Ja, aber erst 80 m nach den Verkehrszeichen', correct: false },
      { text: 'Ja, aber nur auf der rechten Seite', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'هل يُسمح لك بعد هذه العلامة المرورية بتجاوز دراجة نارية صغيرة (موبيد)؟',
      answers: [
        'نعم',
        'نعم، ولكن فقط خارج المناطق السكنية',
        'نعم، ولكن بعد 80 مترًا من العلامة',
        'نعم، ولكن فقط من الجهة اليمنى'
      ]
    }
  },

  {
    id: 944,
    text: 'Dürfen Sie in diese Straße einfahren, um jemanden zu besuchen?',
    image: 'assets/images/zufahrt_gestattet.png',
    answers: [
      { text: 'Ja', correct: true },
      { text: 'Ja, aber nur, wenn der Anrainer dort einen eigenen Parkplatz hat', correct: false },
      { text: 'Nein', correct: false },
      { text: 'Ja, aber nur, wenn mir der Anrainer eine Berechtigungskarte ausgestellt hat', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'هل يُسمح لك بالدخول إلى هذا الشارع من أجل زيارة شخص ما؟',
      answers: [
        'نعم',
        'نعم، ولكن فقط إذا كان لدى الساكن موقف خاص هناك',
        'لا',
        'نعم، ولكن فقط إذا أعطاني الساكن بطاقة تصريح'
      ]
    }
  },

  {
    id: 945,
    text: 'Was sagt die Zusatztafel aus?',
    image: 'assets/images/zufahrt_gestattet.png',
    answers: [
      { text: 'Ich darf durch diese Straße in einem Zug durchfahren', correct: false },
      { text: 'Ich darf in dieser Straße nur zu- und abfahren', correct: true },
      { text: 'Ich darf in diese Straße nur hinein-, aber nicht hinausfahren', correct: false },
      { text: 'Ich darf nur mit einem LKW zum Zustellen von Waren einfahren', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني اللوحة الإضافية؟',
      answers: [
        'يُسمح لي بعبور هذا الشارع دفعة واحدة دون توقف',
        'يُسمح لي فقط بالدخول والخروج من هذا الشارع (وليس المرور العابر)',
        'يُسمح لي فقط بالدخول إلى هذا الشارع، لكن لا أستطيع الخروج منه',
        'يُسمح لي فقط بالدخول مع شاحنة لتوصيل البضائع'
      ]
    }
  },

  {
    id: 952,
    text: 'Was bedeutet dieses Verkehrszeichen?',
    image: 'assets/images/motorrad_verbot_22-6.png',
    answers: [
      { text: 'Dass man mit Motorrädern nicht weiterfahren darf', correct: true },
      { text: 'Dass man mit Fahrrädern nicht weiterfahren darf', correct: false },
      { text: 'Dass man mit PKW nicht weiterfahren darf', correct: false },
      { text: 'Dass man mit Motorfahrrädern (Mopeds) nicht weiterfahren darf', correct: true }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني هذه العلامة المرورية؟',
      answers: [
        'أنه لا يُسمح بمرور الدراجات النارية',
        'أنه لا يُسمح بمرور الدراجات الهوائية',
        'أنه لا يُسمح بمرور السيارات',
        'أنه لا يُسمح بمرور الدراجات النارية الصغيرة (موبيد)'
      ]
    }
  },

  {
    id: 953,
    text: 'Was bedeutet die Angabe "22–6 Uhr"?',
    image: 'assets/images/motorrad_verbot_22-6.png',
    answers: [
      { text: 'Das Fahrverbot gilt in der Zeit von 22–6 Uhr', correct: true },
      { text: 'Das Fahrverbot gilt nur an Sonn- und Feiertagen', correct: false },
      { text: 'Das Fahrverbot gilt in der Zeit von 6–22 Uhr', correct: false },
      { text: 'Das Fahrverbot gilt nur an Werktagen', correct: false }
    ],
    schwierigkeitsgrad: 'Leicht',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ماذا تعني العبارة "22–6 Uhr"؟',
      answers: [
        'يُطبق حظر القيادة في الفترة من الساعة 10 مساءً حتى 6 صباحًا',
        'يُطبق حظر القيادة فقط في أيام الأحد والعطل الرسمية',
        'يُطبق حظر القيادة من الساعة 6 صباحًا حتى 10 مساءً',
        'يُطبق حظر القيادة فقط في أيام الأسبوع'
      ]
    }
  },

  {
    id: 982,
    text: 'Was zeigt dieses Verkehrszeichen an?',
    image: 'assets/images/ende_ueberholverbot.png',
    answers: [
      { text: 'Den Beginn eines Überholverbotes', correct: false },
      { text: 'Das Ende von Überholverboten und Geschwindigkeitsbeschränkungen', correct: false },
      { text: 'Das Ende der freien Fahrstreifenwahl', correct: false },
      { text: 'Das Ende eines Überholverbotes', correct: true }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Schwer',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما الذي تشير إليه هذه العلامة المرورية؟',
      answers: [
        'بداية حظر التجاوز',
        'نهاية حظر التجاوز وتحديد السرعة',
        'نهاية حرية اختيار المسار',
        'نهاية حظر التجاوز'
      ]
    }
  },

  {
    id: 983,
    text: 'Dürfen Sie nach diesem Verkehrszeichen einen Traktor überholen?',
    image: 'assets/images/ende_ueberholverbot.png',
    answers: [
      { text: 'Ja, aber nur auf der rechten Seite', correct: false },
      { text: 'Ja', correct: true },
      { text: 'Ja, aber nur auf der linken Seite', correct: false },
      { text: 'Ja, aber erst 80 m nach den Verkehrszeichen', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'هل يُسمح لك بعد هذه العلامة المرورية بتجاوز جرار؟',
      answers: [
        'نعم، ولكن فقط من الجهة اليمنى',
        'نعم',
        'نعم، ولكن فقط من الجهة اليسرى',
        'نعم، ولكن بعد 80 مترًا من العلامة'
      ]
    }
  },

  {
    id: 1080,
    text: 'Welches Verbot endet hier?',
    image: 'assets/images/ende_30_zone.png',
    answers: [
      { text: 'Eine Überwachungszone', correct: false },
      { text: 'Eine Geschwindigkeitsbeschränkung auf 30 km/h in einer Zone', correct: true },
      { text: 'Eine vorgeschriebene Mindestgeschwindigkeit', correct: false },
      { text: 'Eine Geschwindigkeitsbeschränkung auf 30 km/h nur auf dieser Straße', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Schwer',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما هو الحظر الذي ينتهي هنا؟',
      answers: [
        'منطقة مراقبة',
        'الحد الأقصى للسرعة 30 كم/س في منطقة كاملة',
        'سرعة دنيا إلزامية',
        'الحد الأقصى للسرعة 30 كم/س فقط في هذا الشارع'
      ]
    }
  },

  {
    id: 1081,
    text: 'Dürfen Sie nach diesem Verkehrszeichen schneller als 30 km/h fahren?',
    image: 'assets/images/ende_30_zone.png',
    answers: [
      { text: 'Nein', correct: false },
      { text: 'Ja, aber nur, wenn ich in eine andere Straße einbiege', correct: false },
      { text: 'Ja, wenn es die Verhältnisse zulassen', correct: true },
      { text: 'Ja, aber nur im Ortsgebiet', correct: false }
    ],
    schwierigkeitsgrad: 'Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'هل يُسمح لك بعد هذه العلامة بقيادة أسرع من 30 كم/س؟',
      answers: [
        'لا',
        'نعم، ولكن فقط إذا انعطفت إلى شارع آخر',
        'نعم، إذا سمحت الظروف بذلك',
        'نعم، ولكن فقط ضمن المناطق السكنية'
      ]
    }
  },

  {
    id: 1088,
    text: 'Welches Gebot enthält dieses Verkehrszeichen?',
    image: 'assets/images/maut_peage.png',
    answers: [
      { text: 'Dass ich eine Mautgebühr entrichten muss', correct: true },
      { text: 'Dass ich einen Parkschein lösen muss', correct: false },
      { text: 'Dass ich nur mit einem Elektrofahrzeug weiterfahren darf', correct: false },
      { text: 'Dass ich eine Umweltplakette kleben muss', correct: false }
    ],
    schwierigkeitsgrad: 'Hauptfrage - Mittel',
    thema: 'Verkehrszeichen',
    ar: {
      text: 'ما هو الإلزام الذي تفرضه هذه العلامة المرورية؟',
      answers: [
        'أنه يجب علي دفع رسوم طريق (تعريفة المرور)',
        'أنه يجب علي الحصول على تذكرة موقف',
        'أنه يُسمح لي بالقيادة فقط بمركبة كهربائية',
        'أنه يجب علي لصق ملصق بيئي على السيارة'
      ]
    }
  },


  





  // يمكنك إضافة المزيد من الأسئلة هنا
];
