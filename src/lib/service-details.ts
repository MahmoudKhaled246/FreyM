import { localize, type Localized } from "@/lib/content";

type ServiceDetails = {
  title: Localized;
  description: Localized;
  overview: Localized;
  planning: Localized;
  projectSlugs: string[];
  faqs: { q: Localized; a: Localized }[];
};

export const serviceDetails: Partial<Record<string, ServiceDetails>> = {
  construction: {
    title: localize("المقاولات العامة وتشييد المباني في المنوفية", "General Contracting & Construction in Menoufia"),
    description: localize(
      "من مقرنا في بركة السبع بالمنوفية ننفذ أعمال البناء والطرق والبنية التحتية. أرسل الرسومات وجدول الكميات لطلب عرض سعر من فري إم.",
      "Request a construction quote from Frey-M in Berket El Sabaa, Menoufia, for residential buildings, commercial premises, roads or infrastructure in Egypt."
    ),
    overview: localize(
      "تنفذ مجموعة فري إم، ومقرها بركة السبع بمحافظة المنوفية، أعمال تشييد المباني السكنية والتجارية والمنشآت العامة ومشروعات البنية التحتية. نراجع الرسومات ومواصفات المشروع وظروف الموقع لتحديد نطاق الأعمال الإنشائية والمعمارية والتشطيبات وترتيب مراحل التنفيذ.",
      "Based in Berket El Sabaa, Menoufia, Frey-M builds homes, commercial buildings, public facilities and infrastructure. We review the drawings, site conditions and specifications to plan the sequence of structural work, architectural work and finishing."
    ),
    planning: localize(
      "لمناقشة المشروع، أرسل موقعه ونوع المنشأة والمساحة التقريبية والرسومات أو جدول الكميات المتاح، مع توضيح المرحلة الحالية والموعد المستهدف للتنفيذ. تساعد هذه البيانات على تحديد الأعمال المطلوبة وإعداد عرض يتناسب مع نطاق المشروع.",
      "To discuss a project, share the location, facility type, approximate area, available drawings or bill of quantities, current project stage and target delivery schedule. These details help define the required works and prepare a proposal suited to the scope."
    ),
    projectSlugs: ["operating-rooms"],
    faqs: [
      {
        q: localize("هل يمكن طلب عرض سعر لمبنى قيد الإنشاء؟", "Can I request a quote for a partially built property?"),
        a: localize("نعم، وضّح ما تم تنفيذه وأرفق صور الموقع والرسومات المتاحة. حدّد البنود المتبقية، مثل استكمال الهيكل الخرساني أو بدء التشطيبات.", "Yes. Share site photos and available drawings, describe completed work and list the remaining items, such as concrete work or interior finishes."),
      },
      {
        q: localize("ما أنواع المشروعات التي تنفذها فري إم للمقاولات؟", "What types of construction projects does Frey-M undertake?"),
        a: localize("تقدم فري إم خدمات تشييد المباني السكنية والتجارية والمنشآت العامة والخدمية وأعمال البنية التحتية والطرق في مصر.", "Frey-M provides construction services for residential, commercial, public and service buildings, as well as infrastructure and roads in Egypt."),
      },
      {
        q: localize("ما الذي يؤثر على تكلفة مشروع المقاولات؟", "What affects the cost of a construction project?"),
        a: localize("تختلف التكلفة حسب مساحة المشروع وموقعه وحالة الموقع والخامات والمواصفات ونطاق التنفيذ والجدول الزمني. يمكن طلب عرض سعر بعد مشاركة الرسومات أو جدول الكميات المتاح.", "Costs depend on the project size, location, site conditions, materials, specifications, scope and schedule. A quotation can be requested by sharing available drawings or a bill of quantities."),
      },
    ],
  },
  medical: {
    title: localize("تجهيز المستشفيات وغرف العمليات في مصر", "Hospital & Operating Room Fit-Outs in Egypt"),
    description: localize(
      "تجهز فري إم غرف العمليات ووحدات العناية المركزة في مصر. استعرض مشروعاتنا وتعرّف على أعمال الغازات الطبية والتجهيزات الكهروميكانيكية.",
      "Explore Frey-M hospital fit-outs in Egypt, from operating rooms and intensive care units to medical gas networks and electromechanical systems."
    ),
    overview: localize(
      "تجمع أعمال التجهيز الطبي بين متطلبات الفراغ المعماري والأنظمة الكهروميكانيكية واحتياجات التشغيل. تشمل خدمات فري إم تجهيز غرف العمليات المعقمة ووحدات العناية المركزة وشبكات الغازات الطبية، مع تنسيق الواجهات بين هذه الأنظمة والتجهيزات المطلوبة للمنشأة.",
      "Medical fit-outs bring together architectural requirements, electromechanical systems and clinical operational needs. Frey-M's services cover sterile operating rooms, intensive-care units and medical gas networks, including coordination between these systems and the equipment required by the facility."
    ),
    planning: localize(
      "حدد نوع القسم الطبي وعدد الغرف ومتطلبات التشغيل والتجهيزات الموجودة حاليًا، وأرفق المواصفات والرسومات المتاحة. تساعد مراجعة هذه المعلومات في تحديد نطاق التأهيل أو التجهيز الجديد والتنسيق مع إدارة المنشأة قبل بدء العمل.",
      "Identify the clinical department, number of rooms, operational requirements and existing installations, and provide any available technical specifications and drawings. Reviewing this information helps define refurbishment or new fit-out requirements in coordination with the facility."
    ),
    projectSlugs: ["operating-rooms", "icu", "autoclave", "blood-bank"],
    faqs: [
      {
        q: localize("ما البيانات المطلوبة لتجديد غرفة عمليات قائمة؟", "What information helps you assess an operating room renovation?"),
        a: localize("أرسل مخطط الغرفة وقائمة التجهيزات التي ستبقى في الخدمة، وحدّد الأنظمة المطلوب تحديثها والفترات المتاحة للعمل داخل المستشفى.", "Share the room layout, equipment to retain, systems to upgrade and the hours available for work inside the hospital."),
      },
      {
        q: localize("هل تقدم فري إم خدمات تجهيز غرف العمليات والمستشفيات؟", "Does Frey-M provide operating room and hospital fit-outs?"),
        a: localize("نعم، تشمل خدمات فري إم تجهيز غرف العمليات ووحدات العناية المركزة وشبكات الغازات الطبية والأنظمة الكهروميكانيكية للمنشآت الطبية.", "Yes. Frey-M provides operating room and intensive-care unit fit-outs, medical gas networks and electromechanical systems for medical facilities."),
      },
      {
        q: localize("ما البيانات اللازمة لطلب عرض تجهيز قسم طبي؟", "What information is needed for a medical fit-out quotation?"),
        a: localize("حدد نوع القسم وعدد الغرف والتجهيزات القائمة ومتطلبات التشغيل، وأرفق الرسومات والمواصفات الفنية المتاحة لتحديد نطاق الأعمال.", "Identify the department, room count, existing equipment and operational requirements, and share available drawings and technical specifications to establish the scope."),
      },
    ],
  },
  supplies: {
    title: localize("التوريدات العمومية والهندسية والطبية في مصر", "General, Engineering & Medical Supplies in Egypt"),
    description: localize(
      "اطلب عرض توريد من فري إم للمعدات الهندسية والطبية ومعدات الطاقة في مصر. حدّد المواصفات والكميات وموقع التسليم واحتياجات التركيب.",
      "Request a quote for engineering, medical or power equipment in Egypt. Share specifications, quantities, delivery location and installation needs with Frey-M."
    ),
    overview: localize(
      "تشمل التوريدات العمومية لدى فري إم احتياجات المؤسسات والقطاعات الخدمية من المعدات الهندسية والصناعية والتجهيزات الطبية وأنظمة الطاقة. ويتوقف اختيار المعدات على المواصفات المعتمدة والسعة المطلوبة وظروف التشغيل والتوافق مع التجهيزات الموجودة في موقع الاستخدام.",
      "Frey-M's general supplies cover the engineering, industrial, medical equipment and power-system requirements of institutional and service-sector clients. Equipment selection depends on approved specifications, required capacity, operating conditions and compatibility with existing installations."
    ),
    planning: localize(
      "أرسل قائمة الأصناف والكميات والمواصفات الفنية وموقع التوريد والموعد المطلوب. ووضح ما إذا كان نطاق العمل يشمل التركيب أو التشغيل، حتى يمكن تحديد متطلبات العرض والتسليم لكل بند.",
      "Share the item list, quantities, technical specifications, delivery location and required date. Specify whether the scope includes installation or commissioning so the proposal and delivery requirements can be defined for each item."
    ),
    projectSlugs: ["blood-bank", "generator"],
    faqs: [
      {
        q: localize("كيف أوضح الفرق بين التوريد فقط والتوريد مع التركيب؟", "How do I specify supply only or supply and installation?"),
        a: localize("أمام كل بند في جدول الكميات، اذكر إن كان المطلوب التسليم فقط أم التركيب والتشغيل أيضًا. أضف موقع التسليم وأي قيود على دخول المعدات.", "Mark each item for delivery only or for installation and commissioning as well. Include delivery addresses and any site access restrictions."),
      },
      {
        q: localize("ما أنواع التوريدات التي توفرها فري إم؟", "What types of supplies does Frey-M provide?"),
        a: localize("تشمل التوريدات المعدات الهندسية والصناعية والتجهيزات والمستلزمات الطبية وأنظمة الطاقة والمولدات وفق مواصفات المشروع.", "Supplies include engineering and industrial equipment, medical equipment and supplies, power systems and generators according to project specifications."),
      },
      {
        q: localize("كيف أطلب عرض سعر لتوريدات مؤسسة أو منشأة؟", "How do I request a quotation for institutional supplies?"),
        a: localize("شارك قائمة الأصناف والكميات والمواصفات الفنية وموقع التسليم والموعد المطلوب، وحدد ما إذا كان الطلب يشمل التركيب أو التشغيل.", "Provide an item list, quantities, technical specifications, delivery location and required date, and specify whether installation or commissioning is included."),
      },
    ],
  },
  maintenance: {
    title: localize("صيانة وتشغيل المنشآت وأنظمة المستشفيات في مصر", "Facility & Hospital Systems Maintenance in Egypt"),
    description: localize(
      "تقدم فري إم خدمات الصيانة الوقائية والعلاجية للأجهزة الطبية والأنظمة الكهروميكانيكية والمصاعد والتكييف في مصر. ناقش عقد صيانة لمنشأتك.",
      "Explore facility management services in Egypt for hospital equipment, HVAC, elevators and electromechanical systems. Discuss a maintenance contract with Frey-M."
    ),
    overview: localize(
      "تغطي خدمات الصيانة والتشغيل أعمال المنشآت العامة والتجارية والسكنية، بما فيها الأنظمة الكهروميكانيكية والتجهيزات الطبية والمصاعد والتكييف. يساعد الفحص الفني وتحديد الحالة على اختيار أعمال الصيانة الوقائية أو التصحيحية بما يتناسب مع طبيعة الاستخدام واستمرارية التشغيل.",
      "Maintenance and operations services cover public, commercial and residential facilities, including electromechanical systems, medical equipment, elevators and HVAC. Technical inspection and condition assessment help establish preventive or corrective maintenance requirements according to usage and operational continuity."
    ),
    planning: localize(
      "حدد الأجهزة أو الأنظمة المطلوب صيانتها وطبيعة الأعطال وسجل الصيانة المتاح، واذكر ساعات تشغيل المنشأة وما إذا كنت تحتاج إلى تدخل محدد أو عقد صيانة دوري. يمكن بهذه المعلومات تحديد أولويات العمل ونطاق الخدمة.",
      "Identify the equipment or systems requiring maintenance, known faults and available maintenance records. Include operating hours and whether the request is for a specific intervention or a recurring maintenance contract."
    ),
    projectSlugs: ["autoclave", "icu", "elevators", "generator"],
    faqs: [
      {
        q: localize("متى أحتاج إلى عقد صيانة دورية بدلًا من طلب إصلاح واحد؟", "When should I consider a maintenance contract instead of a single repair?"),
        a: localize("لو تكررت الأعطال أو كان توقف الجهاز يعطّل العمل، يفيد جمع سجل الأعطال ومواعيد الفحص في خطة دورية. أما العطل المحدد فيمكن طلب معاينته بشكل مستقل.", "Recurring faults or costly downtime can justify scheduled inspections based on equipment history. For an isolated fault, request a separate assessment."),
      },
      {
        q: localize("ما الفرق بين الصيانة الوقائية والصيانة التصحيحية؟", "What's the difference between preventive and corrective maintenance?"),
        a: localize("الصيانة الوقائية هي أعمال دورية لتقليل احتمال الأعطال، بينما تتم الصيانة التصحيحية لمعالجة عطل أو خلل قائم. تقدم فري إم كلا النوعين وفق حالة الأنظمة ومتطلبات التشغيل.", "Preventive maintenance is scheduled work to reduce the likelihood of failures, while corrective maintenance addresses an existing fault. Frey-M provides both according to system condition and operational requirements."),
      },
      {
        q: localize("ما الأنظمة والمعدات التي تشملها خدمات الصيانة؟", "Which systems and equipment are covered by maintenance services?"),
        a: localize("تشمل الخدمات الأنظمة الكهروميكانيكية والأجهزة الطبية والمصاعد وأنظمة التكييف، بالإضافة إلى صيانة وتشغيل المنشآت.", "Services cover electromechanical systems, medical equipment, elevators and HVAC, alongside facility maintenance and operations."),
      },
    ],
  },
  interiors: {
    title: localize("التشطيبات والتصميم الداخلي في المنوفية", "Interior Finishing & Design in Menoufia"),
    description: localize(
      "ناقش تشطيب شقتك أو مقر شركتك في المنوفية مع فري إم. حدّد المساحة وحالة الموقع والخامات المفضلة للحصول على عرض يناسب الأعمال المطلوبة.",
      "Plan an apartment or office fit-out in Menoufia with Frey-M. Share the floor area, existing finishes and preferred materials to request a quote."
    ),
    overview: localize(
      "تراعي أعمال التصميم الداخلي والتشطيبات لدى فري إم الوظائف المطلوبة لكل مساحة، سواء كانت وحدة سكنية أو منشأة خدمية أو مبنى حكوميًا. وتشمل دراسة متطلبات الاستخدام واختيار الخامات والتشطيبات والتنسيق بين التصميم الداخلي والواجهات الخارجية بما يناسب المشروع.",
      "Frey-M's interior and finishing services take account of the intended function of residential units, service facilities and public buildings. The scope covers reviewing how spaces will be used, selecting materials and finishes, and coordinating interiors with exterior façades where relevant."
    ),
    planning: localize(
      "جهز أبعاد المساحات والصور الحالية والمخططات المتاحة وفكرة عن الخامات أو التصميم المفضل، ووضح حالة المبنى الحالية والأعمال المطلوب تنفيذها. يساعد ذلك على تحديد نطاق التصميم والتشطيبات المناسب.",
      "Prepare room dimensions, photographs of the current spaces, available plans and any preferences for materials or design. Describe the building's current condition and required works to help establish an appropriate design and finishing scope."
    ),
    projectSlugs: [],
    faqs: [
      {
        q: localize("هل تكفي المساحة لتقدير تكلفة التشطيب؟", "Is floor area enough to estimate finishing costs?"),
        a: localize("تختلف تكلفة مساحتين متساويتين حسب حالة الأسطح والخامات وأعمال الكهرباء والسباكة المطلوبة. أرفق صورًا حديثة وحدّد ما تريد الاحتفاظ به.", "Two spaces of equal size can need different surface preparation, materials, plumbing and electrical work. Include recent photos and specify what should stay."),
      },
      {
        q: localize("هل تشمل خدمات فري إم التصميم والتشطيبات والواجهات؟", "Do Frey-M services cover design, finishing and façades?"),
        a: localize("نعم، تشمل خدمات التصميم الداخلي والديكور لدى فري إم تشطيبات الوحدات السكنية، وتصميم المنشآت العامة، والتصميم الخارجي والواجهات.", "Yes. Frey-M's interior design and décor services cover residential finishing, public-space design, exteriors and façades."),
      },
      {
        q: localize("ما المعلومات المطلوبة قبل طلب عرض سعر للتشطيبات؟", "What information is needed before requesting a finishing quotation?"),
        a: localize("جهز مساحة الموقع والمخططات والصور الحالية وحالة المبنى، وحدد الأعمال والخامات المطلوبة إن كانت معروفة.", "Prepare site measurements, plans, current photographs and building condition, and specify required work and preferred materials if known."),
      },
    ],
  },
  landscape: {
    title: localize("تنسيق الحدائق وشبكات الري في مصر", "Landscaping & Irrigation Systems in Egypt"),
    description: localize(
      "خطط لتنسيق حديقة أو مساحة مفتوحة في مصر مع فري إم. تشمل الأعمال توزيع المساحات الخضراء والممرات وتخطيط الري وفق ظروف الموقع.",
      "Plan a garden or public outdoor space in Egypt with Frey-M. Explore planting layouts, walkways and irrigation options suited to your site."
    ),
    overview: localize(
      "تهدف أعمال اللاندسكيب إلى تطوير مساحات خارجية تتناسب مع المباني المحيطة وطريقة استخدام الموقع. وتشمل خدمات فري إم تخطيط الحدائق العامة وتنسيق المساحات الخضراء وأعمال الري، مع مراعاة توزيع المسارات والمناطق المزروعة والخدمات اللازمة للمساحة المفتوحة.",
      "Landscape development aims to create outdoor spaces suited to their surrounding buildings and intended use. Frey-M offers public garden planning, green-space development and irrigation works, considering the distribution of paths, planted areas and supporting services."
    ),
    planning: localize(
      "شارك مساحة الموقع ومخططه وطبيعة الاستخدام ومصدر المياه المتاح، مع أي متطلبات محددة للمسارات أو التشجير أو الري. تساعد دراسة هذه البيانات على تحديد عناصر المشروع وأعمال التطوير المطلوبة.",
      "Share the site area and layout, intended use and available water source, together with any requirements for paths, planting or irrigation. Reviewing these details helps determine the required landscape elements and development works."
    ),
    projectSlugs: [],
    faqs: [
      {
        q: localize("ما الذي يؤثر في توزيع المساحات المزروعة والممرات؟", "What determines the layout of planting areas and paths?"),
        a: localize("نبدأ بمداخل الموقع ومسارات الحركة ومناطق الشمس والظل. ويساعد تحديد مصدر المياه وموقعه على تنسيق شبكة الري مع أحواض الزراعة.", "Entrances, pedestrian routes and shade guide the layout. Knowing where water is available helps coordinate irrigation with planting beds."),
      },
      {
        q: localize("ما الذي تتضمنه أعمال اللاندسكيب لدى فري إم؟", "What does landscaping by Frey-M include?"),
        a: localize("تشمل أعمال اللاندسكيب تخطيط الحدائق العامة وتنسيق المساحات الخضراء وأعمال الري وتطوير المساحات المفتوحة.", "Landscaping includes public garden planning, green-space development, irrigation and the improvement of open spaces."),
      },
      {
        q: localize("كيف يتم تحديد نطاق مشروع تنسيق الحدائق؟", "How is the scope of a landscaping project determined?"),
        a: localize("يعتمد نطاق المشروع على مساحة الموقع وطبيعة استخدامه ومصدر المياه ومتطلبات المسارات والتشجير والري. أرسل مخطط الموقع لتحديد الأعمال المطلوبة.", "The scope depends on the site area, intended use, water source and pathway, planting and irrigation requirements. Share the site plan to establish the work needed."),
      },
    ],
  },
};
