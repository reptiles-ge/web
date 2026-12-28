import type { AppLocale } from "@/i18n/routing";

import {
  defineGuideArticle,
  type GuideArticleCopy,
  type GuideArticleSource,
} from "@/data/guideArticleTypes";

type ImageKey = "measure" | "release";

const COPY: Record<AppLocale, GuideArticleCopy<ImageKey>> = {
  en: {
    description:
      "Fishing rules in Georgia: no licence for amateur angling, which gear is allowed, minimum fish sizes, protected species, turbot and trout bans, and fines.",
    faq: [
      {
        answer:
          "No. Amateur and sport fishing in common-use waters, the Black Sea included, is unlicensed and free. A private pond or fish farm sets its own permission and fee.",
        question: "Do I need a document to go fishing?",
      },
      {
        answer:
          "The Regulation limits hooks, not rods: at sea up to 12 hooks with lures or 6 with bait per angler, in inland waters 6 and 3. A double hook counts as two, a treble as three.",
        question: "How many rods can I use?",
      },
      {
        answer:
          "The Technical Regulation sets no daily bag limit for amateur fishing. Minimum sizes and protected-species bans still apply to every fish you keep.",
        question: "Is there a daily catch limit?",
      },
      {
        answer:
          "Yes, without scuba or other breathing apparatus. Spearfishing marine mammals is prohibited.",
        question: "Is spearfishing allowed?",
      },
      {
        answer:
          "Release it into the water at once, even if it is dead or injured. Keeping a sturgeon means a 3,000 GEL fine and confiscation of the catch and gear.",
        question: "What if a sturgeon takes my bait?",
      },
      {
        answer:
          "Call the hotline of the Department of Environmental Supervision on 153, or write to info@des.gov.ge.",
        question: "Where do I report electrofishing or poaching?",
      },
    ],
    intro:
      "Amateur fishing in Georgia needs no licence, but it has rules: which gear may be used, the minimum length of a fish you keep, which species may not be caught at all, and what a breach costs. The rules below follow the Technical Regulation on fishing and the Code of Administrative Offences as of December 2026.",
    metaTitle: "Fishing rules in Georgia: licence, sizes, bans, fines",
    sections: [
      {
        heading: "Do you need a licence for amateur fishing?",
        paragraphs: [
          "No. Amateur and sport fishing is unlicensed fishing with hand rods of any kind, cast nets, scoop nets and hand nets, as well as spearfishing without scuba. Anyone may fish this way for personal use in all common-use waters, including the Black Sea, without a fee.",
          "Two exceptions apply. On a special water-use object, such as a private pond or fish farm, fishing needs the owner's permission and the fee the owner sets. In protected areas, fishing is allowed only where the area's management plan or temporary rules allow it, and only in the zones they name.",
        ],
      },
      {
        heading: "What gear can amateurs use?",
        list: {
          items: [
            "Hand rods of any system: float, bottom or spinning.",
            "At sea, no more than 12 hooks per angler with lures or 6 with bait; in rivers and lakes, no more than 6 and 3. A double hook counts as two, a treble as three.",
            "One amateur net per angler: a scoop or hand net (up to 1.2 m in diameter if round, otherwise up to 1.2 m in both length and width) or a cast net up to 4.5 m in diameter. All nets must have a mesh size of at least 20 mm.",
            "Spearfishing without scuba or other breathing apparatus.",
          ],
        },
        paragraphs: [
          "The Regulation sets no limit on the number of rods, only on hooks. Set gear may not be left unattended, and double or treble hooks may not be used without a lure.",
        ],
      },
      {
        heading: "What is banned for everyone?",
        paragraphs: [
          "Fishing with explosives, poison, electric current or electrofishing devices and firearms is prohibited, as is damming or draining a water body to catch fish. Amateurs may not use gill nets in inland waters.",
          "Fishing with electricity, explosives or poison is a crime under Article 300 of the Criminal Code, punishable by 320–400 hours of community service or 2–4 years in prison.",
        ],
      },
      {
        heading: "What are the minimum fish sizes?",
        image: "measure",
        paragraphs: [
          "Length is measured from the tip of the snout, with the mouth closed, to the base of the tail fin; for anchovy the tail fin is included. A smaller fish must go back into the water.",
          "The minimum sizes do not apply to perch in the Khrami (Tsalka) reservoir, to perch and pike in the Shaori reservoir, or to crucian carp and stone moroko anywhere in Georgia.",
        ],
        table: {
          headers: ["Fish", "Minimum length", "Water"],
          rows: [
            ["European anchovy", "7 cm", "Sea"],
            ["Horse mackerel", "10 cm", "Sea"],
            ["Gobies", "11 cm", "Sea"],
            ["Atlantic mackerel", "15 cm", "Sea"],
            ["Grey mullets", "20 cm", "Sea"],
            ["Bluefish", "22 cm", "Sea"],
            ["Atlantic bonito", "25 cm", "Sea"],
            ["Garfish", "32 cm", "Sea"],
            ["Black Sea turbot", "35 cm", "Sea"],
            ["River khramulya", "22 cm", "Fresh water"],
            ["Freshwater bream", "26 cm", "Fresh water"],
            ["Common carp", "32 cm", "Fresh water"],
            ["Pike", "32 cm", "Fresh water"],
            ["Pikeperch", "38 cm", "Fresh water"],
            ["Wels catfish", "50 cm", "Fresh water"],
            ["Any other fish", "20 cm", "Sea and fresh water"],
          ],
        },
      },
      {
        heading: "Which fish may not be caught at all?",
        image: "release",
        list: {
          items: [
            "All sturgeons, such as the [Russian sturgeon](acipenser-gueldenstaedtii) and the [starry sturgeon](acipenser-stellatus), all year.",
            "The [Black Sea trout](salmo-labrax) and river and lake trout, all year.",
            "Fish and crustaceans on the Red List of Georgia, all year.",
            "Dolphins and other marine mammals, all year.",
            "The [Black Sea turbot](scophthalmus-maeoticus), from 1 May to 1 July.",
          ],
        },
        paragraphs: [
          "The ban covers amateur and sport fishing and bycatch as well. A protected fish that ends up on a hook or in a net must be released into its habitat immediately.",
        ],
      },
      {
        heading: "Can you fish for trout?",
        paragraphs: [
          "Only as recreational fishing, where the fish is released and never taken out of its environment. Recreational fishing for Red List trout is banned from 1 October to 1 January.",
          "Recreational fishing has its own requirements: no natural bait, only single hooks without a barb, the fish is handled only with wet hands and revived in the water before release.",
        ],
      },
      {
        heading: "Are there closed seasons for amateurs?",
        paragraphs: [
          "The Technical Regulation lists closures by water body: the Black Sea from 1 May to 1 July, many inland waters from 1 May to 31 August, and sturgeon and salmon rivers such as the Chorokhi, Rioni and Enguri with their mouths all year. The same paragraph states that these closures do not apply to amateur and sport fishing.",
          "The species bans still apply to amateurs in those periods, including the turbot ban from 1 May to 1 July and the year-round trout and sturgeon bans. The Government may move closure dates by up to 15 days, so check before a trip to a river with sturgeon or trout.",
        ],
      },
      {
        heading: "What special rules apply at sea and at river mouths?",
        paragraphs: [
          "In sturgeon and salmon rivers, at their mouths and within 300 m around a mouth, hooks larger than No. 8 (a gap over 8 mm) and double or treble hooks are prohibited. This applies at the mouths of the Chorokhi, Rioni, Supsa, Kintrishi, Chakvistskali and Enguri, among others.",
          "At sea the minimum sizes cover the common catch of anglers: [anchovy](engraulis-encrasicolus) 7 cm, [bluefish](pomatomus-saltatrix) 22 cm and [garfish](belone-belone) 32 cm.",
        ],
      },
      {
        heading: "What are the fines?",
        list: {
          items: [
            "Breaking fishing rules with amateur or sport gear: 120 GEL and confiscation of the catch.",
            "The same breach repeated: 300 GEL and confiscation of the gear and catch.",
            "Illegally taking a fish on the Red List of Georgia: 3,000 GEL and confiscation of the catch, gear and boat.",
            "Fishing with electricity, explosives or poison: a criminal offence, 2–4 years in prison or community service.",
          ],
        },
        paragraphs: [
          "Fines are set in Article 86 of the Code of Administrative Offences. Older figures such as 50–200 GEL no longer apply.",
        ],
      },
      {
        heading: "Where do you report a violation?",
        paragraphs: [
          "Report electrofishing, poison, nets in closed areas or the sale of protected fish to the Department of Environmental Supervision: hotline 153, email info@des.gov.ge.",
        ],
      },
    ],
    summary:
      "Amateur fishing in Georgia's common waters and the Black Sea needs no licence or fee. Use rods, one small net or spearfishing without scuba; respect the hook limits and minimum sizes. Sturgeons, trout, Red List fish and marine mammals may not be caught, turbot not from 1 May to 1 July; release them at once. A breach costs 120 GEL, a Red List fish 3,000 GEL. Report poaching on 153.",
    title: "Fishing rules in Georgia: licence, minimum sizes, bans and fines",
  },
  ka: {
    description:
      "საქართველოში სამოყვარულო თევზაობისთვის ლიცენზია არ გჭირდებათ. რამდენი ნემსკავის გამოყენება შეიძლება, რა ზომის თევზის დატოვება და რა ჯარიმები მოქმედებს?",
    faq: [
      {
        answer:
          "არა. საერთო სარგებლობის წყალსატევებში, მათ შორის შავ ზღვაში, სამოყვარულო და სპორტული თევზაობა უფასოა და ლიცენზია არ გჭირდებათ. კერძო ტბორში ან თევზსაშენ მეურნეობაში მფლობელის ნებართვა დაგჭირდებათ. საფასურსაც მფლობელი ადგენს.",
        question: "თევზაობისთვის ლიცენზია მჭირდება?",
      },
      {
        answer:
          "ზღვაში ერთ მეთევზეს თვითსატყუარით 12-მდე ნემსკავის გამოყენება შეუძლია, სატყუარით კი 6-მდე. მდინარეებსა და ტბებში თვითსატყუარით 6-მდე ნემსკავია დაშვებული, სატყუარით კი 3-მდე. ყველა ჩაგებული ანკესის ნემსკავები ერთად ითვლება. ორეული ნემსკავი ორად ითვლება, სამეული კი სამად. ორივეს გამოყენება მხოლოდ თვითსატყუარით შეიძლება.",
        question: "რამდენი ნემსკავის გამოყენება შეიძლება?",
      },
      {
        answer:
          "სამოყვარულო თევზაობისთვის ტექნიკური რეგლამენტი დღიურ ზღვარს არ ადგენს. თითოეული თევზის დატოვებამდე გაითვალისწინეთ მისი მინიმალური ზომა და ისიც, ხომ არ არის ამ სახეობის ჭერა აკრძალული.",
        question: "დღეში რამდენი თევზის დაჭერა შეიძლება?",
      },
      {
        answer:
          "შეიძლება, ოღონდ აკვალანგისა და სხვა ავტონომიური სასუნთქი მოწყობილობის გარეშე. ზღვის ძუძუმწოვრებზე წყალქვეშა ნადირობა აკრძალულია.",
        question: "შეიძლება წყალქვეშა ნადირობა?",
      },
      {
        answer:
          "ზუთხი მაშინვე დააბრუნეთ წყალში, თუნდაც დაზიანებული ჩანდეს. მისი დატოვებისთვის ჯარიმა 3000 ლარია. ამას ემატება დაჭერილი თევზის, სათევზაო იარაღისა და ნავის კონფისკაცია.",
        question: "რა ვქნა, თუ ანკესზე ზუთხი წამოეგო?",
      },
      {
        answer:
          "დარეკეთ გარემოსდაცვითი ზედამხედველობის დეპარტამენტის ცხელ ხაზზე 153 ან მისწერეთ მისამართზე info@des.gov.ge.",
        question: "ვის შევატყობინო, თუ ვინმე დენით თევზაობს?",
      },
    ],
    intro:
      "საქართველოში სამოყვარულო და სპორტული თევზაობისთვის ლიცენზია არ გჭირდებათ. საერთო სარგებლობის წყალსატევებში, მათ შორის შავ ზღვაში, პირადი მოხმარებისთვის თევზაობა უფასოა. თევზის დატოვება მის სახეობაზე, ზომასა და სეზონზეა დამოკიდებული. წესები მოცემულია თევზჭერის ტექნიკური რეგლამენტისა და საქართველოს ადმინისტრაციულ სამართალდარღვევათა კოდექსის მიხედვით, 2026 წლის დეკემბრის მდგომარეობით.",
    metaTitle: "თევზაობის წესები საქართველოში: ზომები, აკრძალვები, ჯარიმები",
    sections: [
      {
        heading: "სად შეიძლება თევზაობა ნებართვის გარეშე?",
        paragraphs: [
          "საერთო სარგებლობის ყველა წყალსატევში სამოყვარულო და სპორტული თევზაობა ნებისმიერ მსურველს შეუძლია. ამაში შედის ნებისმიერი სისტემის ხელის ანკესით, სასროლი ბადით, ხოლიხითა და ჩოგანბადით თევზაობა, აგრეთვე წყალქვეშა ნადირობა აკვალანგის გარეშე.",
          "კერძო ტბორში, თევზსაშენ მეურნეობაში ან სპეციალური წყალსარგებლობის სხვა ობიექტზე მფლობელის ნებართვა დაგჭირდებათ. თევზაობის საფასურსაც მფლობელი ადგენს.",
          "დაცულ ტერიტორიაზე თევზაობა მხოლოდ მაშინ შეიძლება, თუ ამას ტერიტორიის მენეჯმენტის გეგმა ან დროებითი წესები უშვებს. თევზაობა მხოლოდ ამ დოკუმენტებით განსაზღვრულ ზონებშია ნებადართული.",
        ],
      },
      {
        heading: "რამდენი ანკესისა და ნემსკავის გამოყენება შეიძლება?",
        paragraphs: [
          "ანკესების რაოდენობა შეზღუდული არ არის. ყველა ჩაგებული ანკესის ნემსკავები ერთად ითვლება.",
          "შეგიძლიათ ითევზაოთ ტივტივიანი ანკესით, ფსკერულით ან სპინინგით. ორეული ნემსკავი ორად ითვლება, სამეული კი სამად. მათი გამოყენება თვითსატყუარის გარეშე აკრძალულია.",
          "ჩაგებული ანკესი ან სხვა სათევზაო იარაღი უყურადღებოდ არ დატოვოთ.",
          "ერთ მეთევზეზე ნემსკავების დასაშვები რაოდენობა დამოკიდებულია იმაზე, სად და რით თევზაობთ.",
        ],
        table: {
          headers: ["სად თევზაობთ", "თვითსატყუარით", "სატყუარით"],
          rows: [
            ["ზღვაში", "12-მდე", "6-მდე"],
            ["მდინარეებსა და ტბებში", "6-მდე", "3-მდე"],
          ],
        },
      },
      {
        heading: "რა ბადით შეიძლება თევზაობა და რა ხერხებია აკრძალული?",
        paragraphs: [
          "ერთ მეთევზეს მხოლოდ ერთი სამოყვარულო ბადის გამოყენება შეუძლია.",
          "თუ ხოლიხი ან ჩოგანბადე სფერული ფორმისაა, მისი დიამეტრი 1,2 მ-ს არ უნდა აღემატებოდეს. სხვა ფორმის შემთხვევაში არც სიგრძე და არც სიგანე არ უნდა აღემატებოდეს 1,2 მ-ს.",
          "სასროლი ბადის დიამეტრი 4,5 მ-ს არ უნდა აღემატებოდეს.",
          "სამივე სახის ბადის თვლის ზომა სულ მცირე 20 მმ უნდა იყოს.",
          "შიდა წყლებში მოყვარულ მეთევზეებს სახლართი ბადის გამოყენება ეკრძალებათ.",
          "ყველას ეკრძალება თევზაობა ელექტროდენით, თევზჭერის ელექტროიარაღით, ასაფეთქებელი ან მომწამლავი ნივთიერებებითა და ცეცხლსასროლი იარაღით. თევზის დასაჭერად წყალსატევის გადაღობვა ან დაშრობაც აკრძალულია.",
        ],
      },
      {
        heading: "რა ზომის თევზის დატოვება შეიძლება?",
        image: "measure",
        paragraphs: [
          "მინიმალური სიგრძე თევზის სახეობაზეა დამოკიდებული. თუ დაჭერილი თევზი დადგენილ ზომაზე პატარაა, წყალში უნდა დააბრუნოთ.",
          "თევზს პირი დაუხურეთ და სიგრძე დინგის წვეროდან კუდის ფარფლის დასაწყისამდე გაზომეთ. გამონაკლისია [ქაფშია](engraulis-encrasicolus). მის სიგრძეში კუდის ფარფლიც ითვლება.",
          "ზოგჯერ მნიშვნელობა აქვს იმასაც, სად დაიჭირეთ თევზი. ხრამის (წალკის) წყალსაცავში მინიმალური ზომა ქორჭილაზე არ ვრცელდება, შაორის წყალსაცავში კი ეს შეზღუდვა არც ქორჭილას ეხება და არც ქარიყლაპიას.",
          "კარჩხანასა და ფსევდორასბორაზე მინიმალური ზომა საქართველოს არცერთ წყალსატევში არ მოქმედებს.",
        ],
        table: {
          headers: ["თევზი", "მინიმალური სიგრძე", "წყალი"],
          rows: [
            ["ქაფშია", "7 სმ", "ზღვა"],
            ["სტავრიდა", "10 სმ", "ზღვა"],
            ["ღორჯოსებრნი", "11 სმ", "ზღვა"],
            ["სკუმბრია", "15 სმ", "ზღვა"],
            ["კეფალისებრნი", "20 სმ", "ზღვა"],
            ["ლუფარი", "22 სმ", "ზღვა"],
            ["პელამიდა", "25 სმ", "ზღვა"],
            ["სარღანი", "32 სმ", "ზღვა"],
            ["კამბალა-კალკანი", "35 სმ", "ზღვა"],
            ["მდინარის ხრამული", "22 სმ", "მტკნარი წყალი"],
            ["კაპარჭინა", "26 სმ", "მტკნარი წყალი"],
            ["კობრი", "32 სმ", "მტკნარი წყალი"],
            ["ქარიყლაპია (წერი)", "32 სმ", "მტკნარი წყალი"],
            ["ფარგა", "38 სმ", "მტკნარი წყალი"],
            ["ლოქო (ღლავი)", "50 სმ", "მტკნარი წყალი"],
            ["ყველა სხვა თევზი", "20 სმ", "ზღვა და მტკნარი წყალი"],
          ],
        },
      },
      {
        heading: "რომელი თევზი უნდა გაუშვათ დაუყოვნებლივ?",
        image: "release",
        list: {
          items: [
            "ყველა ზუთხისებრის, მათ შორის [რუსული ზუთხისა](acipenser-gueldenstaedtii) და [ტარაღანასი](acipenser-stellatus).",
            "[შავი ზღვის კალმახის](salmo-labrax), აგრეთვე მდინარისა და ტბის კალმახის.",
            "საქართველოს „წითელ ნუსხაში“ შეტანილი თევზებისა და კიბოსნაირების.",
            "დელფინებისა და ზღვის სხვა ძუძუმწოვრების.",
          ],
        },
        paragraphs: [
          "თუ დაცული სახეობის თევზი ანკესზე წამოეგო ან ბადეში მოხვდა, დაუყოვნებლივ დააბრუნეთ წყალში. ეს წესი სამოყვარულო და სპორტულ თევზაობაზეც ვრცელდება და მაშინაც მოქმედებს, როცა სხვა თევზზე თევზაობისას დაცული სახეობა შემთხვევით დაიჭირეთ. ასეთ ჭერილს თანჭერილი ეწოდება.",
          "[კამბალა-კალკანის](scophthalmus-maeoticus) ჭერა 1 მაისიდან 1 ივლისამდე აკრძალულია. ამ პერიოდში ის წყალში უნდა დააბრუნოთ, თუნდაც მისი სიგრძე 35 სმ-ს აღემატებოდეს.",
          "მთელი წლის განმავლობაში აკრძალულია ჩამოთვლილი ცხოველების მოპოვება.",
        ],
      },
      {
        heading: "შეიძლება კალმახზე თევზაობა?",
        list: {
          items: [
            "ბუნებრივი სატყუარა არ გამოიყენოთ.",
            "გამოიყენეთ მხოლოდ უწვერო ერთეული ნემსკავი.",
            "თევზს მხოლოდ სველი ხელით შეეხეთ.",
            "გაშვებამდე თევზი წყალში გამოაცოცხლეთ.",
          ],
        },
        paragraphs: [
          "კალმახზე მხოლოდ რეკრეაციული თევზაობაა ნებადართული. ეს ნიშნავს, რომ დაჭერილი თევზი ისევ წყალში უნდა გაუშვათ. მისი დატოვება არ შეიძლება.",
          "1 ოქტომბრიდან 1 იანვრამდე საქართველოს „წითელ ნუსხაში“ შეტანილ კალმახზე რეკრეაციული თევზაობაც აკრძალულია.",
          "რეკრეაციული თევზაობისას შემდეგი წესები უნდა დაიცვათ.",
        ],
      },
      {
        heading: "ვრცელდება თუ არა სეზონური აკრძალვები მოყვარულებზე?",
        paragraphs: [
          "ტექნიკური რეგლამენტით ცალკეული წყალსატევებისთვის დადგენილი აკრძალვის ვადები სამოყვარულო და სპორტულ თევზაობაზე არ ვრცელდება. ცალკეული სახეობების ჭერის აკრძალვა კი მოყვარულებისთვისაც ძალაში რჩება.",
          "შავ ზღვაში ზოგადი აკრძალვა 1 მაისიდან 1 ივლისამდე მოქმედებს. ამ პერიოდშიც შეგიძლიათ ზღვაში სამოყვარულოდ ითევზაოთ, თუმცა კამბალა-კალკანის ჭერა აკრძალულია. ზუთხისა და კალმახის დატოვება მთელი წლის განმავლობაში იკრძალება.",
          "ბევრ შიდა წყალსატევში ზოგადი აკრძალვა 1 მაისიდან 31 აგვისტომდე მოქმედებს. საზუთხე და საორაგულე მდინარეებსა და მათ შესართავებში ეს აკრძალვა მთელი წელი ძალაშია. ასეთ მდინარეებს შორისაა ჭოროხი, რიონი და ენგური.",
          "მთავრობას აკრძალვის ვადების 15 დღით გადაწევა შეუძლია. ამიტომ საზუთხე ან საკალმახე მდინარეზე სათევზაოდ წასვლამდე მოქმედი წესები გადაამოწმეთ.",
        ],
      },
      {
        heading: "რა წესები მოქმედებს ზღვაში და მდინარის შესართავთან?",
        paragraphs: [
          "საზუთხე და საორაგულე მდინარეებში, მათ შესართავებსა და შესართავების ირგვლივ 300 მეტრზე აკრძალულია №8-ზე მსხვილი, ანუ 8 მმ-ზე მეტი სიგანის ნემსკავის გამოყენება. აკრძალულია ორეული და სამეული ნემსკავებიც.",
          "ეს შეზღუდვა მოქმედებს, მაგალითად, ჭოროხის, რიონის, სუფსის, კინტრიშის, ჩაქვისწყლისა და ენგურის შესართავებთან.",
          "ზღვაში თევზაობისას მინიმალური ზომებიც გაითვალისწინეთ. [ლუფარის](pomatomus-saltatrix) დატოვება შეგიძლიათ, თუ მისი სიგრძე სულ მცირე 22 სმ-ია, [სარღანისა](belone-belone) კი 32 სმ-დან.",
        ],
      },
      {
        heading: "რა ჯარიმაა თევზაობის წესების დარღვევისთვის?",
        paragraphs: [
          "სამოყვარულო ან სპორტული სათევზაო იარაღით თევზაობის წესების დარღვევისთვის ჯარიმა 120 ლარია. ჯარიმებს საქართველოს ადმინისტრაციულ სამართალდარღვევათა კოდექსის 86-ე მუხლი განსაზღვრავს. ძველი ოდენობები, მათ შორის 50–200 ლარი, აღარ მოქმედებს.",
          "ელექტროდენით, თევზჭერის ელექტროიარაღით, ასაფეთქებელი ან მომწამლავი ნივთიერებით უკანონო თევზჭერა სისხლის სამართლის დანაშაულია. საქართველოს სისხლის სამართლის კოდექსის 300-ე მუხლის მიხედვით, ასეთი თევზჭერა ისჯება 320–400 საათი საზოგადოებისთვის სასარგებლო შრომით ან 2–4 წლით თავისუფლების აღკვეთით.",
        ],
        table: {
          headers: ["დარღვევა", "ჯარიმა", "რას ჩამოგართმევენ"],
          rows: [
            [
              "სამოყვარულო ან სპორტული სათევზაო იარაღით თევზაობის წესების დარღვევა",
              "120 ლარი",
              "დაჭერილ თევზს",
            ],
            [
              "იმავე დარღვევის განმეორებით ჩადენა",
              "300 ლარი",
              "სათევზაო იარაღსა და დაჭერილ თევზს",
            ],
            [
              "საქართველოს „წითელ ნუსხაში“ შეტანილი თევზის უკანონოდ მოპოვება",
              "3000 ლარი",
              "დაჭერილ თევზს, სათევზაო იარაღსა და ნავს",
            ],
          ],
        },
      },
      {
        heading: "ვის შევატყობინო ბრაკონიერობის შესახებ?",
        list: { items: ["ცხელი ხაზი 153", "ელფოსტა info@des.gov.ge"] },
        paragraphs: [
          "თუ შეამჩნიეთ, რომ ვინმე ელექტროდენით ან საწამლავით თევზაობს, აკრძალულ ადგილას ბადე აქვს ჩაგებული ან დაცული სახეობის თევზს ყიდის, შეატყობინეთ გარემოსდაცვითი ზედამხედველობის დეპარტამენტს.",
        ],
      },
    ],
    summary:
      "საერთო სარგებლობის წყალსატევებში სამოყვარულო თევზაობა უფასოა და ლიცენზია არ გჭირდებათ. გაითვალისწინეთ ნემსკავების საერთო რაოდენობა და თევზის მინიმალური ზომა. ზუთხი და კალმახი წყალში დააბრუნეთ. 1 მაისიდან 1 ივლისამდე კამბალა-კალკანიც დაუყოვნებლივ უნდა გაუშვათ. ბრაკონიერობის შესახებ დარეკეთ ნომერზე 153.",
    title:
      "თევზაობის წესები საქართველოში: ლიცენზია, მინიმალური ზომა, აკრძალვები და ჯარიმები",
  },
  ru: {
    description:
      "Правила рыбалки в Грузии: лицензия любителям не нужна. Какие снасти разрешены, минимальные размеры рыбы, охраняемые виды, запреты и штрафы.",
    faq: [
      {
        answer:
          "Нет. Любительский и спортивный лов в водоёмах общего пользования, включая Чёрное море, не лицензируется и бесплатен. В частном пруду или рыбном хозяйстве разрешение и плату устанавливает владелец.",
        question: "Нужен ли документ для рыбалки?",
      },
      {
        answer:
          "Регламент ограничивает не удочки, а крючки: в море на одного рыболова до 12 крючков с искусственной приманкой или до 6 с наживкой, во внутренних водах 6 и 3. Двойник считается за два крючка, тройник — за три.",
        question: "Сколько удочек можно использовать?",
      },
      {
        answer:
          "Технический регламент не устанавливает дневную норму вылова для любителей. Но к каждой оставленной рыбе применяются минимальный размер и запрет на охраняемые виды.",
        question: "Есть ли дневная норма вылова?",
      },
      {
        answer:
          "Да, без акваланга и другого автономного дыхательного аппарата. Подводная охота на морских млекопитающих запрещена.",
        question: "Разрешена ли подводная охота?",
      },
      {
        answer:
          "Сразу отпустите его в воду, даже если он выглядит повреждённым. За осетра полагается штраф 3000 лари с конфискацией улова и снастей.",
        question: "Что делать, если на крючок попался осётр?",
      },
      {
        answer:
          "Позвоните на горячую линию Департамента экологического надзора 153 или напишите на info@des.gov.ge.",
        question: "Куда сообщить о ловле током или браконьерстве?",
      },
    ],
    intro:
      "Любительской рыбалке в Грузии лицензия не нужна, но у неё есть правила: какими снастями можно ловить, рыбу какой длины можно оставить, какие виды ловить нельзя вовсе и чем грозит нарушение. Правила изложены по Техническому регламенту о рыболовстве и Кодексу об административных правонарушениях на декабрь 2026 года.",
    metaTitle: "Правила рыбалки в Грузии: размеры, запреты, штрафы",
    sections: [
      {
        heading: "Нужна ли лицензия для любительской рыбалки?",
        paragraphs: [
          "Нет. Любительский и спортивный лов не лицензируется: это ловля ручными удочками любой системы, накидной сетью, подъёмником и сачком, а также подводная охота без акваланга. Так может ловить каждый для личного потребления во всех водоёмах общего пользования, включая Чёрное море, без платы.",
          "Есть два исключения. На объектах специального водопользования, например в частном пруду или рыбном хозяйстве, нужны разрешение владельца и установленная им плата. На охраняемых территориях ловить можно только там, где это допускают план управления или временные правила, и только в указанных ими зонах.",
        ],
      },
      {
        heading: "Какими снастями можно ловить любителям?",
        list: {
          items: [
            "Ручными удочками любой системы: поплавочной, донной или спиннингом.",
            "В море на одного рыболова не больше 12 крючков с искусственной приманкой или 6 с наживкой; в реках и озёрах не больше 6 и 3. Двойник считается за два крючка, тройник — за три.",
            "Одна любительская сеть на рыболова: подъёмник или сачок (у круглых диаметр до 1,2 м, у остальных длина и ширина не более 1,2 м каждая) либо накидная сеть диаметром до 4,5 м. Для всех сетей размер ячеи не менее 20 мм.",
            "Подводная охота без акваланга и другого автономного дыхательного аппарата.",
          ],
        },
        paragraphs: [
          "Регламент не ограничивает число удочек, только крючков. Установленные снасти нельзя оставлять без присмотра, а двойники и тройники нельзя использовать без искусственной приманки.",
        ],
      },
      {
        heading: "Что запрещено всем?",
        paragraphs: [
          "Запрещена ловля взрывчаткой, ядами, электротоком или электроудочками и огнестрельным оружием, а также перегораживание или осушение водоёма ради рыбы. Любителям нельзя ставить жаберные сети во внутренних водах.",
          "Незаконная ловля электротоком, взрывчатыми или ядовитыми веществами — преступление по статье 300 Уголовного кодекса; наказание — 320–400 часов общественно полезных работ или от 2 до 4 лет лишения свободы.",
        ],
      },
      {
        heading: "Какой минимальный размер рыбы?",
        image: "measure",
        paragraphs: [
          "Длина измеряется от кончика рыла при закрытом рте до основания хвостового плавника, у хамсы — с хвостовым плавником. Рыбу меньше этого размера нужно вернуть в воду.",
          "Минимальный размер не действует для окуня в Храмском (Цалкском) водохранилище, для окуня и щуки в Шаорском водохранилище, а для карася и амурского чебачка — во всех водоёмах Грузии.",
        ],
        table: {
          headers: ["Рыба", "Минимальная длина", "Вода"],
          rows: [
            ["Хамса", "7 см", "Море"],
            ["Ставрида", "10 см", "Море"],
            ["Бычковые", "11 см", "Море"],
            ["Скумбрия", "15 см", "Море"],
            ["Кефалевые", "20 см", "Море"],
            ["Луфарь", "22 см", "Море"],
            ["Пеламида", "25 см", "Море"],
            ["Сарган", "32 см", "Море"],
            ["Черноморский калкан", "35 см", "Море"],
            ["Речная храмуля", "22 см", "Пресная вода"],
            ["Лещ", "26 см", "Пресная вода"],
            ["Сазан (карп)", "32 см", "Пресная вода"],
            ["Щука", "32 см", "Пресная вода"],
            ["Судак", "38 см", "Пресная вода"],
            ["Сом", "50 см", "Пресная вода"],
            ["Любая другая рыба", "20 см", "Море и пресная вода"],
          ],
        },
      },
      {
        heading: "Каких рыб ловить нельзя вовсе?",
        image: "release",
        list: {
          items: [
            "Всех осетровых, например [русского осетра](acipenser-gueldenstaedtii) и [севрюгу](acipenser-stellatus), круглый год.",
            "[Черноморскую кумжу](salmo-labrax), а также речную и озёрную форель, круглый год.",
            "Рыб и ракообразных из Красного списка Грузии, круглый год.",
            "Дельфинов и других морских млекопитающих, круглый год.",
            "[Черноморского калкана](scophthalmus-maeoticus) с 1 мая по 1 июля.",
          ],
        },
        paragraphs: [
          "Запрет распространяется на любительский и спортивный лов и на прилов. Охраняемую рыбу, попавшую на крючок или в сеть, нужно немедленно отпустить в среду обитания.",
        ],
      },
      {
        heading: "Можно ли ловить форель?",
        paragraphs: [
          "Только в форме рекреационного лова, когда рыбу отпускают и не изымают из среды. Рекреационный лов форели из Красного списка запрещён с 1 октября по 1 января.",
          "У рекреационного лова свои требования: без натуральной наживки, только одинарные крючки без бородки, рыбу берут только мокрыми руками и перед выпуском приводят в чувство в воде.",
        ],
      },
      {
        heading: "Есть ли запретные сроки для любителей?",
        paragraphs: [
          "Технический регламент перечисляет запреты по водоёмам: Чёрное море с 1 мая по 1 июля, многие внутренние водоёмы с 1 мая по 31 августа, осетровые и лососевые реки, например Чорохи, Риони и Ингури, с устьями — круглый год. В том же пункте сказано, что эти запреты не распространяются на любительский и спортивный лов.",
          "Видовые запреты действуют на любителей и в эти периоды, в том числе запрет на калкана с 1 мая по 1 июля и круглогодичный запрет на форель и осетровых. Правительство может сдвигать сроки запретов до 15 дней, поэтому перед поездкой на осетровую или форелевую реку уточните правила.",
        ],
      },
      {
        heading: "Какие правила действуют в море и у устьев рек?",
        paragraphs: [
          "В осетровых и лососевых реках, в их устьях и в радиусе 300 м от устья запрещены крючки крупнее №8 (раствор больше 8 мм), а также двойники и тройники. Это действует, например, у устьев Чорохи, Риони, Супсы, Кинтриши, Чаквисцкали и Ингури.",
          "В море минимальные размеры касаются и обычного улова рыболовов: [хамса](engraulis-encrasicolus) 7 см, [луфарь](pomatomus-saltatrix) 22 см, [сарган](belone-belone) 32 см.",
        ],
      },
      {
        heading: "Какие штрафы?",
        list: {
          items: [
            "Нарушение правил рыболовства любительскими или спортивными снастями: 120 лари и конфискация улова.",
            "То же нарушение повторно: 300 лари, конфискация снастей и улова.",
            "Незаконная добыча рыбы из Красного списка Грузии: 3000 лари, конфискация улова, снастей и лодки.",
            "Ловля электротоком, взрывчатыми или ядовитыми веществами: преступление, от 2 до 4 лет лишения свободы или общественные работы.",
          ],
        },
        paragraphs: [
          "Штрафы установлены статьёй 86 Кодекса об административных правонарушениях. Старые суммы вроде 50–200 лари больше не действуют.",
        ],
      },
      {
        heading: "Куда сообщить о нарушении?",
        paragraphs: [
          "О ловле током или ядом, сетях в запретных местах или продаже охраняемой рыбы сообщайте в Департамент экологического надзора: горячая линия 153, почта info@des.gov.ge.",
        ],
      },
    ],
    summary:
      "Любительской рыбалке в водоёмах общего пользования и в Чёрном море не нужны лицензия и плата. Ловите удочками, одной небольшой сетью или подводной охотой без акваланга; соблюдайте лимит крючков и минимальные размеры. Осетровых, форель, рыб из Красного списка и морских млекопитающих ловить нельзя, калкана — с 1 мая по 1 июля; отпускайте их сразу. Нарушение стоит 120 лари, рыба из Красного списка — 3000 лари. О браконьерстве сообщайте на 153.",
    title:
      "Правила рыбалки в Грузии: лицензия, минимальные размеры, запреты и штрафы",
  },
  tr: {
    description:
      "Gürcistan'da balıkçılık kuralları: amatör balıkçılık için lisans gerekmez. İzin verilen takımlar, asgari boylar, korunan türler, yasaklar ve cezalar.",
    faq: [
      {
        answer:
          "Hayır. Karadeniz dahil ortak kullanımdaki sularda amatör ve sportif balıkçılık lisanssız ve ücretsizdir. Özel bir göl veya balık çiftliğinde izni ve ücreti sahibi belirler.",
        question: "Balık tutmak için bir belge gerekir mi?",
      },
      {
        answer:
          "Yönetmelik oltaları değil iğneleri sınırlar: denizde balıkçı başına suni yemle en fazla 12, doğal yemle en fazla 6 iğne; iç sularda 6 ve 3. Çift iğne iki, üçlü iğne üç sayılır.",
        question: "Kaç olta kullanılabilir?",
      },
      {
        answer:
          "Teknik Yönetmelik amatör balıkçılık için günlük av limiti koymaz. Ancak tutulan her balık için asgari boy ve korunan tür yasakları geçerlidir.",
        question: "Günlük av limiti var mı?",
      },
      {
        answer:
          "Evet, tüp veya başka bir solunum cihazı olmadan. Deniz memelilerinin zıpkınla avlanması yasaktır.",
        question: "Zıpkınla avcılık serbest mi?",
      },
      {
        answer:
          "Yaralı görünse bile hemen suya bırakın. Mersin balığını alıkoymanın cezası 3000 lari ile av ve takımlara el konulmasıdır.",
        question: "Oltaya mersin balığı takılırsa ne yapmalı?",
      },
      {
        answer:
          "Çevre Denetim Dairesi'nin 153 numaralı yardım hattını arayın veya info@des.gov.ge adresine yazın.",
        question: "Elektrikle avcılık veya kaçak avcılık nereye bildirilir?",
      },
    ],
    intro:
      "Gürcistan'da amatör balıkçılık lisans gerektirmez, ancak kuralları vardır: hangi takımların kullanılabileceği, hangi boydaki balığın alıkonabileceği, hangi türlerin hiç tutulamayacağı ve ihlalin cezası. Kurallar, Aralık 2026 itibarıyla balıkçılık Teknik Yönetmeliği ve İdari Suçlar Kanunu'na göre verilmiştir.",
    metaTitle: "Gürcistan'da balıkçılık kuralları: boylar, yasaklar, cezalar",
    sections: [
      {
        heading: "Amatör balıkçılık için lisans gerekir mi?",
        paragraphs: [
          "Hayır. Amatör ve sportif balıkçılık lisanssızdır: her sistemden el oltası, serpme ağ, kepçe ve el ağıyla balık tutmak ve tüpsüz zıpkınla avcılık bu kapsamdadır. Herkes kişisel tüketim için Karadeniz dahil ortak kullanımdaki tüm sularda ücretsiz olarak bu şekilde balık tutabilir.",
          "İki istisna vardır. Özel su kullanım alanlarında, örneğin özel bir gölde veya balık çiftliğinde, sahibinin izni ve belirlediği ücret gerekir. Korunan alanlarda balık tutmak yalnızca yönetim planının veya geçici kuralların izin verdiği yerlerde ve belirledikleri bölgelerde serbesttir.",
        ],
      },
      {
        heading: "Amatörler hangi takımları kullanabilir?",
        list: {
          items: [
            "Her sistemden el oltası: şamandıralı, dip oltası veya spin.",
            "Denizde balıkçı başına suni yemle 12'den, doğal yemle 6'dan fazla iğne kullanılamaz; nehir ve göllerde 6 ve 3. Çift iğne iki, üçlü iğne üç sayılır.",
            "Balıkçı başına bir amatör ağ: kepçe veya el ağı (yuvarlaksa çapı, diğer şekillerde hem uzunluğu hem genişliği en fazla 1,2 m) ya da çapı en fazla 4,5 m olan serpme ağ. Tüm ağlarda göz açıklığı en az 20 mm olmalıdır.",
            "Tüp veya başka bir solunum cihazı olmadan zıpkınla avcılık.",
          ],
        },
        paragraphs: [
          "Yönetmelik olta sayısını değil, yalnızca iğne sayısını sınırlar. Kurulan takımlar başıboş bırakılamaz; çift ve üçlü iğneler suni yem olmadan kullanılamaz.",
        ],
      },
      {
        heading: "Herkes için neler yasaktır?",
        paragraphs: [
          "Patlayıcı, zehir, elektrik akımı veya elektrikli av aletleri ve ateşli silahla balık avlamak, ayrıca balık tutmak için su kütlesini kapatmak veya kurutmak yasaktır. Amatörler iç sularda galsama ağı kullanamaz.",
          "Elektrik akımı, patlayıcı veya zehirli maddelerle yasa dışı balıkçılık Ceza Kanunu'nun 300. maddesine göre suçtur; cezası 320–400 saat kamu yararına çalışma veya 2–4 yıl hapistir.",
        ],
      },
      {
        heading: "Balıkların asgari boyu nedir?",
        image: "measure",
        paragraphs: [
          "Boy, ağız kapalıyken burun ucundan kuyruk yüzgecinin başlangıcına kadar ölçülür; hamside kuyruk yüzgeci dahildir. Bundan küçük balık suya geri bırakılmalıdır.",
          "Asgari boy kuralı Hrami (Tsalka) barajındaki tatlı su levreğine, Şaori barajındaki tatlı su levreği ve turnaya, Gürcistan'ın tüm sularında ise havuz balığı ve çakıl balığına uygulanmaz.",
        ],
        table: {
          headers: ["Balık", "Asgari boy", "Su"],
          rows: [
            ["Hamsi", "7 cm", "Deniz"],
            ["İstavrit", "10 cm", "Deniz"],
            ["Kayabalıkları", "11 cm", "Deniz"],
            ["Uskumru", "15 cm", "Deniz"],
            ["Kefalgiller", "20 cm", "Deniz"],
            ["Lüfer", "22 cm", "Deniz"],
            ["Palamut", "25 cm", "Deniz"],
            ["Zargana", "32 cm", "Deniz"],
            ["Karadeniz kalkanı", "35 cm", "Deniz"],
            ["Nehir siraz balığı", "22 cm", "Tatlı su"],
            ["Çapak balığı", "26 cm", "Tatlı su"],
            ["Sazan", "32 cm", "Tatlı su"],
            ["Turna", "32 cm", "Tatlı su"],
            ["Sudak", "38 cm", "Tatlı su"],
            ["Yayın balığı", "50 cm", "Tatlı su"],
            ["Diğer tüm balıklar", "20 cm", "Deniz ve tatlı su"],
          ],
        },
      },
      {
        heading: "Hangi balıklar hiç tutulamaz?",
        image: "release",
        list: {
          items: [
            "Tüm mersin balıkları, örneğin [Rus mersini](acipenser-gueldenstaedtii) ve [yıldızlı mersin](acipenser-stellatus), yıl boyunca.",
            "[Karadeniz alabalığı](salmo-labrax) ile nehir ve göl alabalığı, yıl boyunca.",
            "Gürcistan Kırmızı Listesi'ndeki balıklar ve kabuklular, yıl boyunca.",
            "Yunuslar ve diğer deniz memelileri, yıl boyunca.",
            "[Karadeniz kalkanı](scophthalmus-maeoticus), 1 Mayıs–1 Temmuz arasında.",
          ],
        },
        paragraphs: [
          "Yasak amatör ve sportif balıkçılığı ve yan avı da kapsar. Oltaya veya ağa takılan korunan bir balık hemen yaşam ortamına bırakılmalıdır.",
        ],
      },
      {
        heading: "Alabalık tutulabilir mi?",
        paragraphs: [
          "Yalnızca balığın bırakıldığı ve ortamından alınmadığı rekreasyonel balıkçılık olarak. Kırmızı Listedeki alabalığa rekreasyonel balıkçılık 1 Ekim–1 Ocak arasında yasaktır.",
          "Rekreasyonel balıkçılığın kendi kuralları vardır: doğal yem kullanılmaz, yalnızca dikensiz tekli iğne kullanılır, balığa yalnızca ıslak elle dokunulur ve bırakılmadan önce suda canlandırılır.",
        ],
      },
      {
        heading: "Amatörler için av yasağı dönemleri var mı?",
        paragraphs: [
          "Teknik Yönetmelik yasakları su kütlelerine göre sıralar: Karadeniz 1 Mayıs–1 Temmuz, birçok iç su 1 Mayıs–31 Ağustos, Çoruh, Rioni ve Enguri gibi mersin ve alabalık nehirleri ağızlarıyla birlikte yıl boyunca. Aynı fıkrada bu yasakların amatör ve sportif balıkçılığa uygulanmadığı yazılıdır.",
          "Tür yasakları bu dönemlerde de amatörler için geçerlidir; buna 1 Mayıs–1 Temmuz arasındaki kalkan yasağı ile alabalık ve mersin balıklarının yıl boyu yasağı dahildir. Hükümet yasak tarihlerini 15 güne kadar kaydırabilir; bu yüzden mersin veya alabalık nehrine gitmeden önce kuralları kontrol edin.",
        ],
      },
      {
        heading: "Denizde ve nehir ağızlarında hangi kurallar geçerlidir?",
        paragraphs: [
          "Mersin ve alabalık nehirlerinde, ağızlarında ve ağzın 300 m çevresinde No. 8'den büyük (açıklığı 8 mm'den fazla) iğneler ile çift ve üçlü iğneler yasaktır. Bu kural örneğin Çoruh, Rioni, Supsa, Kintrişi, Çakvistskali ve Enguri ağızlarında geçerlidir.",
          "Denizde asgari boylar balıkçıların olağan avını da kapsar: [hamsi](engraulis-encrasicolus) 7 cm, [lüfer](pomatomus-saltatrix) 22 cm, [zargana](belone-belone) 32 cm.",
        ],
      },
      {
        heading: "Cezalar nelerdir?",
        list: {
          items: [
            "Amatör veya sportif takımla balıkçılık kurallarını ihlal: 120 lari ve avına el konulması.",
            "Aynı ihlalin tekrarı: 300 lari, takım ve ava el konulması.",
            "Gürcistan Kırmızı Listesi'ndeki bir balığı yasa dışı avlamak: 3000 lari, av, takım ve tekneye el konulması.",
            "Elektrik akımı, patlayıcı veya zehirli maddeyle balıkçılık: suç, 2–4 yıl hapis veya kamu yararına çalışma.",
          ],
        },
        paragraphs: [
          "Cezalar İdari Suçlar Kanunu'nun 86. maddesinde belirlenmiştir. 50–200 lari gibi eski tutarlar artık geçerli değildir.",
        ],
      },
      {
        heading: "İhlal nereye bildirilir?",
        paragraphs: [
          "Elektrikle veya zehirle avcılığı, yasak yerlerdeki ağları veya korunan balık satışını Çevre Denetim Dairesi'ne bildirin: yardım hattı 153, e-posta info@des.gov.ge.",
        ],
      },
    ],
    summary:
      "Ortak kullanımdaki sularda ve Karadeniz'de amatör balıkçılık için lisans veya ücret gerekmez. Olta, tek bir küçük ağ veya tüpsüz zıpkın kullanın; iğne sınırına ve asgari boylara uyun. Mersin balıkları, alabalık, Kırmızı Listedeki balıklar ve deniz memelileri tutulamaz, kalkan ise 1 Mayıs–1 Temmuz arasında; onları hemen bırakın. İhlalin cezası 120 lari, Kırmızı Listedeki bir balığın 3000 lari. Kaçak avcılığı 153'e bildirin.",
    title:
      "Gürcistan'da balıkçılık kuralları: lisans, asgari boy, yasaklar ve cezalar",
  },
};

const SOURCES: readonly GuideArticleSource[] = [
  {
    name: "Government of Georgia Resolution №423 (31.12.2013) — Technical Regulation on Fishing and Protection of Fish Stocks, consolidated to Resolution №617 (16.12.2026)",
    supports: {
      en: "Definitions of amateur, sport and recreational fishing (Art. 2), closures by water body and the amateur exemption (Art. 4.3, 4.6), banned methods (Art. 6), measuring length (Art. 9), protected species and immediate release (Art. 5), amateur gear and hook limits, river-mouth hook rules, recreational trout rules and protected areas (Art. 13), minimum sizes and exceptions (Annex 2, Art. 9.3).",
      ka: "სამოყვარულო, სპორტული და რეკრეაციული თევზჭერის განმარტებები (მუხლი 2), აკრძალვები წყალსატევების მიხედვით და მოყვარულების გამონაკლისი (მუხლი 4.3, 4.6), აკრძალული ხერხები (მუხლი 6), სიგრძის გაზომვა (მუხლი 9), დაცული სახეობები და დაუყოვნებლივ გაშვება (მუხლი 5), სამოყვარულო იარაღი და ნემსკავების ლიმიტი, შესართავების წესები, კალმახზე რეკრეაციული თევზჭერა და დაცული ტერიტორიები (მუხლი 13), მინიმალური ზომები და გამონაკლისები (დანართი 2, მუხლი 9.3).",
      ru: "Определения любительского, спортивного и рекреационного лова (ст. 2), запреты по водоёмам и исключение для любителей (ст. 4.3, 4.6), запрещённые способы (ст. 6), измерение длины (ст. 9), охраняемые виды и немедленный выпуск (ст. 5), любительские снасти и лимит крючков, правила у устьев, рекреационный лов форели и охраняемые территории (ст. 13), минимальные размеры и исключения (прил. 2, ст. 9.3).",
      tr: "Amatör, sportif ve rekreasyonel balıkçılık tanımları (md. 2), su kütlesine göre yasaklar ve amatör istisnası (md. 4.3, 4.6), yasak yöntemler (md. 6), boy ölçümü (md. 9), korunan türler ve hemen bırakma (md. 5), amatör takımlar ve iğne sınırı, nehir ağzı kuralları, alabalıkta rekreasyonel balıkçılık ve korunan alanlar (md. 13), asgari boylar ve istisnalar (Ek 2, md. 9.3).",
    },
    url: "https://matsne.gov.ge/ka/document/view/2187155",
  },
  {
    name: "Law of Georgia on Wildlife (№540, 25.12.1996), Article 30",
    supports: {
      en: "Amateur and sport fishing, including spearfishing, as common use for personal consumption in all common-use waters; the owner's permission and fee on special water-use objects; no taking or spearfishing of marine mammals.",
      ka: "სამოყვარულო და სპორტული თევზჭერა, წყალქვეშა ნადირობის ჩათვლით, საერთო სარგებლობის წესით, პირადი მოხმარებისთვის ყველა საერთო წყალსატევში; მფლობელის ნებართვა და საფასური სპეციალურ ობიექტებზე; ზღვის ძუძუმწოვრების მოპოვებისა და მათზე წყალქვეშა ნადირობის აკრძალვა.",
      ru: "Любительский и спортивный лов, включая подводную охоту, в порядке общего пользования для личного потребления во всех водоёмах общего пользования; разрешение и плата владельца на специальных объектах; запрет добычи и подводной охоты на морских млекопитающих.",
      tr: "Zıpkınla avcılık dahil amatör ve sportif balıkçılığın tüm ortak sularda kişisel tüketim için ortak kullanım olarak yapılması; özel alanlarda sahibinin izni ve ücreti; deniz memelilerinin avlanması ve zıpkınla avlanmasının yasaklanması.",
    },
    url: "https://matsne.gov.ge/ka/document/view/33352",
  },
  {
    name: "Code of Administrative Offences of Georgia, Article 86 (consolidated publication 646)",
    supports: {
      en: "Fines: 120 GEL for breaking fishing rules with amateur or sport gear, 300 GEL for a repeat, 3,000 GEL for illegally taking a Red List fish, with confiscation.",
      ka: "ჯარიმები: 120 ლარი სამოყვარულო ან სპორტული იარაღით წესების დარღვევისთვის, 300 ლარი განმეორებისთვის, 3000 ლარი „წითელი ნუსხის“ თევზის უკანონო მოპოვებისთვის, კონფისკაციით.",
      ru: "Штрафы: 120 лари за нарушение правил любительскими или спортивными снастями, 300 лари за повторное, 3000 лари за незаконную добычу рыбы из Красного списка, с конфискацией.",
      tr: "Cezalar: amatör veya sportif takımla kural ihlali için 120 lari, tekrarı için 300 lari, Kırmızı Listedeki balığın yasa dışı avı için 3000 lari, el koyma ile.",
    },
    url: "https://matsne.gov.ge/ka/document/view/28216?publication=646",
  },
  {
    name: "Criminal Code of Georgia, Article 300 — Illegal fishing",
    supports: {
      en: "Illegal fishing with electric current, electric gear, explosives or poison: 320–400 hours of community service or 2–4 years in prison.",
      ka: "ელექტროდენით, ელექტროიარაღით, ასაფეთქებელი ან მომწამლავი ნივთიერებით უკანონო თევზჭერა: 320–400 საათი საზოგადოებისთვის სასარგებლო შრომა ან 2–4 წლით თავისუფლების აღკვეთა.",
      ru: "Незаконный лов электротоком, электроорудиями, взрывчатыми или ядовитыми веществами: 320–400 часов общественных работ или 2–4 года лишения свободы.",
      tr: "Elektrik akımı, elektrikli alet, patlayıcı veya zehirle yasa dışı balıkçılık: 320–400 saat kamu yararına çalışma veya 2–4 yıl hapis.",
    },
    url: "https://matsne.gov.ge/ka/document/view/16426",
  },
  {
    name: "Government of Georgia Resolution №190 (20.02.2014) — Red List of Georgia",
    supports: {
      en: "Sturgeons, the Black Sea trout and river trout are on the Red List of Georgia.",
      ka: "ზუთხისებრნი, შავი ზღვის კალმახი და მდინარის კალმახი საქართველოს „წითელ ნუსხაშია“.",
      ru: "Осетровые, черноморская кумжа и речная форель внесены в Красный список Грузии.",
      tr: "Mersin balıkları, Karadeniz alabalığı ve nehir alabalığı Gürcistan Kırmızı Listesi'ndedir.",
    },
    url: "https://matsne.gov.ge/ka/document/view/2256983",
  },
  {
    name: "Minister of Environment Order №13 (05.05.2016) — Recreational Fishing Instruction",
    supports: {
      en: "Recreational (catch-and-release) fishing follows a separate instruction approved by the Minister.",
      ka: "რეკრეაციული თევზჭერის, ანუ დაჭერა-გაშვების წესებს მინისტრის მიერ დამტკიცებული ცალკე ინსტრუქცია ადგენს.",
      ru: "Рекреационный лов (поймал — отпусти) ведётся по отдельной инструкции, утверждённой министром.",
      tr: "Rekreasyonel (yakala-bırak) balıkçılık, bakanın onayladığı ayrı bir talimata göre yapılır.",
    },
    url: "https://matsne.gov.ge/ka/document/view/3275387",
  },
  {
    name: "Department of Environmental Supervision — Contact",
    supports: {
      en: "The hotline 153 and the email info@des.gov.ge.",
      ka: "ცხელი ხაზი 153 და ელფოსტა info@des.gov.ge.",
      ru: "Горячая линия 153 и почта info@des.gov.ge.",
      tr: "153 yardım hattı ve info@des.gov.ge e-posta adresi.",
    },
    url: "https://des.gov.ge/Ge/Contact",
  },
];

export const FISHING_RULES = defineGuideArticle({
  copy: COPY,
  hero: {
    alt: {
      en: "An angler casting a spinning rod from a grassy riverbank at dawn, mist over the water and mountains behind — illustrative image",
      ka: "მეთევზე გამთენიისას მდინარის ბალახიანი ნაპირიდან სპინინგს ისვრის, წყალზე ნისლია, უკან მთები (ილუსტრაცია)",
      ru: "Рыболов на рассвете забрасывает спиннинг с травянистого берега реки, над водой туман, позади горы — иллюстративное изображение",
      tr: "Şafakta çimenli bir nehir kıyısından spin oltası atan balıkçı, suyun üzerinde sis, arkada dağlar — temsili görsel",
    },
    height: 1024,
    src: "https://cdn.reptiles.ge/images/guides/fishing-rules-hero.jpg",
    width: 1536,
  },
  id: "fishing-rules",
  images: {
    measure: {
      alt: {
        en: "A carp held flat on a fish measuring board with a centimetre scale on a riverbank — illustrative image",
        ka: "კობრი მდინარის ნაპირზე, სანტიმეტრიან საზომ დაფაზე გაშლილი (ილუსტრაცია)",
        ru: "Карп на мерной доске с сантиметровой шкалой на берегу реки — иллюстративное изображение",
        tr: "Nehir kıyısında santimetre cetvelli ölçüm tahtasında tutulan sazan — temsili görsel",
      },
      height: 941,
      src: "https://cdn.reptiles.ge/images/guides/fishing-rules-measure.jpg",
      width: 1672,
    },
    release: {
      alt: {
        en: "Wet hands releasing a spotted trout into a clear, shallow river — illustrative image",
        ka: "სველი ხელები ლაქებიან კალმახს გამჭვირვალე, არაღრმა მდინარეში უშვებს (ილუსტრაცია)",
        ru: "Мокрые руки отпускают пятнистую форель в прозрачную мелкую реку — иллюстративное изображение",
        tr: "Islak eller benekli bir alabalığı berrak, sığ bir nehre bırakıyor — temsili görsel",
      },
      height: 1024,
      src: "https://cdn.reptiles.ge/images/guides/fishing-rules-release.jpg",
      width: 1536,
    },
  },
  messageKey: "fishingRules",
  ogImage: "https://cdn.reptiles.ge/og/images/guides/fishing-rules.jpg",
  parentHub: "fish",
  pathname: "/fish/tevzaobis-tsesebi",
  relatedGuideIds: ["venomous-fish"],
  search: {
    icon: "info",
    keywords: [
      "თევზაობის წესები",
      "თევზჭერის წესები",
      "თევზაობის ლიცენზია",
      "თევზის მინიმალური ზომა",
      "თევზაობის აკრძალვა",
      "თევზაობის ჯარიმა",
      "ქვირითობის აკრძალვა",
      "tevzaobis tsesebi",
      "fishing rules Georgia",
      "fishing licence Georgia",
      "правила рыбалки в Грузии",
      "рыбалка в Грузии лицензия",
      "Gürcistan balıkçılık kuralları",
      "153",
    ],
    rank: 5,
    subtitle: {
      en: "Licence, gear, minimum sizes, protected species and fines",
      ka: "ლიცენზია, იარაღი, მინიმალური ზომები, დაცული სახეობები და ჯარიმები",
      ru: "Лицензия, снасти, минимальные размеры, охраняемые виды и штрафы",
      tr: "Lisans, takımlar, asgari boylar, korunan türler ve cezalar",
    },
    title: {
      en: "Fishing rules in Georgia",
      ka: "თევზაობის წესები საქართველოში",
      ru: "Правила рыбалки в Грузии",
      tr: "Gürcistan'da balıkçılık kuralları",
    },
  },
  sources: SOURCES,
});
