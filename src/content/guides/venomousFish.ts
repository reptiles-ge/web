import type { AppLocale } from "@/i18n/routing";

import {
  defineGuideArticle,
  type GuideArticleCopy,
  type GuideArticleSource,
} from "@/data/guideArticleTypes";

type ImageKey = "handling" | "hot-water";

const COPY: Record<AppLocale, GuideArticleCopy<ImageKey>> = {
  en: {
    description:
      "Weever, scorpionfish, stingray: which Black Sea fish sting, how to handle a catch safely, hot-water first aid, and when to call 112 in Georgia.",
    faq: [
      {
        answer:
          "Yes. The toxin in the spines still works after the fish has died, so gutting or cleaning a venomous fish can also cause a sting. Use gloves and tools.",
        question: "Is a dead weever or scorpionfish still dangerous?",
      },
      {
        answer:
          "With hot-water treatment the pain often eases within 30–45 minutes. If severe pain persists after the soak, see a doctor.",
        question: "How long does the pain last?",
      },
      {
        answer:
          "No. The NHS advises against ice or cold packs on a sea creature sting. Heat, not cold, is the first-aid step for a weever sting.",
        question: "Can I put ice on the sting?",
      },
      {
        answer:
          "Rinse with seawater, not fresh water. Then soak the area in water as hot as can be tolerated without scalding.",
        question: "Should I rinse the wound with tap water?",
      },
      {
        answer:
          "FishBase lists the Atlantic stargazer as venomous: its shoulder spines can inflict painful stings. It lies buried in sand or mud with only its eyes showing.",
        question: "Is the stargazer venomous?",
      },
    ],
    intro:
      "Several Black Sea fish carry venomous spines: the weever buries itself in shallow sand, the scorpionfish hides among rocks, and the stingray has a spine on its tail. Most stings happen to swimmers who step on a fish and to anglers who take one off a hook or out of a net.",
    metaTitle: "Venomous Black Sea fish: what to do if stung",
    sections: [
      {
        heading: "What should you do right after a sting?",
        image: "hot-water",
        list: {
          items: [
            "Get out of the water and sit down.",
            "Rinse the area with seawater, not fresh water.",
            "Remove any spines you can see with tweezers or the edge of a bank card, without touching them with bare fingers.",
            "Soak the area in water as hot as can be tolerated, about 40–45 °C. Test it first with an unaffected hand so you do not scald yourself.",
            "Keep soaking for at least 30 minutes, until the pain eases, or for up to 90 minutes. If you cannot soak it, use hot flannels or towels.",
          ],
          ordered: true,
        },
        paragraphs: [
          "Fish venom breaks down with heat, which is why hot water eases the pain. It works best when started within about 4 hours of the sting.",
        ],
      },
      {
        heading: "What should you avoid?",
        paragraphs: [
          "Do not put ice or a cold pack on the sting, and do not touch spines with bare hands. Do not drive yourself to hospital: ask someone to take you or call 112.",
          "Hot water is for weever, scorpionfish and similar spine stings. A stingray wound is handled differently, as described below.",
        ],
      },
      {
        heading: "When should you call 112?",
        paragraphs: [
          "Call 112 in Georgia if the person has difficulty breathing, chest pain, a seizure, severe swelling around the sting, severe bleeding, vomiting, light-headedness or loss of consciousness.",
          "Swelling from a scorpionfish sting can spread to the whole arm or leg within minutes. Seek medical help without waiting if it spreads quickly.",
        ],
      },
      {
        heading: "How is a stingray wound different?",
        paragraphs: [
          "The stingray's venom sits in a barbed spine on its tail. The wound is usually jagged and bleeds freely, and pieces of the spine can stay inside.",
          "Stop heavy bleeding with firm pressure and rinse the wound with seawater. Do not pull out a deeply embedded spine; that is done in hospital. Always see a doctor after a stingray wound. MSD notes that warm water has not been shown to work as early treatment for stingray injuries.",
        ],
      },
      {
        heading: "When should you see a doctor later?",
        paragraphs: [
          "See a doctor if severe pain continues after the hot-water soak, if swelling is significant, if you feel generally unwell, if symptoms come back, or if the wound shows signs of infection or a piece of spine is still inside.",
          "Sea wounds can become infected with marine bacteria. A tetanus vaccination should be considered after a puncture wound from a spine.",
        ],
      },
      {
        heading: "Which Black Sea fish can sting?",
        paragraphs: [
          "The [greater weever](trachinus-draco), [black scorpionfish](scorpaena-porcus) and [Atlantic stargazer](uranoscopus-scaber) live in the Black Sea, as do the common stingray and the spiny dogfish. Their spines, not their bite, cause the injury.",
        ],
        table: {
          headers: ["Fish", "Where it lives", "What is dangerous"],
          rows: [
            [
              "Greater weever",
              "Sandy, muddy or gravelly bottom, often buried in shallow water",
              "Black first dorsal fin and gill-cover spines",
            ],
            [
              "Black scorpionfish",
              "Rocky bottom and seaweed near the shore",
              "Fin spines",
            ],
            ["Atlantic stargazer", "Buried in sand or mud", "Shoulder spines"],
            [
              "Common stingray",
              "Sandy bottom, buried in sand",
              "Barbed spine on the tail",
            ],
            [
              "Spiny dogfish",
              "Open sea, caught by anglers and in nets",
              "Two dorsal fin spines",
            ],
          ],
        },
      },
      {
        heading: "How do stings usually happen?",
        paragraphs: [
          "The weever rests on the bottom, often buried with only its eyes and the tip of its black first dorsal fin exposed. A swimmer who steps on it in shallow water is stung in the foot.",
          "Anglers are stung when they grab a fish to unhook it, take it out of a net or gut it. The stingray injures people who step on it while it is buried in sand.",
        ],
      },
      {
        heading: "How can you avoid a sting at the beach?",
        list: {
          items: [
            "Wear water shoes or sandals when walking in shallow water and on rocky ground.",
            "Shuffle or stamp your feet in shallow water so that fish on the bottom notice you and swim off.",
            "Do not touch or pick up fish you see on the bottom.",
          ],
        },
        paragraphs: [
          "The weever lives on sandy, muddy or gravelly bottoms from a few metres deep, so it can be met close to the shore.",
        ],
      },
      {
        heading: "How should anglers handle a catch?",
        image: "handling",
        list: {
          items: [
            "Do not grab a weever, scorpionfish or stingray by hand.",
            "Hold the fish with a fish gripper and remove the hook with long-nose pliers.",
            "Wear thick gloves when you take fish out of a net.",
            "Take the same care when gutting: the spines stay venomous after the fish dies.",
          ],
        },
        paragraphs: [
          "Weevers, scorpionfish and stargazers live on the bottom, so check every fish from a bottom rig or a net before you touch it.",
        ],
      },
      {
        heading: "Is a bluefish bite dangerous?",
        paragraphs: [
          "The [bluefish](pomatomus-saltatrix) is not venomous, but it has prominent, sharp teeth and is reported to bite when handled. Hold it behind the head with a gripper and keep your fingers away from its mouth.",
        ],
      },
    ],
    summary:
      "If a fish spine stings you, get out of the water, rinse with seawater and remove visible spines with tweezers. Soak the area in water as hot as can be tolerated without scalding for at least 30 minutes; do not use ice. For a stingray wound, stop the bleeding with pressure and see a doctor. In Georgia, call 112 for difficulty breathing, chest pain, fainting or severe swelling.",
    title:
      "Venomous fish in the Black Sea: how to avoid a sting and what to do",
  },
  ka: {
    description:
      "ზღვის დრაკონი, ზღვის ჩიქვი, ზღვის კატა: რომელი თევზი ჩხვლეტს შავ ზღვაში, როგორ ავიღოთ დაჭერილი თევზი, ცხელი წყლით დახმარება და როდის დავრეკოთ 112-ზე.",
    faq: [
      {
        answer:
          "კი. ეკლებში შხამი თევზის სიკვდილის შემდეგაც მოქმედებს. თევზის გაფხეკისა და გასუფთავების დროსაც გამოიყენეთ ხელთათმანები და ხელსაწყოები.",
        question: "მკვდარი ზღვის დრაკონი ან ზღვის ჩიქვი საშიშია?",
      },
      {
        answer:
          "ცხელი წყლით ტკივილი ხშირად 30–45 წუთში იკლებს. თუ ძლიერი ტკივილი ცხელი წყლის შემდეგაც არ გადის, მიმართეთ ექიმს.",
        question: "რამდენ ხანს გრძელდება ტკივილი?",
      },
      {
        answer:
          "არა. NHS ზღვის ცხოველის ჩხვლეტისას ყინულისა და ცივი საფენის გამოყენებას არ გირჩევთ. ზღვის დრაკონის ჩხვლეტისას ტკივილს ცხელი წყალი ამცირებს.",
        question: "შეიძლება ჩხვლეტილ ადგილზე ყინულის დადება?",
      },
      {
        answer:
          "ჩხვლეტის ადგილი ზღვის წყლით ჩამოიბანეთ. მტკნარ წყალს ნუ გამოიყენებთ.",
        question: "ჭრილობა ონკანის წყლით უნდა ჩამოვიბანო?",
      },
      {
        answer:
          "თევზების სამეცნიერო მონაცემთა ბაზა FishBase ზღვის ძროხას შხამიან თევზად მიიჩნევს. მისი მხრის ეკლებით ჩხვლეტა მტკივნეულია. ქვიშაში ან ლამში ჩაფლულ ზღვის ძროხას მხოლოდ თვალები უჩანს.",
        question: "ზღვის ძროხა შხამიანია?",
      },
    ],
    intro:
      "თუ თევზის ეკალმა დაგჩხვლიტათ, გამოდით წყლიდან და დაჯექით. ზღვის დრაკონისა და ზღვის ჩიქვის ჩხვლეტისას ტკივილს ცხელი წყალი ამცირებს. თუ ზღვის კატამ დაგჭრათ და ჭრილობიდან სისხლი ძლიერად მოგდით, პირველ რიგში სისხლდენა შეაჩერეთ და აუცილებლად მიმართეთ ექიმს.",
    metaTitle: "შხამიანი თევზები შავ ზღვაში: რა ვქნათ ჩხვლეტისას?",
    sections: [
      {
        heading: "რა ვქნათ ჩხვლეტისთანავე?",
        image: "hot-water",
        list: {
          items: [
            "გამოდით წყლიდან და დაჯექით.",
            "ჩხვლეტის ადგილი ზღვის წყლით ჩამოიბანეთ. მტკნარ წყალს ნუ გამოიყენებთ.",
            "ეკლები, რომლებსაც ხედავთ, პინცეტით ან საბანკო ბარათის კიდით ამოიღეთ. შიშველი თითებით ნუ შეეხებით.",
            "ჩხვლეტის ადგილი იმდენად ცხელ წყალში ჩაყავით, რამდენსაც დაუწვავად გაუძლებთ. წყლის ტემპერატურა დაახლოებით 40–45 °C უნდა იყოს. დამწვრობა რომ აიცილოთ თავიდან, წყალი ჯერ დაუზიანებელი ხელით მოსინჯეთ.",
            "ჩხვლეტის ადგილი წყალში მინიმუმ 30 წუთი გააჩერეთ. თუ ტკივილი არ იკლებს, შეგიძლიათ 90 წუთამდე გააჩეროთ. თუ წყალში ჩაყოფა ვერ ხერხდება, ცხელი ქსოვილი ან პირსახოცი დაიდეთ.",
          ],
          ordered: true,
        },
        paragraphs: [
          "ეს მითითებები ზღვის დრაკონის, ზღვის ჩიქვისა და მსგავსი შხამიანი ეკლების მქონე თევზების ჩხვლეტისას გამოგადგებათ. ზღვის კატის ჭრილობას სხვაგვარი დახმარება სჭირდება.",
          "თევზების შხამის უმეტესობა სიცხისგან იშლება. ამიტომაც ამცირებს ცხელი წყალი ტკივილს. ყველაზე უკეთ მაშინ მოქმედებს, თუ ჩხვლეტიდან პირველი 4 საათის განმავლობაში დაიწყებთ მის გამოყენებას.",
        ],
      },
      {
        heading: "რა არ უნდა გავაკეთოთ?",
        list: {
          items: [
            "ეკლებს შიშველი ხელით ნუ შეეხებით.",
            "თუ საავადმყოფოში მიდიხართ, საჭესთან თავად ნუ დაჯდებით. სთხოვეთ ვინმეს, წაგიყვანოთ, ან დარეკეთ 112-ზე.",
          ],
        },
        paragraphs: ["ჩხვლეტის ადგილზე ნუ დაიდებთ ყინულს ან ცივ საფენს."],
      },
      {
        heading: "როდის დავრეკოთ 112-ზე?",
        list: {
          items: [
            "უჭირს სუნთქვა.",
            "გულმკერდი სტკივა.",
            "კრუნჩხვა აქვს.",
            "ჩხვლეტის ადგილი ძლიერ შეუსივდა.",
            "ძლიერი სისხლდენა აქვს.",
            "აღებინებს.",
            "თავბრუ ეხვევა.",
            "გონებას კარგავს.",
          ],
        },
        paragraphs: [
          "ზღვის ჩიქვის ჩხვლეტის შემდეგ შეშუპებამ შეიძლება სულ რამდენიმე წუთში მთელი ხელი ან ფეხი მოიცვას. თუ შეშუპება სწრაფად ვრცელდება, სამედიცინო დახმარებას ნუ დააყოვნებთ.",
          "საქართველოში დარეკეთ 112-ზე, თუ დაზარალებულს ქვემოთ ჩამოთვლილი ნიშნებიდან რომელიმე აქვს.",
        ],
      },
      {
        heading: "რით განსხვავდება ზღვის კატის ჭრილობა?",
        list: {
          items: [
            "თუ სისხლდენა ძლიერია, მის შესაჩერებლად ჭრილობას მჭიდროდ დააწექით.",
            "ჭრილობა ზღვის წყლით ჩამოიბანეთ.",
            "ღრმად შესულ ეკალს ნუ ამოაძრობთ. მას საავადმყოფოში ამოიღებენ.",
            "ზღვის კატის ჭრილობის შემდეგ ყოველთვის მიმართეთ ექიმს.",
          ],
          ordered: true,
        },
        paragraphs: [
          "ზღვის კატას (Dasyatis pastinaca) კუდზე ხერხივით დაკბილული ეკალი აქვს, რომელშიც შხამია. ამ ეკლით მიყენებულ ჭრილობას, როგორც წესი, დაკბილული კიდეები აქვს და სისხლიც უხვად სდის. ჭრილობაში შეიძლება ეკლის ნატეხები დარჩეს.",
          "MSD-ის სამედიცინო სახელმძღვანელოს მიხედვით, ზღვის კატის ჩხვლეტისას პირველადი დახმარების ეტაპზე ჭრილობის თბილ წყალში ჩაყოფის ეფექტიანობა დადასტურებული არ არის.",
        ],
      },
      {
        heading: "როდის მივმართოთ ექიმს მოგვიანებით?",
        list: {
          items: [
            "ცხელი წყლის შემდეგაც ძლიერი ტკივილი გაქვთ.",
            "ჩხვლეტის ადგილი საგრძნობლად შეგისივდათ.",
            "თავს ცუდად გრძნობთ.",
            "ჩივილებმა გაგიარათ, მაგრამ ისევ დაგეწყოთ.",
            "ჭრილობას ინფექციის ნიშნები აქვს.",
            "ჭრილობაში ეკლის ნატეხი დარჩა.",
          ],
        },
        paragraphs: [
          "ზღვაში მიღებული ჭრილობა შეიძლება ზღვის წყალში მცხოვრებმა ბაქტერიებმა დააინფიციროს. თუ თევზის ეკალმა დაგჩხვლიტათ, ტეტანუსის საწინააღმდეგო აცრაზეც ღირს დაფიქრება.",
          "ექიმს მიმართეთ, თუ ქვემოთ ჩამოთვლილთაგან რომელიმე ნიშანი გაქვთ.",
        ],
      },
      {
        heading: "რომელ თევზებს აქვთ შხამიანი ეკლები შავ ზღვაში?",
        paragraphs: [
          "ნაპირთან, არაღრმა წყალში, ზღვის დრაკონს შეიძლება ისე დაადგათ ფეხი, რომ ვერც შეამჩნიოთ. ის ხშირად ქვიშაში ისე იფლობა, რომ ზედაპირზე მხოლოდ თვალები და ზურგის შავი ფარფლის წვერი უჩანს.",
          "ქვიშაში ზღვის კატაც იმალება, ზღვის ჩიქვს კი ნაპირთან, ქვებსა და წყალმცენარეებს შორის შეიძლება წააწყდეთ.",
        ],
        table: {
          headers: ["თევზი", "სად შეიძლება შეგხვდეთ", "რომელი ეკლებია საშიში"],
          rows: [
            [
              "[ზღვის დრაკონი](trachinus-draco) (Trachinus draco)",
              "ქვიშიან, ლამიან და ხრეშიან ფსკერზე. ხშირად არაღრმა წყალში, ქვიშაში ჩაფლული წევს",
              "ზურგის პირველი, შავი ფარფლისა და ლაყუჩის ხუფის ეკლები",
            ],
            [
              "[ზღვის ჩიქვი](scorpaena-porcus)",
              "ნაპირთან, ქვიან ფსკერზე, წყალმცენარეებს შორის",
              "ფარფლების ეკლები",
            ],
            [
              "[ზღვის ძროხა](uranoscopus-scaber) (Uranoscopus scaber)",
              "ქვიშაში ან ლამში ჩაფლული",
              "მხრის ეკლები",
            ],
            [
              "ზღვის კატა",
              "ქვიშიან ფსკერზე, ქვიშაში ჩაფლული",
              "კუდის ხერხივით დაკბილული ეკალი",
            ],
            [
              "კატრანი (Squalus acanthias)",
              "ღია ზღვაში. ანკესზე ეგება ან ბადეში ხვდება",
              "ზურგის ფარფლების ორი ეკალი",
            ],
          ],
        },
      },
      {
        heading: "როგორ ხდება ჩხვლეტა ყველაზე ხშირად?",
        paragraphs: [
          "მოცურავეებს ეკალი ყველაზე ხშირად ფეხში ერჭობათ, როცა არაღრმა წყალში ფსკერზე მწოლ ზღვის დრაკონს ფეხს ადგამენ. ასე შეიძლება ზღვის კატამაც დაგჭრათ.",
          "მეთევზეებს ეკალი ხშირად მაშინ ერჭობათ, როცა თევზს ხელით იჭერენ ნემსკავის ამოსაღებად, ბადიდან ხსნიან ან ასუფთავებენ.",
        ],
      },
      {
        heading: "როგორ ავიცილოთ ჩხვლეტა პლაჟზე?",
        list: {
          items: [
            "არაღრმა წყალსა და ქვიან ადგილებში წყლის ფეხსაცმლით ან სანდლებით იარეთ.",
            "არაღრმა წყალში სიარულისას ფეხი ფსკერზე გაასრიალეთ ან დააბაკუნეთ, რომ თევზმა თქვენი მოახლოება იგრძნოს და გაცუროს.",
            "თუ ფსკერზე თევზი დაინახეთ, ნუ შეეხებით და ხელში ნუ აიყვანთ.",
          ],
        },
        paragraphs: [
          "ზღვის დრაკონი ქვიშიან, ლამიან და ხრეშიან ფსკერზე რამდენიმე მეტრის სიღრმიდან გვხვდება, ამიტომ მას ნაპირთანაც შეიძლება შეხვდეთ.",
        ],
      },
      {
        heading: "როგორ მოვექცეთ დაჭერილ თევზს?",
        image: "handling",
        list: {
          items: [
            "ზღვის დრაკონს, ზღვის ჩიქვსა და ზღვის კატას ხელით ნუ დაიჭერთ.",
            "თევზი სპეციალური მაშით (გრიპით) დაიჭირეთ, ნემსკავი კი გრძელცხვირა ბრტყელტუჩათი ამოიღეთ.",
            "ბადიდან თევზის ამოღებისას სქელი ხელთათმანები გეკეთოთ.",
            "თევზის გაფხეკისა და გასუფთავების დროსაც გამოიყენეთ ხელთათმანები და ხელსაწყოები. ეკლებში შხამი თევზის სიკვდილის შემდეგაც მოქმედებს.",
          ],
        },
        paragraphs: [
          "ზღვის დრაკონი, ზღვის ჩიქვი და ზღვის ძროხა ფსკერზე ცხოვრობენ. ამიტომ ფსკერული ანკესით ან ბადით დაჭერილ თევზს შეხებამდე კარგად დააკვირდით.",
        ],
      },
      {
        heading: "საშიშია ლუფარის ნაკბენი?",
        paragraphs: [
          "[ლუფარი](pomatomus-saltatrix) (Pomatomus saltatrix) შხამიანი არ არის, მაგრამ დიდი, ბასრი კბილები აქვს და ხელში აყვანისას იკბინება.",
          "ლუფარს მაშით თავის უკან ჩაავლეთ და თითები პირისგან მოშორებით გეჭიროთ.",
        ],
      },
    ],

    summary:
      "თუ თევზის ეკალმა დაგჩხვლიტათ, გამოდით წყლიდან და დაჯექით. ზღვის დრაკონისა და ზღვის ჩიქვის ჩხვლეტისას ადგილი ზღვის წყლით ჩამოიბანეთ, ხილული ეკლები პინცეტით ამოიღეთ და ჩხვლეტის ადგილი მინიმუმ 30 წუთით ჩაყავით იმდენად ცხელ წყალში, რამდენსაც დაუწვავად გაუძლებთ. ზღვის კატის ჭრილობისას ძლიერი სისხლდენა ზეწოლით შეაჩერეთ, ღრმად შესულ ეკალს ნუ ამოაძრობთ და ყოველთვის მიმართეთ ექიმს. თუ სუნთქვა გიჭირთ, გულმკერდი გტკივათ, გონებას კარგავთ ან ძლიერი შეშუპება გაქვთ, საქართველოში დარეკეთ 112-ზე.",
    title:
      "შხამიანი თევზები შავ ზღვაში: როგორ ავიცილოთ ჩხვლეტა და რა ვქნათ, თუ ეკალი შეგვერჭო?",
  },
  ru: {
    description:
      "Морской дракон, морской ёрш, морской кот: какие рыбы Чёрного моря колются, как брать улов, помощь горячей водой и когда звонить 112 в Грузии.",
    faq: [
      {
        answer:
          "Да. Яд в шипах действует и после гибели рыбы, поэтому потрошение и чистка ядовитой рыбы тоже могут закончиться уколом. Используйте перчатки и инструменты.",
        question: "Опасен ли мёртвый морской дракон или морской ёрш?",
      },
      {
        answer:
          "При горячей воде боль часто стихает за 30–45 минут. Если сильная боль не проходит и после горячей воды, обратитесь к врачу.",
        question: "Сколько длится боль?",
      },
      {
        answer:
          "Нет. NHS не советует прикладывать лёд или холодный компресс при уколе морского животного. При уколе морского дракона первая помощь — тепло, а не холод.",
        question: "Можно ли приложить лёд к месту укола?",
      },
      {
        answer:
          "Промойте морской водой, а не пресной. Затем опустите место укола в воду настолько горячую, насколько можно терпеть без ожога.",
        question: "Нужно ли промыть рану водой из-под крана?",
      },
      {
        answer:
          "FishBase относит звездочёта к ядовитым рыбам: плечевыми шипами он может болезненно уколоть. Он лежит зарывшись в песок или ил, наружу видны только глаза.",
        question: "Ядовит ли звездочёт?",
      },
    ],
    intro:
      "У нескольких рыб Чёрного моря есть ядовитые шипы: морской дракон зарывается в песок у берега, морской ёрш прячется среди камней, а у морского кота шип на хвосте. Чаще всего страдают купальщики, наступившие на рыбу, и рыбаки, снимающие её с крючка или из сети.",
    metaTitle: "Ядовитые рыбы Чёрного моря: что делать при уколе",
    sections: [
      {
        heading: "Что делать сразу после укола?",
        image: "hot-water",
        list: {
          items: [
            "Выйдите из воды и сядьте.",
            "Промойте место укола морской водой, а не пресной.",
            "Удалите видимые шипы пинцетом или краем банковской карты, не касаясь их голыми пальцами.",
            "Опустите место укола в воду настолько горячую, насколько можно терпеть, около 40–45 °C. Сначала проверьте воду здоровой рукой, чтобы не обжечься.",
            "Держите не меньше 30 минут, пока боль не стихнет, или до 90 минут. Если опустить в воду нельзя, приложите горячую ткань или полотенце.",
          ],
          ordered: true,
        },
        paragraphs: [
          "Яд рыб разрушается от тепла, поэтому горячая вода уменьшает боль. Лучше всего она действует, если начать примерно в течение 4 часов после укола.",
        ],
      },
      {
        heading: "Чего делать нельзя?",
        paragraphs: [
          "Не прикладывайте лёд или холодный компресс и не трогайте шипы голыми руками. Не садитесь сами за руль, чтобы ехать в больницу: попросите кого-нибудь отвезти вас или позвоните 112.",
          "Горячая вода — для уколов морского дракона, морского ерша и похожих шипов. С раной от морского кота поступают иначе, как описано ниже.",
        ],
      },
      {
        heading: "Когда звонить 112?",
        paragraphs: [
          "В Грузии звоните 112, если пострадавшему трудно дышать, у него боль в груди, судороги, сильный отёк вокруг укола, сильное кровотечение, рвота, головокружение или потеря сознания.",
          "Отёк после укола морского ерша может за минуты распространиться на всю руку или ногу. Если он быстро распространяется, не откладывайте медицинскую помощь.",
        ],
      },
      {
        heading: "Чем отличается рана от морского кота?",
        paragraphs: [
          "Яд морского кота находится в зазубренном шипе на хвосте. Рана обычно рваная и сильно кровоточит, а внутри могут остаться обломки шипа.",
          "Остановите сильное кровотечение плотным давлением и промойте рану морской водой. Глубоко вошедший шип не вытаскивайте: это делают в больнице. После раны от морского кота всегда обращайтесь к врачу. По данным MSD, эффективность тёплой воды в раннем лечении таких ран не подтверждена.",
        ],
      },
      {
        heading: "Когда обратиться к врачу позже?",
        paragraphs: [
          "Обратитесь к врачу, если сильная боль не проходит после горячей воды, отёк большой, вы чувствуете общее недомогание, симптомы возвращаются, у раны есть признаки инфекции или внутри остался обломок шипа.",
          "Рана, полученная в море, может инфицироваться морскими бактериями. После колотой раны от шипа стоит подумать о прививке от столбняка.",
        ],
      },
      {
        heading: "Какие рыбы Чёрного моря колются?",
        paragraphs: [
          "В Чёрном море живут [морской дракон](trachinus-draco), [морской ёрш](scorpaena-porcus), [звездочёт](uranoscopus-scaber), морской кот и катран. Травму наносят их шипы, а не зубы.",
        ],
        table: {
          headers: ["Рыба", "Где живёт", "Что опасно"],
          rows: [
            [
              "Морской дракон",
              "Песчаное, илистое и гравийное дно, часто зарывшись на мелководье",
              "Шипы чёрного первого спинного плавника и жаберной крышки",
            ],
            [
              "Морской ёрш",
              "Каменистое дно и водоросли у берега",
              "Шипы плавников",
            ],
            ["Звездочёт", "Зарывшись в песок или ил", "Плечевые шипы"],
            [
              "Морской кот",
              "Песчаное дно, зарывшись в песок",
              "Зазубренный шип на хвосте",
            ],
            [
              "Катран",
              "Открытое море, попадается на удочку и в сети",
              "Два шипа спинных плавников",
            ],
          ],
        },
      },
      {
        heading: "Как обычно происходит укол?",
        paragraphs: [
          "Морской дракон лежит на дне, часто зарывшись, наружу видны только глаза и кончик чёрного спинного плавника. Купальщик, наступивший на него на мелководье, получает укол в стопу.",
          "Рыбаки получают укол, когда хватают рыбу рукой, чтобы снять с крючка, достают её из сети или потрошат. Морской кот ранит тех, кто наступает на него, пока он зарыт в песок.",
        ],
      },
      {
        heading: "Как избежать укола на пляже?",
        list: {
          items: [
            "На мелководье и на камнях ходите в аквашузах или сандалиях.",
            "На мелководье шаркайте или притопывайте ногами, чтобы рыба на дне заметила вас и уплыла.",
            "Не трогайте и не берите в руки рыбу, которую видите на дне.",
          ],
        },
        paragraphs: [
          "Морской дракон живёт на песчаном, илистом и гравийном дне начиная с глубины в несколько метров, поэтому встретить его можно и у берега.",
        ],
      },
      {
        heading: "Как обращаться с уловом?",
        image: "handling",
        list: {
          items: [
            "Не берите морского дракона, морского ерша и морского кота руками.",
            "Держите рыбу липгрипом, а крючок вынимайте длинногубцами.",
            "Доставая рыбу из сети, надевайте толстые перчатки.",
            "Так же осторожно потрошите рыбу: шипы сохраняют яд и после её гибели.",
          ],
        },
        paragraphs: [
          "Морской дракон, морской ёрш и звездочёт живут на дне, поэтому осматривайте каждую рыбу с донной снасти или из сети, прежде чем к ней прикоснуться.",
        ],
      },
      {
        heading: "Опасен ли укус луфаря?",
        paragraphs: [
          "[Луфарь](pomatomus-saltatrix) не ядовит, но у него крупные острые зубы, и он кусается, когда его берут в руки. Держите его за головой липгрипом, а пальцы — подальше от пасти.",
        ],
      },
    ],
    summary:
      "Если вас уколол шип рыбы, выйдите из воды, промойте место морской водой и удалите видимые шипы пинцетом. Держите место укола не меньше 30 минут в воде настолько горячей, насколько можно терпеть без ожога; лёд не прикладывайте. При ране от морского кота остановите кровотечение давлением и обратитесь к врачу. В Грузии звоните 112 при затруднённом дыхании, боли в груди, обмороке или сильном отёке.",
    title: "Ядовитые рыбы Чёрного моря: как избежать укола и что делать",
  },
  tr: {
    description:
      "Trakonya, iskorpit, iğneli vatoz: Karadeniz'de hangi balıklar batar, av nasıl güvenle tutulur, sıcak su ile ilk yardım ve Gürcistan'da 112 ne zaman aranır.",
    faq: [
      {
        answer:
          "Evet. Dikenlerdeki zehir balık öldükten sonra da etkisini sürdürür; bu yüzden zehirli bir balığı temizlemek de batmaya yol açabilir. Eldiven ve alet kullanın.",
        question: "Ölü trakonya veya iskorpit de tehlikeli midir?",
      },
      {
        answer:
          "Sıcak suyla ağrı çoğu zaman 30–45 dakikada azalır. Şiddetli ağrı sıcak sudan sonra da geçmezse bir doktora başvurun.",
        question: "Ağrı ne kadar sürer?",
      },
      {
        answer:
          "Hayır. NHS deniz canlısı batmalarında buz veya soğuk kompres önermez. Trakonya batmasında ilk yardım soğuk değil sıcaktır.",
        question: "Batan yere buz konabilir mi?",
      },
      {
        answer:
          "Tatlı suyla değil, deniz suyuyla durulayın. Ardından bölgeyi yanmadan dayanabileceğiniz kadar sıcak suya sokun.",
        question: "Yarayı musluk suyuyla yıkamalı mıyım?",
      },
      {
        answer:
          "FishBase tiryaki balığını zehirli kabul eder: omuz dikenleriyle acı veren batmalara yol açabilir. Kuma veya çamura gömülü yatar, yalnızca gözleri görünür.",
        question: "Tiryaki balığı zehirli midir?",
      },
    ],
    intro:
      "Karadeniz'deki birkaç balığın zehirli dikenleri vardır: trakonya kıyıda kuma gömülür, iskorpit taşlar arasında saklanır, iğneli vatozun kuyruğunda bir diken bulunur. Batmalar en çok balığa basan yüzücülerin ve balığı iğneden ya da ağdan çıkaran balıkçıların başına gelir.",
    metaTitle: "Karadeniz'in zehirli balıkları: batarsa ne yapmalı?",
    sections: [
      {
        heading: "Batmadan hemen sonra ne yapmalı?",
        image: "hot-water",
        list: {
          items: [
            "Sudan çıkın ve oturun.",
            "Batan yeri tatlı suyla değil, deniz suyuyla durulayın.",
            "Görünen dikenleri çıplak parmakla dokunmadan cımbızla veya bir banka kartının kenarıyla çıkarın.",
            "Bölgeyi dayanabileceğiniz kadar sıcak suya, yaklaşık 40–45 °C, sokun. Yanmamak için suyu önce yaralanmamış elinizle deneyin.",
            "En az 30 dakika, ağrı azalana kadar veya 90 dakikaya kadar suda tutun. Suya sokamıyorsanız sıcak bez veya havlu koyun.",
          ],
          ordered: true,
        },
        paragraphs: [
          "Balık zehiri ısıyla bozulur, bu yüzden sıcak su ağrıyı azaltır. Batmadan sonraki yaklaşık 4 saat içinde başlanırsa en iyi sonucu verir.",
        ],
      },
      {
        heading: "Neler yapılmamalı?",
        paragraphs: [
          "Batan yere buz veya soğuk kompres koymayın, dikenlere çıplak elle dokunmayın. Hastaneye kendiniz araba kullanarak gitmeyin: birinden sizi götürmesini isteyin veya 112'yi arayın.",
          "Sıcak su; trakonya, iskorpit ve benzeri diken batmaları içindir. İğneli vatoz yarasına aşağıda anlatıldığı gibi farklı davranılır.",
        ],
      },
      {
        heading: "112 ne zaman aranmalı?",
        paragraphs: [
          "Gürcistan'da kişide nefes darlığı, göğüs ağrısı, nöbet, batan yerin çevresinde şiddetli şişlik, şiddetli kanama, kusma, baş dönmesi veya bilinç kaybı varsa 112'yi arayın.",
          "İskorpit batmasından sonraki şişlik dakikalar içinde tüm kola veya bacağa yayılabilir. Hızla yayılıyorsa tıbbi yardımı geciktirmeyin.",
        ],
      },
      {
        heading: "İğneli vatoz yarası neden farklıdır?",
        paragraphs: [
          "İğneli vatozun zehri kuyruğundaki tırtıklı dikendedir. Yara genellikle düzensizdir ve bol kanar; içinde diken parçaları kalabilir.",
          "Şiddetli kanamayı sıkı basınçla durdurun ve yarayı deniz suyuyla durulayın. Derine giren dikeni çekip çıkarmayın: bu hastanede yapılır. İğneli vatoz yarasından sonra her zaman doktora başvurun. MSD'ye göre ılık suyun bu yaraların erken tedavisinde etkili olduğu doğrulanmamıştır.",
        ],
      },
      {
        heading: "Daha sonra ne zaman doktora gidilmeli?",
        paragraphs: [
          "Şiddetli ağrı sıcak sudan sonra da sürüyorsa, şişlik büyükse, genel olarak kendinizi kötü hissediyorsanız, belirtiler geri geliyorsa, yarada enfeksiyon belirtileri varsa veya içinde diken parçası kaldıysa doktora başvurun.",
          "Denizde açılan yaralar deniz bakterileriyle enfekte olabilir. Diken batmasından sonra tetanoz aşısı düşünülmelidir.",
        ],
      },
      {
        heading: "Karadeniz'de hangi balıklar batar?",
        paragraphs: [
          "Karadeniz'de [trakonya](trachinus-draco), [iskorpit](scorpaena-porcus), [tiryaki balığı](uranoscopus-scaber), iğneli vatoz ve mahmuzlu camgöz yaşar. Yarayı dişleri değil dikenleri açar.",
        ],
        table: {
          headers: ["Balık", "Nerede yaşar", "Tehlikeli olan"],
          rows: [
            [
              "Trakonya",
              "Kumlu, çamurlu ve çakıllı dip, sık sık sığ suda kuma gömülü",
              "Siyah birinci sırt yüzgeci ve solungaç kapağı dikenleri",
            ],
            [
              "İskorpit",
              "Kıyıya yakın kayalık dip ve deniz yosunları",
              "Yüzgeç dikenleri",
            ],
            ["Tiryaki balığı", "Kuma veya çamura gömülü", "Omuz dikenleri"],
            [
              "İğneli vatoz",
              "Kumlu dip, kuma gömülü",
              "Kuyruktaki tırtıklı diken",
            ],
            [
              "Mahmuzlu camgöz",
              "Açık deniz, oltaya ve ağa takılır",
              "İki sırt yüzgeci dikeni",
            ],
          ],
        },
      },
      {
        heading: "Batmalar genellikle nasıl olur?",
        paragraphs: [
          "Trakonya dipte yatar, çoğu zaman kuma gömülüdür; yalnızca gözleri ve siyah sırt yüzgecinin ucu görünür. Sığ suda ona basan yüzücü ayağından batma alır.",
          "Balıkçılar balığı iğneden çıkarmak için elle tuttuklarında, ağdan aldıklarında veya temizlediklerinde batma alır. İğneli vatoz, kuma gömülüyken üzerine basanları yaralar.",
        ],
      },
      {
        heading: "Plajda batmadan nasıl korunulur?",
        list: {
          items: [
            "Sığ suda ve kayalık yerlerde deniz ayakkabısı veya sandalet giyin.",
            "Sığ suda ayaklarınızı dipte sürüyün veya yere vurun; dipteki balık sizi fark edip uzaklaşsın.",
            "Dipte gördüğünüz balıklara dokunmayın, elinize almayın.",
          ],
        },
        paragraphs: [
          "Trakonya birkaç metre derinlikten başlayarak kumlu, çamurlu ve çakıllı diplerde yaşar; bu yüzden kıyıya yakın yerlerde de karşılaşılabilir.",
        ],
      },
      {
        heading: "Av nasıl tutulmalı?",
        image: "handling",
        list: {
          items: [
            "Trakonya, iskorpit ve iğneli vatozu elle tutmayın.",
            "Balığı balık tutucu (grip) ile tutun, iğneyi uzun burunlu pense ile çıkarın.",
            "Balığı ağdan çıkarırken kalın eldiven giyin.",
            "Temizlerken de aynı dikkati gösterin: dikenler balık öldükten sonra da zehrini korur.",
          ],
        },
        paragraphs: [
          "Trakonya, iskorpit ve tiryaki balığı dipte yaşar; bu yüzden dip takımından veya ağdan çıkan her balığı dokunmadan önce inceleyin.",
        ],
      },
      {
        heading: "Lüfer ısırığı tehlikeli midir?",
        paragraphs: [
          "[Lüfer](pomatomus-saltatrix) zehirli değildir, ancak belirgin ve keskin dişleri vardır ve elle tutulduğunda ısırdığı bildirilir. Onu başının arkasından balık tutucuyla tutun, parmaklarınızı ağzından uzak tutun.",
        ],
      },
    ],
    summary:
      "Bir balık dikeni battıysa sudan çıkın, bölgeyi deniz suyuyla durulayın ve görünen dikenleri cımbızla çıkarın. Bölgeyi en az 30 dakika boyunca yanmadan dayanabileceğiniz kadar sıcak suda tutun; buz koymayın. İğneli vatoz yarasında kanamayı basınçla durdurun ve doktora gidin. Gürcistan'da nefes darlığı, göğüs ağrısı, bayılma veya şiddetli şişlikte 112'yi arayın.",
    title:
      "Karadeniz'in zehirli balıkları: batmadan nasıl korunulur, ne yapılır",
  },
};

const SOURCES: readonly GuideArticleSource[] = [
  {
    name: "NHS — Jellyfish and other sea creature stings",
    supports: {
      en: "Sea creature sting first aid (seawater rinse, removing spines, very warm water for at least 30 minutes, no ice), 999/emergency signs, not driving yourself, and prevention (water shoes, shuffling feet, not touching sea creatures).",
      ka: "ზღვის ცხოველის ჩხვლეტისას პირველადი დახმარება, ზღვის წყლით ჩამობანა, ეკლების ამოღება, ცხელი წყლის გამოყენება მინიმუმ 30 წუთით და ყინულის აკრძალვა. გადაუდებელი დახმარების გამოძახების პირობები, მანქანის თავად მართვისგან თავის შეკავება და ჩხვლეტის თავიდან აცილების გზები.",
      ru: "Первая помощь при уколах морских животных (промывание морской водой, удаление шипов, горячая вода не менее 30 минут, без льда), признаки неотложного состояния, запрет садиться за руль и профилактика (аквашузы, шарканье ногами, не трогать морских животных).",
      tr: "Deniz canlısı batmalarında ilk yardım (deniz suyuyla durulama, dikenleri çıkarma, en az 30 dakika sıcak su, buz yok), acil durum belirtileri, kendiniz araç kullanmama ve korunma (deniz ayakkabısı, ayakları sürüme, deniz canlılarına dokunmama).",
    },
    url: "https://www.nhs.uk/conditions/jellyfish-and-other-sea-creature-stings/",
  },
  {
    name: "Helsenorge (Norwegian Poisons Information Centre) — Weever fish and other fish with venomous spines",
    supports: {
      en: "Hot water at about 40–45 °C tested with an unaffected hand, 30–45 minutes up to 90 minutes, best within 4 hours; toxin active after the fish dies; spiny dogfish venomous spines; when to see a doctor; tetanus.",
      ka: "წყლის ტემპერატურა (დაახლოებით 40–45 °C), დაუზიანებელი ხელით შემოწმება და ცხელი წყლის გამოყენების ხანგრძლივობა (ხშირად 30–45 წუთი, მაქსიმუმ 90 წუთი). პირველი 4 საათის მნიშვნელობა, შხამის მოქმედება თევზის სიკვდილის შემდეგ, კატრანის შხამიანი ეკლები, ექიმთან მიმართვის პირობები და ტეტანუსის საწინააღმდეგო აცრა.",
      ru: "Горячая вода около 40–45 °C с проверкой здоровой рукой, 30–45 минут и до 90 минут, лучше в первые 4 часа; яд действует после гибели рыбы; ядовитые шипы катрана; когда к врачу; столбняк.",
      tr: "Yaralanmamış elle denenen yaklaşık 40–45 °C sıcak su, 30–45 dakikadan 90 dakikaya kadar, en iyisi ilk 4 saatte; balık öldükten sonra da etkili zehir; mahmuzlu camgözün zehirli dikenleri; ne zaman doktora gidilmeli; tetanoz.",
    },
    url: "https://www.helsenorge.no/en/poison-information/giftige-bitt-og-stikk/the-greater-weever-fish-has-poisonous-spines/",
  },
  {
    name: "MedlinePlus (U.S. National Library of Medicine) — Scorpion fish sting",
    supports: {
      en: "Scorpionfish stings cause intense pain and swelling that can spread to a whole limb within minutes; serious symptoms; seawater rinse and hot-water soak for 30–90 minutes; seek medical help.",
      ka: "ზღვის ჩიქვის ოჯახის თევზების ჩხვლეტით გამოწვეული ძლიერი ტკივილი და შეშუპება, რომელიც შეიძლება წუთებში მთელ კიდურზე გავრცელდეს. მძიმე მდგომარეობის ნიშნები, ზღვის წყლით ჩამობანა, ცხელი წყლის გამოყენება 30–90 წუთით და სამედიცინო დახმარება.",
      ru: "Уколы скорпеновых вызывают сильную боль и отёк, который за минуты распространяется на всю конечность; тяжёлые симптомы; промывание морской водой и горячая вода 30–90 минут; медицинская помощь.",
      tr: "İskorpitgillerin batması şiddetli ağrı ve dakikalar içinde tüm uzva yayılabilen şişlik yapar; ağır belirtiler; deniz suyuyla durulama ve 30–90 dakika sıcak su; tıbbi yardım.",
    },
    url: "https://medlineplus.gov/ency/article/002849.htm",
  },
  {
    name: "MSD Manual Professional — Stingray Stings",
    supports: {
      en: "Venom in the tail spine, jagged bleeding wounds with spine fragments, pressure for bleeding, seawater irrigation, removing only superficial spines in the field, and that warm water is not verified as early treatment for stingray injuries.",
      ka: "ზღვის კატის კუდის შხამიანი ეკალი, ჭრილობის დაკბილული კიდეები, სისხლდენა და ჭრილობაში დარჩენილი ეკლის ნატეხები. სისხლდენის ზეწოლით შეჩერება, ზღვის წყლით ჩამობანა და ადგილზე მხოლოდ ზედაპირულად შესული ეკლის ამოღება. თბილი წყლის ეფექტიანობა პირველადი დახმარებისას დადასტურებული არ არის.",
      ru: "Яд в шипе хвоста, рваные кровоточащие раны с обломками шипа, давление при кровотечении, промывание морской водой, удаление на месте только поверхностных шипов и то, что тёплая вода не подтверждена как раннее лечение.",
      tr: "Zehrin kuyruk dikeninde olması, diken parçalı düzensiz ve kanayan yaralar, kanamaya basınç, deniz suyuyla yıkama, yalnızca yüzeysel dikenlerin yerinde çıkarılması ve ılık suyun erken tedavide doğrulanmamış olması.",
    },
    url: "https://www.msdmanuals.com/professional/injuries-poisoning/bites-and-stings/stingray-stings",
  },
  {
    name: "MSD Manual Professional — Overview of Marine Bites and Stings",
    supports: {
      en: "Marine wounds are at risk of infection with marine bacteria.",
      ka: "ზღვაში მიღებული ჭრილობის ზღვის ბაქტერიებით დაინფიცირების საფრთხე.",
      ru: "Раны, полученные в море, могут инфицироваться морскими бактериями.",
      tr: "Denizde açılan yaralarda deniz bakterileriyle enfeksiyon riski vardır.",
    },
    url: "https://www.msdmanuals.com/professional/injuries-poisoning/bites-and-stings/overview-of-marine-bites-and-stings",
  },
  {
    name: "Gorman et al. 2020, Toxicon: X — The venoms of the lesser and greater weever fish: a review",
    supports: {
      en: "Weevers partially bury themselves in the substrate; most fish venoms are heat-labile, which is why hot-water immersion is used.",
      ka: "ზღვის დრაკონი ნაწილობრივ ფსკერში იფლობა. თევზების შხამის უმეტესობა სიცხისგან იშლება, ამიტომ იყენებენ ცხელ წყალს.",
      ru: "Морские драконы частично зарываются в грунт; большинство рыбьих ядов разрушается от тепла, поэтому применяют горячую воду.",
      tr: "Trakonyalar kısmen dibe gömülür; balık zehirlerinin çoğu ısıyla bozulur, bu yüzden sıcak su kullanılır.",
    },
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7285994/",
  },
  {
    name: "FishBase — Trachinus draco (greater weever)",
    supports: {
      en: "Black Sea range, sandy and muddy bottoms, burying with eyes and dorsal fin tip exposed, the black venomous first dorsal fin.",
      ka: "ზღვის დრაკონის გავრცელება შავ ზღვაში, ქვიშიანი და ლამიანი ფსკერი, ჩაფლული თევზის თვალებისა და ზურგის ფარფლის წვერის გამოჩენა, ზურგის შავი ფარფლის შხამიანი ეკლები.",
      ru: "Ареал в Чёрном море, песчаное и илистое дно, зарывание с видимыми глазами и кончиком плавника, чёрный ядовитый первый спинной плавник.",
      tr: "Karadeniz'deki yayılış, kumlu ve çamurlu dip, gözleri ve yüzgeç ucu görünecek şekilde gömülme, siyah zehirli birinci sırt yüzgeci.",
    },
    url: "https://www.fishbase.se/summary/Trachinus-draco.html",
  },
  {
    name: "FishBase — Uranoscopus scaber (Atlantic stargazer)",
    supports: {
      en: "Listed as venomous; shoulder spines can inflict painful stings; usually buried in sand or mud.",
      ka: "ზღვის ძროხა შხამიან თევზადაა მითითებული. მხრის ეკლებით მტკივნეულად ჩხვლეტს და ჩვეულებრივ ქვიშაში ან ლამში ჩაფლული წევს.",
      ru: "Указан как ядовитый; плечевые шипы наносят болезненные уколы; обычно зарыт в песок или ил.",
      tr: "Zehirli olarak listelenir; omuz dikenleri acı veren batmalara yol açar; genellikle kuma veya çamura gömülüdür.",
    },
    url: "https://www.fishbase.se/summary/Uranoscopus-scaber.html",
  },
  {
    name: "FishBase — Dasyatis pastinaca (common stingray)",
    supports: {
      en: "Present in the Black Sea; dangerous to bathers and fishers because of its venomous barbed tail spine.",
      ka: "ზღვის კატის გავრცელება შავ ზღვაში და საფრთხე, რომელსაც კუდის შხამიანი, ხერხივით დაკბილული ეკალი უქმნის მოცურავეებსა და მეთევზეებს.",
      ru: "Встречается в Чёрном море; опасен для купальщиков и рыбаков из-за ядовитого зазубренного шипа на хвосте.",
      tr: "Karadeniz'de bulunur; kuyruğundaki zehirli tırtıklı diken nedeniyle yüzücüler ve balıkçılar için tehlikelidir.",
    },
    url: "https://www.fishbase.se/summary/Dasyatis-pastinaca.html",
  },
  {
    name: "FishBase — Squalus acanthias (spiny dogfish)",
    supports: {
      en: "Two dorsal fin spines; listed as venomous.",
      ka: "კატრანი შხამიან თევზადაა მითითებული. ზურგის ფარფლებზე ორი ეკალი აქვს.",
      ru: "Два шипа спинных плавников; указан как ядовитый.",
      tr: "İki sırt yüzgeci dikeni; zehirli olarak listelenir.",
    },
    url: "https://www.fishbase.se/summary/Squalus-acanthias.html",
  },
  {
    name: "FishBase — Pomatomus saltatrix (bluefish)",
    supports: {
      en: "Not venomous; prominent sharp teeth; reported to bite when handled.",
      ka: "ლუფარი შხამიანი არ არის. დიდი, ბასრი კბილები აქვს და ხელში აყვანისას იკბინება.",
      ru: "Не ядовит; крупные острые зубы; кусается, когда его берут в руки.",
      tr: "Zehirli değildir; belirgin keskin dişler; elle tutulduğunda ısırdığı bildirilir.",
    },
    url: "https://www.fishbase.se/summary/Pomatomus-saltatrix.html",
  },
  {
    name: "FishBase — Checklist of the fishes of Georgia",
    supports: {
      en: "The greater weever, black scorpionfish, common stingray, spiny dogfish and bluefish are listed as native to Georgia.",
      ka: "ზღვის დრაკონი, ზღვის ჩიქვი, ზღვის კატა, კატრანი და ლუფარი საქართველოს ადგილობრივ სახეობებად არის მითითებული.",
      ru: "Морской дракон, морской ёрш, морской кот, катран и луфарь указаны как аборигенные для Грузии.",
      tr: "Trakonya, iskorpit, iğneli vatoz, mahmuzlu camgöz ve lüfer Gürcistan'ın yerli türleri olarak listelenir.",
    },
    url: "https://www.fishbase.se/Country/CountryChecklist.php?c_code=268&vhabitat=all2",
  },
];

export const VENOMOUS_FISH = defineGuideArticle({
  copy: COPY,
  hero: {
    alt: {
      en: "A fish buried in sand in shallow sea water with only its eyes and a dark dorsal fin showing, a foot in a water shoe nearby — illustrative image",
      ka: "არაღრმა ზღვის წყალში ქვიშაში ჩაფლული თევზი, რომელსაც მხოლოდ თვალები და მუქი ზურგის ფარფლი უჩანს, ახლოს წყლის ფეხსაცმლიანი ფეხი. ილუსტრაცია",
      ru: "Рыба, зарывшаяся в песок на мелководье, видны только глаза и тёмный спинной плавник, рядом нога в аквашузе — иллюстративное изображение",
      tr: "Sığ deniz suyunda kuma gömülü, yalnızca gözleri ve koyu sırt yüzgeci görünen bir balık, yakınında deniz ayakkabılı bir ayak — temsili görsel",
    },
    height: 1024,
    src: "https://cdn.reptiles.ge/images/guides/venomous-fish-hero.jpg",
    width: 1536,
  },
  heroPosition: "50% 70%",
  id: "venomous-fish",
  images: {
    handling: {
      alt: {
        en: "Gloved hands holding a spiny fish with a fish gripper and removing a hook with long-nose pliers on a boat — illustrative image",
        ka: "ნავზე მეთევზეს ხელთათმანები აცვია, ეკლიანი თევზი მაშით უჭირავს და ნემსკავს გრძელცხვირა ბრტყელტუჩათი იღებს. ილუსტრაცია",
        ru: "Руки в перчатках держат колючую рыбу липгрипом и вынимают крючок длинногубцами на лодке — иллюстративное изображение",
        tr: "Teknede eldivenli eller dikenli bir balığı balık tutucuyla tutuyor ve iğneyi uzun burunlu penseyle çıkarıyor — temsili görsel",
      },
      height: 1024,
      src: "https://cdn.reptiles.ge/images/guides/venomous-fish-handling.jpg",
      width: 1536,
    },
    "hot-water": {
      alt: {
        en: "A person soaking one foot in a basin of hot water on a seaside terrace, a towel beside it — illustrative image",
        ka: "ადამიანი ზღვისპირა ტერასაზე ფეხს ცხელი წყლით სავსე ტაშტში ალბობს, გვერდით პირსახოცია. ილუსტრაცია",
        ru: "Человек на террасе у моря держит ногу в тазу с горячей водой, рядом полотенце — иллюстративное изображение",
        tr: "Deniz kenarındaki bir terasta ayağını sıcak su dolu bir leğende tutan kişi, yanında havlu — temsili görsel",
      },
      height: 1024,
      src: "https://cdn.reptiles.ge/images/guides/venomous-fish-hot-water.jpg",
      width: 1536,
    },
  },
  messageKey: "venomousFish",
  ogImage: "https://cdn.reptiles.ge/og/images/guides/venomous-fish.jpg",
  parentHub: "fish",
  pathname: "/fish/shxamiani-tevzebi",
  search: {
    icon: "safety",
    keywords: [
      "შხამიანი თევზი",
      "შხამიანი თევზები შავ ზღვაში",
      "ზღვის დრაკონის ჩხვლეტა",
      "ზღვის ჩიქვი",
      "ზღვის კატა",
      "თევზის ჩხვლეტა",
      "shxamiani tevzebi",
      "zghvis drakoni",
      "venomous fish Black Sea",
      "weever sting",
      "scorpionfish sting",
      "stingray",
      "ядовитые рыбы Чёрного моря",
      "морской дракон укол",
      "морской ёрш",
      "trakonya",
      "iskorpit",
      "112",
    ],
    rank: 5,
    subtitle: {
      en: "Which fish sting, hot-water first aid, and safe handling for anglers",
      ka: "რომელი თევზი ჩხვლეტს, ცხელი წყლით დახმარება და თევზის უსაფრთხოდ აღება",
      ru: "Какие рыбы колются, помощь горячей водой и безопасное обращение с уловом",
      tr: "Hangi balıklar batar, sıcak suyla ilk yardım ve avın güvenle tutulması",
    },
    title: {
      en: "Venomous fish in the Black Sea",
      ka: "შხამიანი თევზები შავ ზღვაში",
      ru: "Ядовитые рыбы Чёрного моря",
      tr: "Karadeniz'in zehirli balıkları",
    },
  },
  sources: SOURCES,
});
