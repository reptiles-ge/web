import type { AppLocale } from "@/i18n/routing";

import {
  defineGuideArticle,
  type GuideArticleCopy,
  type GuideArticleSource,
} from "@/data/guideArticleTypes";

type ImageKey = "garfish" | "mullet";

const COPY: Record<AppLocale, GuideArticleCopy<ImageKey>> = {
  en: {
    description:
      "Black Sea fishing calendar for the Georgian coast: when anchovy, garfish, bluefish, bonito, mullet, red mullet and turbot come near shore, season by season.",
    faq: [
      {
        answer:
          "From mid-November to mid-April. The first schools of Black Sea anchovy reach the Georgian coast at the end of November or in the first week of December, in the Poti–Batumi area.",
        question: "When is the anchovy season in Georgia?",
      },
      {
        answer:
          "Rarely. A study off Rize in the south-eastern Black Sea found almost no garfish in May–July; the fishery runs in the cold half of the year.",
        question: "Can garfish be caught in summer?",
      },
      {
        answer:
          "Not reliably. FAO describes mackerel landings along the Caucasian coast as insignificant and irregular; the Black Sea mackerel spawns in the Sea of Marmara and is fished mostly off the Bosphorus and Bulgaria.",
        question: "Is mackerel caught off Georgia?",
      },
      {
        answer:
          "From 1 May to 1 July. In those weeks turbot comes into shallow coastal water to spawn, and every turbot caught must be released.",
        question: "When is turbot fishing banned?",
      },
      {
        answer:
          "Yes. The red mullet in the south-eastern Black Sea near Batumi is almost sedentary and makes only local movements.",
        question: "Is there a fish that stays near Batumi all year?",
      },
    ],
    intro:
      "Most Black Sea fish move with the seasons: some winter off the Georgian coast, others arrive from the Sea of Marmara in spring and leave in late autumn. Knowing these movements tells an angler on the coast from Sarpi to Anaklia what is worth fishing for in each month.",
    metaTitle: "Black Sea fishing calendar: what to catch in Georgia",
    sections: [
      {
        heading: "What is caught in which season?",
        paragraphs: [
          "The table sums up when the main angling fish are near the Georgian coast. The sections below explain each season.",
        ],
        table: {
          headers: ["Fish", "When", "Note"],
          rows: [
            [
              "Anchovy",
              "Mid-November to mid-April",
              "Winters off the Georgian coast, first schools at Poti–Batumi",
            ],
            ["Garfish", "Autumn to spring", "Almost absent in May–July"],
            [
              "Horse mackerel",
              "Winter",
              "Forms dense schools on its wintering grounds",
            ],
            [
              "Bluefish",
              "Spring to late autumn",
              "Goes back to the Sea of Marmara in winter",
            ],
            [
              "Atlantic bonito",
              "Spring to late autumn",
              "Winters in the Marmara and Aegean Seas",
            ],
            [
              "Golden grey mullet",
              "Spring to the end of October",
              "Feeds in shallow coastal lagoons",
            ],
            ["Gilthead seabream", "Spring", "Enters lagoons and river mouths"],
            [
              "Black Sea turbot",
              "April to June near the shore",
              "Banned from 1 May to 1 July",
            ],
            ["Red mullet", "All year", "Near Batumi it barely migrates"],
          ],
        },
      },
      {
        heading: "What is caught in winter?",
        paragraphs: [
          "Winter is the season of the [anchovy](engraulis-encrasicolus). The Black Sea anchovy winters off the south-eastern coast, including Georgia, where the Caucasus shelters the sea from winds and the water does not fall below 6 °C. The first schools usually appear at the end of November or in the first week of December, always first in the Poti–Batumi area.",
          "The horse mackerel also gathers in dense schools on its wintering grounds, which is why Turkish catches are taken mainly in winter. Round gobies leave the shallows in winter and go down to 50–60 m.",
        ],
      },
      {
        heading: "When is the garfish season?",
        image: "garfish",
        paragraphs: [
          "The [garfish](belone-belone) is a cold-season fish in the south-eastern Black Sea. A study off Rize found that the garfish fishery ends completely in summer: in May–July there was almost no garfish near the coast.",
          "Garfish in that study spawned from May to September. The minimum length for keeping a garfish in Georgia is 32 cm.",
        ],
      },
      {
        heading: "What arrives in spring?",
        paragraphs: [
          "In spring the [bluefish](pomatomus-saltatrix) and the Atlantic bonito enter the Black Sea from the Sea of Marmara to feed and spawn. The anchovy season ends around mid-April as the anchovy moves north.",
          "The [Black Sea turbot](scophthalmus-maeoticus) moves from deeper water into shallow coastal water, under 20 m, to spawn from April to June. Turbot fishing is banned from 1 May to 1 July, so a turbot caught in those weeks must be released.",
          "The [gilthead seabream](sparus-aurata) often enters coastal lagoons and river mouths in spring. Over the last decade it has gone from a rare to a common fish off the Georgian coast.",
        ],
      },
      {
        heading: "What is near the shore in summer?",
        image: "mullet",
        paragraphs: [
          "The [golden grey mullet](chelon-auratus) feeds in shallow coastal lagoons after the winter and stays there until the end of October; it spawns in the open sea in June–August. The bluefish spawns in the Black Sea with a peak in July and the first half of August.",
          "The [European seabass](dicentrarchus-labrax) enters coastal waters and river mouths in summer and goes offshore in colder weather; in Georgia it has been recorded at the mouth of the Kintrishi. [Round gobies](neogobius-melanostomus) live in lagoons and brackish coastal water down to 20 m from spring to autumn and spawn from April to September.",
        ],
      },
      {
        heading: "What changes in autumn?",
        paragraphs: [
          "In late autumn the Atlantic bonito turns back to winter in the Marmara and Aegean Seas, and the bluefish follows in winter. At the same time the garfish returns to the coast, and at the end of November the first anchovy schools reach Georgia.",
        ],
      },
      {
        heading: "Which fish stays near the coast all year?",
        paragraphs: [
          "The [red mullet](mullus-barbatus) in the south-eastern Black Sea is almost sedentary: it lives mainly near Batumi and makes only local movements. It spawns from May to August. The red mullet is one of the five main commercial fish in Georgian waters, together with anchovy, sprat, whiting and spiny dogfish.",
        ],
      },
      {
        heading: "Why is mackerel rare off Georgia?",
        paragraphs: [
          "The Black Sea [mackerel](scomber-scombrus) spawns in the Sea of Marmara and is fished mostly in the Bosphorus and off Bulgaria. Along the Anatolian and Caucasian coasts its landings have been insignificant and irregular.",
        ],
      },
      {
        heading: "What size fish can you keep?",
        paragraphs: ["Every fish you keep must reach its minimum length."],
        table: {
          headers: ["Fish", "Minimum length"],
          rows: [
            ["Anchovy", "7 cm"],
            ["Mackerel", "15 cm"],
            ["Grey mullets", "20 cm"],
            ["Bluefish", "22 cm"],
            ["Bonito", "25 cm"],
            ["Garfish", "32 cm"],
            ["Turbot", "35 cm"],
          ],
        },
      },
      {
        heading: "What restrictions apply and what should you watch out for?",
        paragraphs: [
          "Sturgeons may not be kept at any time of year.",
          "The full rules are in [fishing rules in Georgia](/fish/tevzaobis-tsesebi).",
          "Bottom rigs and nets near the shore also bring up fish with venomous spines, such as the weever and the scorpionfish. How to handle them is described in [venomous fish in the Black Sea](/fish/shxamiani-tevzebi).",
        ],
      },
    ],
    summary:
      "Off the Georgian coast, winter is the anchovy season (mid-November to mid-April, first schools at Poti–Batumi), and garfish is caught from autumn to spring. Bluefish and bonito arrive in spring and leave in late autumn and winter. Golden grey mullet feeds near shore from spring to October. Red mullet stays near Batumi all year. Turbot is banned from 1 May to 1 July.",
    title:
      "Black Sea fishing calendar: what is caught off Georgia in each season",
  },
  ka: {
    description:
      "როდის იჭირება საქართველოს სანაპიროზე ქაფშია, სარღანი, ლუფარი, პელამიდა, კეფალი და ხონთქარა, რა ზომის თევზის დატოვება შეიძლება და როდის იკრძალება კალკანის ჭერა.",
    faq: [
      {
        answer:
          "ნოემბრის შუა რიცხვებიდან აპრილის შუა რიცხვებამდე. ქაფშიის პირველი გუნდები, როგორც წესი, ნოემბრის ბოლოს ან დეკემბრის პირველ კვირაში ჩნდებიან ფოთსა და ბათუმს შორის.",
        question: "როდის არის ქაფშიის სეზონი საქართველოში?",
      },
      {
        answer:
          "იშვიათად. სარღანს ძირითადად შემოდგომიდან გაზაფხულამდე იჭერენ. შავი ზღვის სამხრეთ-აღმოსავლეთ სანაპიროზე, რიზესთან ჩატარებული კვლევის დროს, მაისიდან ივლისამდე ნაპირთან სარღანი თითქმის არ ჩანდა.",
        question: "შეიძლება ზაფხულში სარღანის დაჭერა?",
      },
      {
        answer:
          "იშვიათად. კავკასიის სანაპიროზე სკუმბრიას მცირე რაოდენობით და არარეგულარულად იჭერდნენ. მას ძირითადად ბოსფორთან და ბულგარეთის სანაპიროზე იჭერენ.",
        question: "იჭირება თუ არა სკუმბრია საქართველოს სანაპიროზე?",
      },
      {
        answer:
          "1 მაისიდან 1 ივლისამდე. თუ ამ პერიოდში კალკანი დაგეჭირათ, წყალში უნდა გაუშვათ.",
        question: "როდის არის აკრძალული კალკანის დაჭერა?",
      },
      {
        answer:
          "ხონთქარა ბათუმის მიდამოებში მთელი წელი ცხოვრობს და მხოლოდ ახლომახლო გადაადგილდება.",
        question: "რომელ თევზს შეხვდებით ბათუმთან წლის ნებისმიერ დროს?",
      },
    ],
    intro:
      "საქართველოს სანაპიროზე ზამთარი ქაფშიის სეზონია. სარღანი შემოდგომიდან გაზაფხულამდე იჭირება. ლუფარი და პელამიდა გაზაფხულზე შემოდიან შავ ზღვაში. პელამიდა გვიან შემოდგომაზე ბრუნდება უკან, ლუფარი კი ზამთარში. ხონთქარას ბათუმთან მთელი წლის განმავლობაში შეხვდებით.",
    metaTitle: "შავი ზღვის თევზაობის კალენდარი: რა იჭირება საქართველოში",
    sections: [
      {
        heading: "რომელი თევზი როდის იჭირება?",
        paragraphs: [
          "შავი ზღვის თევზების უმეტესობა სეზონის მიხედვით იცვლის ადგილსამყოფელს. ზოგი გამოსაზამთრებლად საქართველოს სანაპიროს მოაშურებს, ზოგი კი გაზაფხულზე მარმარილოს ზღვიდან შემოდის გამოსაკვებად და გასამრავლებლად. სარფიდან ანაკლიამდე თევზაობის სეზონიც დიდწილად იმაზეა დამოკიდებული, როდის უახლოვდება ესა თუ ის თევზი ნაპირს.",
        ],
        table: {
          headers: ["თევზი", "როდის გვხვდება", "შენიშვნა"],
          rows: [
            [
              "ქაფშია",
              "ნოემბრის შუა რიცხვებიდან აპრილის შუა რიცხვებამდე",
              "პირველი გუნდები ფოთსა და ბათუმს შორის ჩნდებიან",
            ],
            [
              "სარღანი",
              "შემოდგომიდან გაზაფხულამდე",
              "მაისიდან ივლისამდე ნაპირთან თითქმის არ ჩანს",
            ],
            [
              "სტავრიდა",
              "ზამთარი",
              "გამოსაზამთრებელ ადგილებში მჭიდრო გუნდებად იკრიბება",
            ],
            [
              "ლუფარი",
              "გაზაფხულიდან ზამთრამდე",
              "ზამთარში მარმარილოს ზღვაში ბრუნდება",
            ],
            [
              "პელამიდა",
              "გაზაფხულიდან გვიან შემოდგომამდე",
              "მარმარილოსა და ეგეოსის ზღვებში იზამთრებს",
            ],
            [
              "ოქროსფერი კეფალი",
              "გაზაფხულიდან ოქტომბრის ბოლომდე",
              "სანაპიროს თავთხელ ლაგუნებში იკვებება",
            ],
            [
              "ოქროსფერი კარჩხანა",
              "გაზაფხული",
              "ხშირად შედის ლაგუნებსა და მდინარეების შესართავებში",
            ],
            [
              "კამბალა-კალკანი",
              "აპრილიდან ივნისამდე",
              "ნაპირს უახლოვდება. ჭერა აკრძალულია 1 მაისიდან 1 ივლისამდე",
            ],
            [
              "ხონთქარა",
              "მთელი წელი",
              "ბათუმთან ცხოვრობს და მხოლოდ ახლომახლო გადაადგილდება",
            ],
          ],
        },
      },
      {
        heading: "რა იჭირება ზამთარში?",
        paragraphs: [
          "შავი ზღვის [ქაფშია](engraulis-encrasicolus) ზღვის სამხრეთ-აღმოსავლეთ ნაწილში იზამთრებს, ანატოლიისა და საქართველოს სანაპიროებთან. აქ კავკასიონი ზღვას ქარებისგან იცავს და წყლის ტემპერატურა 6 °C-ზე დაბლა არ ეცემა.",
          "ქაფშიის პირველი გუნდები საქართველოს სანაპიროს, როგორც წესი, ნოემბრის ბოლოს ან დეკემბრის პირველ კვირაში აღწევენ, თავდაპირველად ყოველთვის ფოთსა და ბათუმს შორის.",
          "ზამთარში სტავრიდაც მჭიდრო გუნდებად იკრიბება იქ, სადაც იზამთრებს. თურქეთში მას უმეტესად სწორედ ამ დროს იჭერენ.",
          "[შავპირა ღორჯო](neogobius-melanostomus) ზამთარში თავთხელ წყალს ტოვებს და 50–60 მ სიღრმეზე ჩადის.",
        ],
      },
      {
        heading: "როდის არის სარღანის სეზონი?",
        image: "garfish",
        paragraphs: [
          "შავი ზღვის სამხრეთ-აღმოსავლეთ სანაპიროზე [სარღანი](belone-belone) ძირითადად შემოდგომიდან გაზაფხულამდე იჭირება. ზაფხულში მისი დაჭერა იშვიათად ხერხდება.",
          "რიზესთან ჩატარებული კვლევის დროს ზაფხულში სარღანის ჭერა მთლიანად შეწყდა. მაისიდან ივლისამდე ნაპირთან ის თითქმის არ ჩანდა. იმავე კვლევის მიხედვით, სარღანი მაისიდან სექტემბრამდე ქვირითობდა.",
          "საქართველოში დაჭერილი სარღანის დატოვება შეგიძლიათ, თუ მისი სიგრძე სულ მცირე 32 სმ-ია.",
        ],
      },
      {
        heading: "რომელი თევზი შემოდის შავ ზღვაში გაზაფხულზე?",
        paragraphs: [
          "გაზაფხულზე მარმარილოს ზღვიდან შავ ზღვაში [ლუფარი](pomatomus-saltatrix) და პელამიდა შემოდიან. აქ ისინი იკვებებიან და მრავლდებიან.",
          "ქაფშია ამ დროს ჩრდილოეთისკენ იღებს გეზს. საქართველოს სანაპიროზე მისი სეზონი აპრილის შუა რიცხვებში მთავრდება.",
          "აპრილიდან ივნისამდე [კამბალა-კალკანი](scophthalmus-maeoticus) გასამრავლებლად ღრმა წყლიდან ნაპირისკენ გადმოდის, იქ, სადაც წყლის სიღრმე 20 მ-ზე ნაკლებია.",
          "1 მაისიდან 1 ივლისამდე კალკანის ჭერა აკრძალულია. თუ ამ პერიოდში კალკანი დაგეჭირათ, წყალში უნდა გაუშვათ.",
          "გაზაფხულზე [ოქროსფერი კარჩხანა](sparus-aurata) ხშირად შედის სანაპიროს მლაშე ლაგუნებსა და მდინარეების შესართავებში. საქართველოს სანაპიროზე ეს თევზი ადრე იშვიათად გვხვდებოდა, ბოლო ათწლეულში კი ჩვეულებრივ სახეობად იქცა.",
        ],
      },
      {
        heading: "რომელ თევზს შეხვდებით ნაპირთან ზაფხულში?",
        image: "mullet",
        paragraphs: [
          "[ოქროსფერი კეფალი](chelon-auratus) გამოზამთრების შემდეგ სანაპიროს თავთხელ ლაგუნებში იკვებება და იქ ოქტომბრის ბოლომდე რჩება. საქვირითოდ კი ღია ზღვაში გადის, ივნისიდან აგვისტომდე.",
          "ზაფხულში შავ ზღვაში ლუფარიც ქვირითობს. ყველაზე ინტენსიურად ქვირითობა ივლისსა და აგვისტოს პირველ ნახევარში მიმდინარეობს.",
          "[ლავრაკი](dicentrarchus-labrax) ზაფხულში ნაპირს უახლოვდება და მდინარეების შესართავებშიც შედის. საქართველოში ლავრაკი კინტრიშის შესართავთანაა აღრიცხული. აცივებისას ლავრაკი ღია ზღვაში გადის.",
          "შავპირა ღორჯო გაზაფხულიდან შემოდგომამდე ლაგუნებსა და სანაპიროს მლაშე წყლებში ცხოვრობს, 20 მ-მდე სიღრმეზე. აპრილიდან სექტემბრამდე ქვირითობს.",
        ],
      },
      {
        heading: "რა იცვლება შემოდგომაზე?",
        paragraphs: [
          "ოქროსფერი კეფალი სანაპიროს ლაგუნებში ოქტომბრის ბოლომდე რჩება. გვიან შემოდგომაზე პელამიდა გამოსაზამთრებლად მარმარილოსა და ეგეოსის ზღვებში ბრუნდება. ლუფარი შავ ზღვას ცოტა მოგვიანებით, ზამთარში ტოვებს და მარმარილოს ზღვაში გადის.",
          "ამასობაში ნაპირთან ისევ ჩნდება სარღანი, ნოემბრის მიწურულს კი ფოთსა და ბათუმს შორის უკვე ქაფშიის პირველ გუნდებსაც შეიძლება შეხვდეთ.",
        ],
      },
      {
        heading: "რომელი თევზი რჩება ბათუმთან მთელი წელი?",
        paragraphs: [
          "[ხონთქარა](mullus-barbatus) შავი ზღვის სამხრეთ-აღმოსავლეთ ნაწილში მთელი წელი თითქმის ერთსა და იმავე მიდამოებში ცხოვრობს. უმეტესად ბათუმთან გვხვდება და იქაურობას შორს არ სცილდება. მაისიდან აგვისტომდე ქვირითობს.",
          "ხონთქარა საქართველოს ზღვის წყლების ხუთ მთავარ სარეწაო თევზს შორისაა. დანარჩენი ოთხია ქაფშია, ქარსალა, მერლანგი და კატრანი.",
        ],
      },
      {
        heading: "რატომ იჭირება სკუმბრია საქართველოს სანაპიროზე იშვიათად?",
        paragraphs: [
          "შავი ზღვის [სკუმბრია](scomber-scombrus) მარმარილოს ზღვაში ქვირითობს. მას ძირითადად ბოსფორთან და ბულგარეთის სანაპიროზე იჭერენ.",
          "გაეროს სურსათისა და სოფლის მეურნეობის ორგანიზაციის (FAO) მონაცემებით, ანატოლიისა და კავკასიის სანაპიროებთან სკუმბრიას მცირე რაოდენობით და არარეგულარულად იჭერდნენ.",
        ],
      },
      {
        heading: "რა ზომის თევზის დატოვება შეიძლება?",
        paragraphs: [
          "დაჭერილი თევზი რომ დაიტოვოთ, მისი სიგრძე სულ მცირე იმდენი უნდა იყოს, რამდენიც ცხრილშია მითითებული.",
        ],
        table: {
          headers: ["თევზი", "მინიმალური სიგრძე"],
          rows: [
            ["ქაფშია", "7 სმ"],
            ["სკუმბრია", "15 სმ"],
            ["კეფალისებრნი", "20 სმ"],
            ["ლუფარი", "22 სმ"],
            ["პელამიდა", "25 სმ"],
            ["სარღანი", "32 სმ"],
            ["კამბალა-კალკანი", "35 სმ"],
          ],
        },
      },
      {
        heading: "რა აკრძალვები მოქმედებს და რას უნდა უფრთხილდეთ?",
        paragraphs: [
          "ზუთხისებრთა დატოვება მთელი წლის განმავლობაში აკრძალულია. 1 მაისიდან 1 ივლისამდე კალკანის ჭერა აკრძალულია, თევზის ზომის მიუხედავად.",
          "ყველა შეზღუდვასა და გამონაკლისს გაეცნობით გიდში „[თევზაობის წესები საქართველოში](/fish/tevzaobis-tsesebi)“.",
          "ნაპირთან ფსკერული ანკესით ან ბადით შეიძლება ისეთი თევზიც დაიჭიროთ, რომელსაც შხამიანი ეკლები აქვს, მაგალითად, ზღვის დრაკონი ან ზღვის ჩიქვი. როგორ მოიქცეთ ასეთ დროს, წაიკითხეთ გიდში „[შხამიანი თევზები შავ ზღვაში](/fish/shxamiani-tevzebi)“.",
        ],
      },
    ],
    summary:
      "ქაფშიის სეზონი ნოემბრის შუა რიცხვებიდან აპრილის შუა რიცხვებამდე გრძელდება, სარღანი კი შემოდგომიდან გაზაფხულამდე იჭირება. ლუფარი და პელამიდა გაზაფხულზე შემოდიან შავ ზღვაში. პელამიდა გვიან შემოდგომაზე მიდის, ლუფარი კი ზამთარში. ოქროსფერი კეფალი ოქტომბრის ბოლომდე იკვებება სანაპიროს ლაგუნებში. ხონთქარას ბათუმთან მთელი წელი შეხვდებით. კალკანის ჭერა 1 მაისიდან 1 ივლისამდე აკრძალულია.",
    title:
      "შავი ზღვის თევზაობის კალენდარი: რა იჭირება საქართველოს სანაპიროზე და როდის?",
  },
  ru: {
    description:
      "Календарь рыбалки на Чёрном море в Грузии: когда к берегу подходят хамса, сарган, луфарь, пеламида, кефаль, барабуля и калкан, по сезонам.",
    faq: [
      {
        answer:
          "С середины ноября до середины апреля. Первые косяки черноморской хамсы подходят к берегам Грузии в конце ноября или в первую неделю декабря, в районе Поти–Батуми.",
        question: "Когда сезон хамсы в Грузии?",
      },
      {
        answer:
          "Редко. Исследование у Ризе на юго-востоке Чёрного моря почти не нашло саргана в мае–июле; его промысел приходится на холодную половину года.",
        question: "Можно ли поймать саргана летом?",
      },
      {
        answer:
          "Не стабильно. По данным FAO, уловы скумбрии у кавказского побережья были незначительными и нерегулярными; черноморская скумбрия нерестится в Мраморном море и ловится в основном у Босфора и Болгарии.",
        question: "Ловится ли скумбрия у берегов Грузии?",
      },
      {
        answer:
          "С 1 мая по 1 июля. В эти недели калкан для нереста заходит на мелководье, и каждого пойманного калкана нужно отпустить.",
        question: "Когда запрещён лов калкана?",
      },
      {
        answer:
          "Да. Барабуля на юго-востоке Чёрного моря у Батуми почти оседлая и совершает лишь местные перемещения.",
        question: "Есть ли рыба, которая весь год держится у Батуми?",
      },
    ],
    intro:
      "Большинство черноморских рыб перемещается по сезонам: одни зимуют у берегов Грузии, другие весной приходят из Мраморного моря и уходят поздней осенью. Эти миграции подсказывают рыболову на побережье от Сарпи до Анаклии, на что стоит ловить в каждом месяце.",
    metaTitle: "Календарь рыбалки на Чёрном море: что ловится в Грузии",
    sections: [
      {
        heading: "Что ловится в какой сезон?",
        paragraphs: [
          "В таблице кратко показано, когда главные для рыболовов рыбы держатся у побережья Грузии. Ниже каждый сезон описан отдельно.",
        ],
        table: {
          headers: ["Рыба", "Когда", "Примечание"],
          rows: [
            [
              "Хамса",
              "С середины ноября до середины апреля",
              "Зимует у берегов Грузии, первые косяки у Поти–Батуми",
            ],
            ["Сарган", "С осени до весны", "В мае–июле почти не встречается"],
            [
              "Ставрида",
              "Зима",
              "Образует плотные скопления на зимовальных местах",
            ],
            [
              "Луфарь",
              "С весны до поздней осени",
              "Зимой возвращается в Мраморное море",
            ],
            [
              "Пеламида",
              "С весны до поздней осени",
              "Зимует в Мраморном и Эгейском морях",
            ],
            [
              "Сингиль",
              "С весны до конца октября",
              "Нагуливается в мелководных прибрежных лиманах",
            ],
            ["Дорада", "Весна", "Заходит в лагуны и устья рек"],
            [
              "Черноморский калкан",
              "С апреля по июнь у берега",
              "Запрещён с 1 мая по 1 июля",
            ],
            ["Барабуля", "Весь год", "У Батуми почти не мигрирует"],
          ],
        },
      },
      {
        heading: "Что ловится зимой?",
        paragraphs: [
          "Зима — сезон [хамсы](engraulis-encrasicolus). Черноморская хамса зимует на юго-востоке моря, в том числе у берегов Грузии, где Кавказ защищает море от ветров и вода не опускается ниже 6 °C. Первые косяки обычно появляются в конце ноября или в первую неделю декабря, и всегда сначала в районе Поти–Батуми.",
          "Ставрида тоже образует плотные скопления на зимовальных местах, поэтому в Турции её ловят в основном зимой. Бычки-кругляки зимой уходят с мелководья на глубину 50–60 м.",
        ],
      },
      {
        heading: "Когда сезон саргана?",
        image: "garfish",
        paragraphs: [
          "[Сарган](belone-belone) на юго-востоке Чёрного моря — рыба холодного сезона. Исследование у Ризе показало, что летом промысел саргана полностью прекращается: в мае–июле у берега его почти не было.",
          "В том же исследовании сарган нерестился с мая по сентябрь. В Грузии саргана можно оставлять с 32 см.",
        ],
      },
      {
        heading: "Что приходит весной?",
        paragraphs: [
          "Весной [луфарь](pomatomus-saltatrix) и пеламида заходят из Мраморного моря в Чёрное на нагул и нерест. Сезон хамсы заканчивается к середине апреля, когда она уходит на север.",
          "[Черноморский калкан](scophthalmus-maeoticus) с апреля по июнь для нереста переходит из глубины на прибрежное мелководье глубиной менее 20 м. Лов калкана запрещён с 1 мая по 1 июля, поэтому пойманного в эти недели калкана нужно отпустить.",
          "[Дорада](sparus-aurata) весной часто заходит в прибрежные лагуны и устья рек. За последнее десятилетие у берегов Грузии она из редкой рыбы стала обычной.",
        ],
      },
      {
        heading: "Что у берега летом?",
        image: "mullet",
        paragraphs: [
          "[Сингиль](chelon-auratus) после зимовки нагуливается в мелководных прибрежных лиманах и остаётся там до конца октября; нерестится в открытом море в июне–августе. Луфарь нерестится в Чёрном море с пиком в июле и первой половине августа.",
          "[Лаврак](dicentrarchus-labrax) летом заходит в прибрежные воды и устья рек, а в холода уходит в открытое море; в Грузии его отмечали в устье Кинтриши. [Бычок-кругляк](neogobius-melanostomus) с весны до осени живёт в лагунах и солоноватой прибрежной воде на глубине до 20 м и нерестится с апреля по сентябрь.",
        ],
      },
      {
        heading: "Что меняется осенью?",
        paragraphs: [
          "Поздней осенью пеламида уходит на зимовку в Мраморное и Эгейское моря, а зимой за ней следует луфарь. В это же время к берегу возвращается сарган, а в конце ноября к Грузии подходят первые косяки хамсы.",
        ],
      },
      {
        heading: "Какая рыба держится у берега весь год?",
        paragraphs: [
          "[Барабуля](mullus-barbatus) на юго-востоке Чёрного моря почти оседлая: живёт в основном у Батуми и совершает лишь местные перемещения. Нерестится с мая по август. Барабуля — один из пяти главных промысловых видов в водах Грузии, вместе с хамсой, шпротом, мерлангом и катраном.",
        ],
      },
      {
        heading: "Почему скумбрия редка у берегов Грузии?",
        paragraphs: [
          "Черноморская [скумбрия](scomber-scombrus) нерестится в Мраморном море и ловится в основном в Босфоре и у берегов Болгарии. У анатолийского и кавказского побережий её уловы были незначительными и нерегулярными.",
        ],
      },
      {
        heading: "Рыбу какого размера можно оставить?",
        paragraphs: [
          "Каждая оставленная рыба должна достигать минимальной длины.",
        ],
        table: {
          headers: ["Рыба", "Минимальная длина"],
          rows: [
            ["Хамса", "7 см"],
            ["Скумбрия", "15 см"],
            ["Кефалевые", "20 см"],
            ["Луфарь", "22 см"],
            ["Пеламида", "25 см"],
            ["Сарган", "32 см"],
            ["Калкан", "35 см"],
          ],
        },
      },
      {
        heading: "Какие запреты действуют и чего стоит остерегаться?",
        paragraphs: [
          "Осетровых нельзя оставлять ни в какое время года.",
          "Полные правила: [правила рыбалки в Грузии](/fish/tevzaobis-tsesebi).",
          "Донные снасти и сети у берега поднимают и рыб с ядовитыми шипами, например морского дракона и морского ерша. Как с ними обращаться: [ядовитые рыбы Чёрного моря](/fish/shxamiani-tevzebi).",
        ],
      },
    ],
    summary:
      "У берегов Грузии зима — сезон хамсы (с середины ноября до середины апреля, первые косяки у Поти–Батуми), а саргана ловят с осени до весны. Луфарь и пеламида приходят весной и уходят поздней осенью и зимой. Сингиль нагуливается у берега с весны до октября. Барабуля весь год держится у Батуми. Калкан запрещён с 1 мая по 1 июля.",
    title:
      "Календарь рыбалки на Чёрном море: что ловится у Грузии в каждый сезон",
  },
  tr: {
    description:
      "Gürcistan kıyısı için Karadeniz balık takvimi: hamsi, zargana, lüfer, palamut, kefal, barbunya ve kalkan mevsim mevsim kıyıya ne zaman yaklaşır.",
    faq: [
      {
        answer:
          "Kasım ortasından nisan ortasına kadar. Karadeniz hamsisinin ilk sürüleri Gürcistan kıyısına kasım sonunda veya aralığın ilk haftasında, Poti–Batum bölgesinde ulaşır.",
        question: "Gürcistan'da hamsi sezonu ne zaman?",
      },
      {
        answer:
          "Nadiren. Güneydoğu Karadeniz'de Rize açıklarında yapılan bir çalışma mayıs–temmuz aylarında neredeyse hiç zargana bulamadı; avcılığı yılın soğuk yarısına düşer.",
        question: "Yazın zargana tutulabilir mi?",
      },
      {
        answer:
          "Düzenli olarak hayır. FAO'ya göre Kafkasya kıyısındaki uskumru avı önemsiz ve düzensizdi; Karadeniz uskumrusu Marmara Denizi'nde yumurtlar ve çoğunlukla Boğaz ve Bulgaristan açıklarında avlanır.",
        question: "Gürcistan açıklarında uskumru tutulur mu?",
      },
      {
        answer:
          "1 Mayıs–1 Temmuz arasında. Bu haftalarda kalkan yumurtlamak için sığ kıyı sularına gelir ve yakalanan her kalkan bırakılmalıdır.",
        question: "Kalkan avı ne zaman yasaktır?",
      },
      {
        answer:
          "Evet. Güneydoğu Karadeniz'de Batum yakınlarındaki barbunya neredeyse yerleşiktir ve yalnızca yerel hareketler yapar.",
        question: "Batum yakınlarında tüm yıl kalan bir balık var mı?",
      },
    ],
    intro:
      "Karadeniz balıklarının çoğu mevsimlere göre yer değiştirir: bazıları Gürcistan kıyısında kışlar, bazıları ilkbaharda Marmara Denizi'nden gelip sonbahar sonunda ayrılır. Bu göçler, Sarp'tan Anaklia'ya kadar kıyıdaki balıkçıya her ay neyin peşine düşmeye değer olduğunu söyler.",
    metaTitle: "Karadeniz balık takvimi: Gürcistan'da ne zaman ne tutulur",
    sections: [
      {
        heading: "Hangi mevsimde ne tutulur?",
        paragraphs: [
          "Tablo, balıkçıların başlıca balıklarının Gürcistan kıyısında ne zaman bulunduğunu özetler. Aşağıda her mevsim ayrı anlatılır.",
        ],
        table: {
          headers: ["Balık", "Ne zaman", "Not"],
          rows: [
            [
              "Hamsi",
              "Kasım ortasından nisan ortasına",
              "Gürcistan kıyısında kışlar, ilk sürüler Poti–Batum'da",
            ],
            [
              "Zargana",
              "Sonbahardan ilkbahara",
              "Mayıs–temmuzda neredeyse görülmez",
            ],
            ["İstavrit", "Kış", "Kışlak alanlarında yoğun sürüler oluşturur"],
            [
              "Lüfer",
              "İlkbahardan sonbahar sonuna",
              "Kışın Marmara Denizi'ne döner",
            ],
            [
              "Palamut",
              "İlkbahardan sonbahar sonuna",
              "Marmara ve Ege'de kışlar",
            ],
            [
              "Altınbaş kefal",
              "İlkbahardan ekim sonuna",
              "Sığ kıyı lagünlerinde beslenir",
            ],
            ["Çipura", "İlkbahar", "Lagünlere ve nehir ağızlarına girer"],
            [
              "Karadeniz kalkanı",
              "Nisan–haziran kıyıda",
              "1 Mayıs–1 Temmuz arasında yasak",
            ],
            ["Barbunya", "Tüm yıl", "Batum yakınlarında neredeyse göç etmez"],
          ],
        },
      },
      {
        heading: "Kışın ne tutulur?",
        paragraphs: [
          "Kış [hamsinin](engraulis-encrasicolus) mevsimidir. Karadeniz hamsisi denizin güneydoğusunda, Gürcistan kıyısı dahil, kışlar; burada Kafkas Dağları denizi rüzgârlardan korur ve su 6 °C'nin altına düşmez. İlk sürüler genellikle kasım sonunda veya aralığın ilk haftasında, her zaman önce Poti–Batum bölgesinde görülür.",
          "İstavrit de kışlak alanlarında yoğun sürüler oluşturur; bu yüzden Türkiye'de çoğunlukla kışın avlanır. Kömürcü kaya balıkları kışın sığlıkları terk ederek 50–60 m derinliğe iner.",
        ],
      },
      {
        heading: "Zargana sezonu ne zaman?",
        image: "garfish",
        paragraphs: [
          "[Zargana](belone-belone) güneydoğu Karadeniz'de soğuk mevsim balığıdır. Rize açıklarında yapılan bir çalışma, zargana avcılığının yazın tamamen bittiğini gösterdi: mayıs–temmuz aylarında kıyıda neredeyse hiç zargana yoktu.",
          "Aynı çalışmada zargana mayıstan eylüle kadar yumurtladı. Gürcistan'da zargana 32 cm'den itibaren alıkonabilir.",
        ],
      },
      {
        heading: "İlkbaharda ne gelir?",
        paragraphs: [
          "İlkbaharda [lüfer](pomatomus-saltatrix) ve palamut beslenmek ve yumurtlamak için Marmara Denizi'nden Karadeniz'e girer. Hamsi sezonu, hamsi kuzeye giderken nisan ortasında sona erer.",
          "[Karadeniz kalkanı](scophthalmus-maeoticus) nisan–haziran arasında yumurtlamak için derin sulardan 20 m'den sığ kıyı sularına geçer. Kalkan avı 1 Mayıs–1 Temmuz arasında yasaktır; bu haftalarda yakalanan kalkan bırakılmalıdır.",
          "[Çipura](sparus-aurata) ilkbaharda sık sık kıyı lagünlerine ve nehir ağızlarına girer. Son on yılda Gürcistan kıyısında nadir bir balıktan olağan bir balığa dönüştü.",
        ],
      },
      {
        heading: "Yazın kıyıda ne vardır?",
        image: "mullet",
        paragraphs: [
          "[Altınbaş kefal](chelon-auratus) kıştan sonra sığ kıyı lagünlerinde beslenir ve ekim sonuna kadar orada kalır; haziran–ağustosta açık denizde yumurtlar. Lüfer Karadeniz'de yumurtlar; zirve temmuz ve ağustosun ilk yarısındadır.",
          "[Levrek](dicentrarchus-labrax) yazın kıyı sularına ve nehir ağızlarına girer, soğuk havada açık denize çıkar; Gürcistan'da Kintrişi ağzında kaydedilmiştir. [Kömürcü kaya balığı](neogobius-melanostomus) ilkbahardan sonbahara lagünlerde ve acı kıyı sularında 20 m'ye kadar yaşar ve nisandan eylüle kadar yumurtlar.",
        ],
      },
      {
        heading: "Sonbaharda ne değişir?",
        paragraphs: [
          "Sonbahar sonunda palamut kışlamak için Marmara ve Ege'ye döner, lüfer de kışın onu izler. Aynı zamanda zargana kıyıya geri gelir ve kasım sonunda ilk hamsi sürüleri Gürcistan'a ulaşır.",
        ],
      },
      {
        heading: "Hangi balık tüm yıl kıyıda kalır?",
        paragraphs: [
          "[Barbunya](mullus-barbatus) güneydoğu Karadeniz'de neredeyse yerleşiktir: çoğunlukla Batum yakınlarında yaşar ve yalnızca yerel hareketler yapar. Mayıstan ağustosa kadar yumurtlar. Barbunya; hamsi, çaça, mezgit ve mahmuzlu camgözle birlikte Gürcistan sularının beş başlıca ticari balığından biridir.",
        ],
      },
      {
        heading: "Uskumru neden Gürcistan açıklarında nadirdir?",
        paragraphs: [
          "Karadeniz [uskumrusu](scomber-scombrus) Marmara Denizi'nde yumurtlar ve çoğunlukla Boğaz'da ve Bulgaristan açıklarında avlanır. Anadolu ve Kafkasya kıyılarında avı önemsiz ve düzensizdi.",
        ],
      },
      {
        heading: "Hangi boydaki balıkları alıkoyabilirsiniz?",
        paragraphs: ["Alıkonan her balık asgari boyuna ulaşmalıdır."],
        table: {
          headers: ["Balık", "Asgari boy"],
          rows: [
            ["Hamsi", "7 cm"],
            ["Uskumru", "15 cm"],
            ["Kefalgiller", "20 cm"],
            ["Lüfer", "22 cm"],
            ["Palamut", "25 cm"],
            ["Zargana", "32 cm"],
            ["Kalkan", "35 cm"],
          ],
        },
      },
      {
        heading: "Hangi yasaklar geçerli ve nelere dikkat etmelisiniz?",
        paragraphs: [
          "Mersin balıkları yılın hiçbir döneminde alıkonamaz.",
          "Kuralların tamamı: [Gürcistan'da balıkçılık kuralları](/fish/tevzaobis-tsesebi).",
          "Kıyıdaki dip takımları ve ağlar trakonya ve iskorpit gibi zehirli dikenli balıkları da çıkarır. Onlara nasıl davranılacağı: [Karadeniz'in zehirli balıkları](/fish/shxamiani-tevzebi).",
        ],
      },
    ],
    summary:
      "Gürcistan kıyısında kış hamsi sezonudur (kasım ortasından nisan ortasına, ilk sürüler Poti–Batum'da); zargana ise sonbahardan ilkbahara tutulur. Lüfer ve palamut ilkbaharda gelir, sonbahar sonunda ve kışın ayrılır. Altınbaş kefal ilkbahardan ekime kadar kıyıda beslenir. Barbunya tüm yıl Batum yakınlarında kalır. Kalkan 1 Mayıs–1 Temmuz arasında yasaktır.",
    title:
      "Karadeniz balık takvimi: Gürcistan açıklarında her mevsim ne tutulur",
  },
};

const SOURCES: readonly GuideArticleSource[] = [
  {
    name: "Chashchin 1996 — The Black Sea populations of anchovy (Scientia Marina 60, Suppl. 2)",
    supports: {
      en: "Black Sea anchovy winters near the Georgian coast; the first schools appear in the south-eastern sea at the end of November or the first week of December, always first in the Poti–Batumi region.",
      ka: "შავი ზღვის ქაფშია საქართველოს სანაპიროსთან იზამთრებს; პირველი გუნდები ნოემბრის ბოლოს ან დეკემბრის პირველ კვირაში ჩნდება, ყოველთვის ჯერ ფოთი–ბათუმის მონაკვეთზე.",
      ru: "Черноморская хамса зимует у берегов Грузии; первые косяки появляются в конце ноября или в первую неделю декабря, всегда сначала в районе Поти–Батуми.",
      tr: "Karadeniz hamsisi Gürcistan kıyısında kışlar; ilk sürüler kasım sonunda veya aralığın ilk haftasında, her zaman önce Poti–Batum bölgesinde görülür.",
    },
    url: "https://web.archive.org/web/2020/http://scimar.icm.csic.es/scimar/pdf/60/sm60s2219.pdf",
  },
  {
    name: "FAO — Fishery Country Profile: Georgia (2005)",
    supports: {
      en: "Wintering off the Anatolian and Georgian coasts sheltered by the Caucasus, water not below 6 °C; the five main commercial species (anchovy, sprat, whiting, spiny dogfish, red mullet).",
      ka: "გამოზამთრება ანატოლიისა და საქართველოს სანაპიროებთან, რომლებსაც კავკასიონი იცავს, წყალი 6 °C-ზე ქვემოთ არ ცივდება; ხუთი მთავარი სარეწაო სახეობა (ქაფშია, ქარსალა, მერლანგი, კატრანი, ხონთქარა).",
      ru: "Зимовка у анатолийского и грузинского побережий под защитой Кавказа, вода не ниже 6 °C; пять главных промысловых видов (хамса, шпрот, мерланг, катран, барабуля).",
      tr: "Kafkasların koruduğu Anadolu ve Gürcistan kıyılarında kışlama, su 6 °C'nin altına düşmez; beş başlıca ticari tür (hamsi, çaça, mezgit, mahmuzlu camgöz, barbunya).",
    },
    url: "https://www.fao.org/fishery/docs/DOCUMENT/fcp/en/FI_CP_GE.pdf",
  },
  {
    name: "FAO (Gaerke & Moth-Poulsen 2011) — Fisheries and aquaculture in Georgia",
    supports: {
      en: "The anchovy season runs from mid-November to mid-April.",
      ka: "ქაფშიის სეზონი ნოემბრის შუა რიცხვებიდან აპრილის შუა რიცხვებამდე გრძელდება.",
      ru: "Сезон хамсы длится с середины ноября до середины апреля.",
      tr: "Hamsi sezonu kasım ortasından nisan ortasına kadar sürer.",
    },
    url: "https://www.fao.org/fishery/docs/DOCUMENT/sec/CACFish/publications/report_georgia_fish_en.pdf",
  },
  {
    name: "FAO GFCM Studies and Reviews No. 68 (Prodanov et al. 1997) — Horse mackerel",
    supports: {
      en: "Horse mackerel forms dense concentrations on its wintering grounds and is caught mainly in winter in Turkey.",
      ka: "სტავრიდა გამოსაზამთრებელ ადგილებზე მჭიდრო გუნდებს ქმნის და თურქეთში ძირითადად ზამთარში იჭირება.",
      ru: "Ставрида образует плотные скопления на зимовальных местах и в Турции ловится в основном зимой.",
      tr: "İstavrit kışlak alanlarında yoğun sürüler oluşturur ve Türkiye'de çoğunlukla kışın avlanır.",
    },
    url: "https://www.fao.org/docrep/pdf/006/W5020E/W5020E09.pdf",
  },
  {
    name: "FAO GFCM Studies and Reviews No. 68 (Prodanov et al. 1997) — Mackerel",
    supports: {
      en: "Black Sea mackerel spawns in the Sea of Marmara, is fished in the Bosphorus and off Bulgaria, and landings along the Anatolian and Caucasian coasts were insignificant and irregular.",
      ka: "შავი ზღვის სკუმბრია მარმარილოს ზღვაში ქვირითობს, იჭირება ბოსფორსა და ბულგარეთთან, ანატოლიისა და კავკასიის სანაპიროებთან კი ჭერა უმნიშვნელო და არარეგულარული იყო.",
      ru: "Черноморская скумбрия нерестится в Мраморном море, ловится в Босфоре и у Болгарии, а у анатолийского и кавказского побережий уловы были незначительными и нерегулярными.",
      tr: "Karadeniz uskumrusu Marmara'da yumurtlar, Boğaz ve Bulgaristan açıklarında avlanır; Anadolu ve Kafkasya kıyılarında av önemsiz ve düzensizdi.",
    },
    url: "https://www.fao.org/docrep/pdf/006/W5020E/W5020E12.pdf",
  },
  {
    name: "FAO GFCM Studies and Reviews No. 68 (Prodanov et al. 1997) — Bonito",
    supports: {
      en: "Bonito enters the Black Sea in spring to feed and spawn and turns back in late autumn to winter in the Marmara and Aegean Seas.",
      ka: "პელამიდა გაზაფხულზე გამოსაკვებად და გასამრავლებლად შავ ზღვაში შემოდის და გვიან შემოდგომაზე მარმარილოსა და ეგეოსის ზღვებში გამოსაზამთრებლად ბრუნდება.",
      ru: "Пеламида весной заходит в Чёрное море на нагул и нерест и поздней осенью уходит зимовать в Мраморное и Эгейское моря.",
      tr: "Palamut ilkbaharda beslenmek ve yumurtlamak için Karadeniz'e girer, sonbahar sonunda kışlamak için Marmara ve Ege'ye döner.",
    },
    url: "https://www.fao.org/docrep/pdf/006/W5020E/W5020E13.pdf",
  },
  {
    name: "FAO GFCM Studies and Reviews No. 68 (Prodanov et al. 1997) — Bluefish",
    supports: {
      en: "Bluefish enters the Black Sea in spring to feed and spawn, returns to the Sea of Marmara in winter; spawning peaks in July and the first half of August.",
      ka: "ლუფარი გაზაფხულზე შავ ზღვაში შემოდის, ზამთარში მარმარილოს ზღვაში ბრუნდება; ქვირითობის პიკი ივლისსა და აგვისტოს პირველ ნახევარზე მოდის.",
      ru: "Луфарь весной заходит в Чёрное море, зимой возвращается в Мраморное; пик нереста в июле и первой половине августа.",
      tr: "Lüfer ilkbaharda Karadeniz'e girer, kışın Marmara'ya döner; yumurtlama zirvesi temmuz ve ağustosun ilk yarısındadır.",
    },
    url: "https://www.fao.org/docrep/pdf/006/W5020E/W5020E14.pdf",
  },
  {
    name: "FAO GFCM Studies and Reviews No. 68 (Prodanov et al. 1997) — Golden grey mullet",
    supports: {
      en: "Golden grey mullet spawns in the Black Sea in June–August and feeds in near-shore lagoons after winter until the end of October.",
      ka: "ოქროსფერი კეფალი შავ ზღვაში ივნის–აგვისტოში ქვირითობს და ზამთრის შემდეგ სანაპირო ლაგუნებში ოქტომბრის ბოლომდე იკვებება.",
      ru: "Сингиль нерестится в Чёрном море в июне–августе и после зимовки нагуливается в прибрежных лиманах до конца октября.",
      tr: "Altınbaş kefal Karadeniz'de haziran–ağustosta yumurtlar ve kıştan sonra ekim sonuna kadar kıyı lagünlerinde beslenir.",
    },
    url: "https://www.fao.org/docrep/pdf/006/W5020E/W5020E16.pdf",
  },
  {
    name: "FAO GFCM Studies and Reviews No. 68 (Prodanov et al. 1997) — Red mullet",
    supports: {
      en: "Red mullet is sedentary, lives mainly in the south-eastern Black Sea (Batumi) and makes only local migrations.",
      ka: "ხონთქარა ბინადარია, ძირითადად შავი ზღვის სამხრეთ-აღმოსავლეთით (ბათუმთან) ცხოვრობს და მხოლოდ ადგილობრივად მიგრირებს.",
      ru: "Барабуля оседлая, живёт в основном на юго-востоке Чёрного моря (Батуми) и совершает лишь местные миграции.",
      tr: "Barbunya yerleşiktir, çoğunlukla güneydoğu Karadeniz'de (Batum) yaşar ve yalnızca yerel göçler yapar.",
    },
    url: "https://www.fao.org/docrep/pdf/006/W5020E/W5020E21.pdf",
  },
  {
    name: "Şahin, Emanet & Ceylan 2024 — Reproduction of red mullet in the Black Sea (J. Anatolian Env. Anim. Sci.)",
    supports: {
      en: "Red mullet spawns from May to August in the Black Sea.",
      ka: "ხონთქარა შავ ზღვაში მაისიდან აგვისტომდე ქვირითობს.",
      ru: "Барабуля нерестится в Чёрном море с мая по август.",
      tr: "Barbunya Karadeniz'de mayıstan ağustosa kadar yumurtlar.",
    },
    url: "https://doi.org/10.35229/jaes.1443094",
  },
  {
    name: "Bilgin, Taşçı & Bal 2014 — Garfish off Rize, south-eastern Black Sea (Turk. J. Fish. Aquat. Sci. 14)",
    supports: {
      en: "Garfish spawns from May to September; in May–July garfish was absent and the fishery ended in summer.",
      ka: "სარღანი მაისიდან სექტემბრამდე ქვირითობს; მაის–ივლისში სარღანი არ იყო და ჭერა ზაფხულში წყდებოდა.",
      ru: "Сарган нерестится с мая по сентябрь; в мае–июле саргана не было, и промысел летом прекращался.",
      tr: "Zargana mayıstan eylüle yumurtlar; mayıs–temmuzda zargana yoktu ve av yazın sona erdi.",
    },
    url: "https://doi.org/10.4194/1303-2712-v14_3_04",
  },
  {
    name: "Yoseda et al. 2012 — Black Sea turbot off Trabzon (Yunus Araştırma Bülteni)",
    supports: {
      en: "Turbot moves from deeper water into shallow coastal water under 20 m to spawn from April to June.",
      ka: "კალკანი აპრილიდან ივნისამდე გასამრავლებლად ღრმა წყლიდან 20 მ-ზე თხელ სანაპირო წყალში გადმოდის.",
      ru: "Калкан с апреля по июнь для нереста переходит из глубины на прибрежное мелководье менее 20 м.",
      tr: "Kalkan nisan–haziran arasında yumurtlamak için derinden 20 m'den sığ kıyı sularına geçer.",
    },
    url: "https://dergipark.org.tr/en/download/article-file/204249",
  },
  {
    name: "Varshanidze et al. 2022 — Marine fish of the Georgian coast (Transylv. Rev. Syst. Ecol. Res. 24/2)",
    supports: {
      en: "Gilthead seabream has gone from a rarely found to a usual species along the Georgian coast in the last decade.",
      ka: "ოქროსფერი კარჩხანა ბოლო ათწლეულში საქართველოს სანაპიროსთან იშვიათი სახეობიდან ჩვეულებრივად იქცა.",
      ru: "Дорада за последнее десятилетие у берегов Грузии перешла из редких видов в обычные.",
      tr: "Çipura son on yılda Gürcistan kıyısında nadir türden olağan türe geçti.",
    },
    url: "https://doi.org/10.2478/trser-2022-0013",
  },
  {
    name: "FishBase — Sparus aurata (gilthead seabream)",
    supports: {
      en: "In spring it often occurs in brackish coastal lagoons and estuaries.",
      ka: "გაზაფხულზე ხშირად გვხვდება მლაშე სანაპირო ლაგუნებსა და შესართავებში.",
      ru: "Весной часто встречается в солоноватых прибрежных лагунах и эстуариях.",
      tr: "İlkbaharda sık sık acı kıyı lagünlerinde ve haliçlerde bulunur.",
    },
    url: "https://www.fishbase.se/summary/Sparus-aurata.html",
  },
  {
    name: "FishBase — Dicentrarchus labrax (European seabass)",
    supports: {
      en: "Enters coastal waters and river mouths in summer and migrates offshore in colder weather.",
      ka: "ზაფხულში სანაპირო წყლებსა და შესართავებში შედის, ცივ ამინდში ღია ზღვაში გადის.",
      ru: "Летом заходит в прибрежные воды и устья рек, в холода уходит в открытое море.",
      tr: "Yazın kıyı sularına ve nehir ağızlarına girer, soğuk havada açık denize göç eder.",
    },
    url: "https://www.fishbase.se/summary/Dicentrarchus-labrax.html",
  },
  {
    name: "FishBase — Dicentrarchus labrax, country record (Kintrishi river mouth)",
    supports: {
      en: "Recorded near the Black Sea coast at the mouth of the Kintrishi River.",
      ka: "აღრიცხულია შავი ზღვის სანაპიროსთან, კინტრიშის შესართავთან.",
      ru: "Отмечен у черноморского побережья в устье реки Кинтриши.",
      tr: "Karadeniz kıyısında Kintrişi Nehri ağzında kaydedilmiştir.",
    },
    url: "https://www.fishbase.se/Country/CountrySpeciesSummary.php?c_code=643&id=63",
  },
  {
    name: "IUCN Global Invasive Species Database — Neogobius melanostomus (round goby)",
    supports: {
      en: "In the Black Sea from spring to autumn it lives in lagoons and brackish coastal water to 20 m and moves to 50–60 m in winter.",
      ka: "შავ ზღვაში გაზაფხულიდან შემოდგომამდე ლაგუნებსა და მლაშე სანაპირო წყალში, 20 მ-მდე ცხოვრობს, ზამთარში კი 50–60 მ-ზე ჩადის.",
      ru: "В Чёрном море с весны до осени живёт в лагунах и солоноватой прибрежной воде до 20 м, зимой уходит на 50–60 м.",
      tr: "Karadeniz'de ilkbahardan sonbahara lagünlerde ve acı kıyı sularında 20 m'ye kadar yaşar, kışın 50–60 m'ye iner.",
    },
    url: "https://www.iucngisd.org/gisd/species.php?sc=657",
  },
  {
    name: "FishBase — Neogobius melanostomus (round goby)",
    supports: {
      en: "Spawning season from April to September.",
      ka: "ქვირითობის სეზონი აპრილიდან სექტემბრამდე.",
      ru: "Сезон нереста с апреля по сентябрь.",
      tr: "Yumurtlama mevsimi nisandan eylüle kadar.",
    },
    url: "https://www.fishbase.se/summary/Neogobius-melanostomus.html",
  },
  {
    name: "Government of Georgia Resolution №423 — Technical Regulation on Fishing and Protection of Fish Stocks",
    supports: {
      en: "The turbot ban from 1 May to 1 July, the year-round sturgeon ban and the minimum lengths of anchovy, mackerel, mullets, bluefish, bonito, garfish and turbot.",
      ka: "კალკანის აკრძალვა 1 მაისიდან 1 ივლისამდე, ზუთხისებრთა მთელი წლის აკრძალვა და ქაფშიის, სკუმბრიის, კეფალისებრთა, ლუფარის, პელამიდის, სარღანისა და კალკანის მინიმალური სიგრძე.",
      ru: "Запрет на калкана с 1 мая по 1 июля, круглогодичный запрет на осетровых и минимальная длина хамсы, скумбрии, кефалевых, луфаря, пеламиды, саргана и калкана.",
      tr: "1 Mayıs–1 Temmuz kalkan yasağı, mersin balıklarının yıl boyu yasağı ve hamsi, uskumru, kefalgiller, lüfer, palamut, zargana ve kalkanın asgari boyları.",
    },
    url: "https://matsne.gov.ge/ka/document/view/2187155",
  },
];

export const FISHING_CALENDAR = defineGuideArticle({
  copy: COPY,
  hero: {
    alt: {
      en: "Anglers fishing from a concrete pier on the sea at sunset, wooded hills along the coast — illustrative image",
      ka: "მეთევზეები მზის ჩასვლისას ზღვაზე ბეტონის ნავმისადგომიდან თევზაობენ, სანაპიროს გასწვრივ ტყიანი გორები — ილუსტრაციული გამოსახულება",
      ru: "Рыболовы на бетонном пирсе у моря на закате, вдоль берега лесистые холмы — иллюстративное изображение",
      tr: "Gün batımında denizde beton bir iskeleden balık tutan balıkçılar, kıyı boyunca ormanlık tepeler — temsili görsel",
    },
    height: 941,
    src: "https://cdn.reptiles.ge/images/guides/fishing-calendar-hero.jpg",
    width: 1672,
  },
  id: "fishing-calendar",
  images: {
    garfish: {
      alt: {
        en: "Wet hands holding a slender silver garfish with a long needle-like beak on a pebble beach, a spinning rod beside — illustrative image",
        ka: "სველი ხელები კენჭოვან სანაპიროზე წვრილ, ვერცხლისფერ, გრძელნისკარტა სარღანს იჭერს, გვერდით სპინინგი — ილუსტრაციული გამოსახულება",
        ru: "Мокрые руки держат тонкого серебристого саргана с длинным клювом на галечном пляже, рядом спиннинг — иллюстративное изображение",
        tr: "Çakıllı bir plajda ıslak eller uzun gagalı ince gümüş bir zarganayı tutuyor, yanında spin oltası — temsili görsel",
      },
      height: 941,
      src: "https://cdn.reptiles.ge/images/guides/fishing-calendar-garfish.jpg",
      width: 1672,
    },
    mullet: {
      alt: {
        en: "A school of grey mullets in clear shallow water at a river mouth by the sea, a float rod resting on a stone — illustrative image",
        ka: "კეფალების გუნდი ზღვასთან, მდინარის შესართავის გამჭვირვალე არაღრმა წყალში, ქვაზე ტივტივიანი ანკესი დევს — ილუსტრაციული გამოსახულება",
        ru: "Стая кефали в прозрачной мелкой воде в устье реки у моря, на камне лежит поплавочная удочка — иллюстративное изображение",
        tr: "Denize açılan bir nehir ağzının berrak sığ suyunda kefal sürüsü, taşın üzerinde şamandıralı olta — temsili görsel",
      },
      height: 1024,
      src: "https://cdn.reptiles.ge/images/guides/fishing-calendar-mullet.jpg",
      width: 1536,
    },
  },
  messageKey: "fishingCalendar",
  ogImage: "https://cdn.reptiles.ge/og/images/guides/fishing-calendar.jpg",
  parentHub: "fish",
  pathname: "/fish/tevzaobis-kalendari",
  relatedGuideIds: ["fishing-rules", "venomous-fish"],
  search: {
    icon: "guide",
    keywords: [
      "თევზაობის კალენდარი",
      "შავი ზღვის თევზაობა",
      "ქაფშიის სეზონი",
      "სარღანის სეზონი",
      "რა იჭირება ზღვაში",
      "თევზაობა ბათუმში",
      "tevzaobis kalendari",
      "Black Sea fishing calendar",
      "fishing in Batumi",
      "anchovy season Georgia",
      "календарь рыбалки Черное море",
      "рыбалка в Батуми",
      "Karadeniz balık takvimi",
      "hamsi sezonu",
    ],
    rank: 5,
    subtitle: {
      en: "Anchovy, garfish, bluefish, bonito, mullet and turbot by season",
      ka: "ქაფშია, სარღანი, ლუფარი, პელამიდა, კეფალი და კალკანი სეზონების მიხედვით",
      ru: "Хамса, сарган, луфарь, пеламида, кефаль и калкан по сезонам",
      tr: "Mevsimlere göre hamsi, zargana, lüfer, palamut, kefal ve kalkan",
    },
    title: {
      en: "Black Sea fishing calendar",
      ka: "შავი ზღვის თევზაობის კალენდარი",
      ru: "Календарь рыбалки на Чёрном море",
      tr: "Karadeniz balık takvimi",
    },
  },
  sources: SOURCES,
});
