import React from "react"
import DescriptionComponent from "@/common/DescriptionComponent"
import {formatNumber} from "@/common/helpers"
import {Category} from "@/common/types"



const video_data_src_all: Array<Video_data_src_all> = [
  {
    id: 1,
    mvtubeId: 'JmW4Pw6XXqPRVcg',
    title: 'Submission Grappling. Part 1. June, 2010',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc01-submission-grappling-tournament-1-301844',
  },
  {
    id: 2,
    mvtubeId: 'S1zzA3flUeKrKtt',
    title: 'Submission Grappling. Part 2. June, 2010',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc02-submission-grappling-tournament-2-301832'
  },
  {
    id: 3,
    mvtubeId: 'iOxRsL6uO8d52dP',
    title: 'Beach Wrestling. Mixed Tournament. 2010',
    category: 'MIXED WRESTLING',
    patreonId: 'nc03wm-beach-wrestling-mixed-tournament-301818'
  },
  {
    id: 4,
    mvtubeId: 'wDGeP3GNRuHsFH8',
    title: 'Submission Grappling. Christmas Cup 2011',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc04-christmas-cup-2011-tournament-on-301595'
  },
  {
    id: 5,
    mvtubeId: 'oLCqqIRC23PwJfT',
    mvtubeId2: 'm3mBV9sCaMf7sej',
    title: 'Villian vs Tais. Mixed Wrestling. 2011',
    category: 'MIXED WRESTLING',
    patreonId: 'nc05a-villain-vs-tais-mixed-wrestling-1-301564',
    patreonId2: 'nc05b-villain-vs-tais-mixed-wrestling-2-301581'
  },
  {
    id: 6,
    mvtubeId: 'BxxeGAKl2CZ8ZP9',
    title: 'Maria Rylyova vs Tais. Armwrestling and Wrestling',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc06-maria-rylyova-vs-tais-submission-301557'
  },
  {
    id: 7,
    mvtubeId: 'BwmPc6arNpTL6BV',
    title: 'Alex vs Tais. Extreme fight. 2011',
    category: 'MIXED WRESTLING',
    patreonId: 'nc07-alex-vs-tais-extreme-fight-2011-301540',
  },
  {
    id: 8,
    mvtubeId: 'xVPlVJFlkPYP4wy',
    title: 'Women\'s Beach Tournament. Submission Grappling. 2011',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc08-beach-tournament-submission-june-298410'
  },
  {
    id: 9,
    mvtubeId: 'xaGx13rwQbv9csS',
    title: 'MMA tournament “Christmas Cup 2012',
    category: 'MMA',
    patreonId: 'nc09-mma-tournament-christmas-cup-2012-298352'
  },
  {
    id: 10,
    mvtubeId: 'lpiBTJexnhvx3dL',
    title: 'Mixed Wrestling. Best Fights. Part 1. 2011',
    category: 'MIXED WRESTLING',
    patreonId: 'nc10-mixed-wrestling-best-fights-part-1-298291'
  },
  {
    id: 11,
    mvtubeId: '9Ph7IFLV45VQ9Dp',
    title: 'Alex vs Elena. Beach Wrestling. 2011',
    category: 'MIXED WRESTLING',
    patreonId: 'nc11-alex-vs-gladiatriks-mixed-beach-298265'
  },
  {
    id: 12,
    mvtubeId: 'tE6hsv92caOcSkW',
    title: 'Submission Grappling. Tournament. April, 2010',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc12-submission-grappling-tournament-298243'
  },
  {
    id: 13,
    mvtubeId: 'dsB3vypcBjPcfjm',
    title: 'Valentina Perfilyeva vs Nadezhda Akhmerova. Kickboxing. 2011',
    category: "BOXING",
    patreonId: 'nc13-valentina-perfilyeva-vs-nadezhda-298205'
  },
  {
    id: 14,
    mvtubeId: 'Guhl5a5KFy8BUD8',
    mvtubeId2: 'J9PJxQAqwfhjy6b',
    title: 'Two men against one woman. Part 1. 2011',
    category: 'MIXED WRESTLING',
    patreonId: 'nc14-1-two-men-against-one-woman-mixed-1-298161'
  },
  {
    id: 15,
    mvtubeId: 'BCnrtSnoTot9uKU',
    title: 'Two men against one woman. Part 2. 2011',
    category: 'MIXED WRESTLING',
    patreonId: 'nc15-two-men-against-one-woman-mixed-on-298110'
  },
  {
    id: 16,
    mvtubeId: 'ilJpJ7PH36wCVXi',
    title: 'Elena Vasilyeva vs Tais. Submission Grappling. 2011',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc16-elena-vasilyeva-vs-tais-submission-296712'
  },
  {
    id: 17,
    mvtubeId: 'jolQQ3sok6hB1IM',
    title: 'MMA and Submission Grappling. February, 2012',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc17-mma-and-submission-grappling-2012-296635'
  },
  {
    id: 18,
    mvtubeId: 'skbkqx58nbeE3tY',
    title: 'MMA. Kara Teller vs Darya. Balina and Tais. May, 2012',
    category: 'MMA',
    patreonId: 'nc18-mma-kara-teller-vs-darya-balina-and-296597'
  },
  {
    id: 19,
    mvtubeId: 'zbhLbTQU8rBPHkt',
    title: 'Varvara Akulova vs Tais. Submission Grappling. 2012',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc19-varvara-akulova-vs-tais-submission-296544',
  },
  {
    id: 20,
    mvtubeId: 'rKdlRNzBjXHVN7G',
    title: 'MMA. Kara Teller vs Darya. Balina and Tais. May, 2012',
    category: 'MMA',
    patreonId: 'nc20-mma-yulia-fedutenko-vs-kara-teller-296522'
  },
  {
    id: 21,
    mvtubeId: '6WgWdzqptL7TdzB',
    title: 'MMA. Darya Balina vs Olga. July, 2012',
    category: 'MMA',
    patreonId: 'nc21-mma-darya-balina-vs-olga-july-2012-296468'
  },
  {
    id: 22,
    mvtubeId: '1qzm1fE6lhg1etJ',
    title: 'Irina and Elena vs Villian. Mixed Wrestling. 2011',
    category: 'MIXED WRESTLING',
    patreonId: 'nc22-irina-and-elena-vs-villian-mixed-296366'
  },
  {
    id: 23,
    mvtubeId: 'iHhdWJmL3ksC44A',
    title: 'Irina (Vlasta) vs Tais. Submission Grappling. 2011',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc23-irina-vlasta-vs-tais-submission-may-296334'
  },
  {
    id: 24,
    mvtubeId: 'cGGxjsEE5pOVsEV',
    title: 'Lyudmila vs Tais Submission Grappling. 2011',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc24-lyudmila-vs-tais-submission-october-296220'
  },
  {
    id: 25,
    mvtubeId: 'XZLAhi8btK6s3re',
    title: 'Mixed Wrestling. Best Fights. Part 2. 2011',
    category: 'MIXED WRESTLING',
    patreonId: 'nc25-mixed-wrestling-best-fights-part-2-296203'
  },
  {
    id: 26,
    mvtubeId: 'qgrbfwVRKS9iUiv',
    title: 'Female Beach Wrestling. Part 1. June, 2011',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc26-female-beach-wrestling-part-1-june-296112'
  },
  {
    id: 27,
    mvtubeId: 'c76uwqTMH2Mxu34',
    title: 'Female Beach Wrestling Part 2. June, 2011',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc27-female-beach-wrestling-part-2-june-296064'
  },
  {
    id: 28,
    mvtubeId: 'hEvDyleHNUKb8RW',
    title: 'Mixed Wrestling. Best Fights. Part 3. 2011',
    category: 'MIXED WRESTLING',
    patreonId: 'nc28-mixed-wrestling-best-fights-part-3-296037'
  },
  {
    id: 29,
    mvtubeId: 'WTaTEf36HncVNff',
    title: 'Elena Vasilyeva vs Tais. Submission Grappling. 2013',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc29-elena-vasilyeva-vs-tais-submission-296001'
  },
  {
    id: 30,
    mvtubeId: 'uE3jQpQbwdDzukS',
    title: 'Mixed Wrestling. Best Fights. Part 4. 2013',
    category: 'MIXED WRESTLING',
    patreonId: 'nc30-mixed-wrestling-best-fights-part-4-295973'
  },
  {
    id: 31.1,
    mvtubeId: 'OkKPdb44VOmvMse',
    title: 'Mixed Wrestling. Best Fights. Part 5.1. 2013',
    category: 'MIXED WRESTLING',
    patreonId: 'nc31-1-mixed-wrestling-best-fights-part-295438'
  },
  {
    id: 31.2,
    mvtubeId: 'BOyiWQLXapjF65u',
    title: 'Mixed Wrestling. Best Fights. Part 5.2. 2013',
    category: 'MIXED WRESTLING',
    patreonId: 'nc31-2-mixed-wrestling-best-fights-part-295964'
  },
  {
    id: 32,
    mvtubeId: 'ItN8DhZBEtUqrWv',
    title: 'Mixed Wrestling. Artem vs Tais. 2013',
    category: 'MIXED WRESTLING',
    patreonId: 'nc32-mixed-wrestling-artem-vs-tais-2013-295426'
  },
  {
    id: 33,
    mvtubeId: 'TmPOnAcFZzIxPWH',
    title: 'Crossfit tournament. Submission Grappling. 2013',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc33-crossfit-tournament-submission-2013-295417'
  },
  {
    id: 34,
    mvtubeId: 'gGNnONE9i3LdOvp',
    title: 'Mixed Wrestling. Alexander and Villian against Tais. 2013',
    category: 'MIXED WRESTLING',
    patreonId: 'nc34-mixed-wrestling-alexander-and-tais-295404'
  },
  {
    id: 35,
    mvtubeId: 'qwKNYUXzHBIsZCh',
    title: 'Lidiya Oslopovskih vs Tais. Pins matches. 2013',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc35-lidiya-oslopovskih-vs-tais-pins-295364'
  },
  {
    id: 36,
    mvtubeId: 'G3alF1LrMa7cW61',
    title: 'Tournament between beginners. Part 1. Preliminary fights. 2014',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc36-tournament-between-beginners-part-1-295379'
  },
  {
    id: 37,
    mvtubeId: 'ljKAVQAG92rDA5M',
    title: 'Tournament between beginners. Part 2. Final fights. 2014',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc37-tournament-between-beginners-part-2-295319'
  },
  {
    id: 38,
    mvtubeId: 'ZF71BTcGvPIvl6L',
    title: 'Mixed Wrestling Alexander vs Tais. 2014',
    category: 'MIXED WRESTLING',
    patreonId: 'nc38-mixed-wrestling-alexander-against-295273'
  },
  {
    id: 39,
    mvtubeId: '8MAI2sYkVx3i64T',
    title: 'Mixed Wrestling Villian vs Tais. Part 1. 2014',
    category: 'MIXED WRESTLING',
    patreonId: 'nc39-mixed-wrestling-villian-vs-tais-1-295259'
  },
  {
    id: 40,
    mvtubeId: 'p1MlVP8h37XPCSq',
    title: 'Mixed Wrestling Villian vs Tais. Part 2. 2014',
    category: 'MIXED WRESTLING',
    patreonId: 'nc40-mixed-wrestling-villian-vs-tais-2-295238'
  },
  {
    id: 41,
    mvtubeId: 'DSoMSsTobuNrFSo',
    title: 'Mixed Wrestling Elena vs Tais. 2014',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc41-submission-grappling-tournament-1-295210'
  },
  {
    id: 42,
    mvtubeId: 'qOZMmFsPiV23vcO',
    title: 'Mixed Wrestling. Tournament. 2014',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc42-submission-grappling-tournament-2-295188'
  },
  {
    id: 43,
    mvtubeId: 'YUYKjMWFFzmZuhv',
    title: 'Arm wrestling & leg wrestling',
    category: 'FREE',
    downloadUrl: 'https://drive.google.com/file/d/1FWwyz7n3iwti1iC3ZnVeTHjxsoL3w36i',
  },
  {
    id: 44,
    mvtubeId: 'qJ1jjO3G37btOGj',
    title: 'Training Submission Wrestling. November, 2016',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc44-maslenitsa-festival-2016-pins-and-290002'
  },
  {
    id: 45,
    mvtubeId: 'yUPcXalpinNNUg7',
    title: 'Braivs vs Alyona 11.10.2016',
    category: 'MIXED WRESTLING',
    patreonId: 'nc45-braivs-vs-alyona-13-10-2016-294185',
    duration: 15,
  },
  {
    id: 46,
    mvtubeId: 'Q8Z4aHkqpavc6EN',
    title: 'Mixed Wrestling. Training. 2017',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc46-alena-kurmandi-30-03-2017-06-04-294096'
  },
  {
    id: 47,
    mvtubeId: 'Z7PC8DRRlMK4jHq',
    title: 'Women’s Submission Wrestling. Tournament. 2017',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc47-competitions-at-maslenitsa-16-02-294121'
  },
  {
    id: 48,
    mvtubeId: 's7oGefTTJTCjMm8',
    title: 'Training Submission Wrestling. August, 2017',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc48-competitions-spring-2017-294141'
  },
  {
    id: 49,
    mvtubeId: 'vcL4e3z9da8TiLH',
    title: 'Braivs vs Alyona collection 2016-2017',
    category: 'MIXED WRESTLING',
    patreonId: 'nc49-braivs-vs-alyona-collection-2016-293193',
    duration: 56,
  },
  {
    id: 50,
    mvtubeId: 'bZiPRW4dB8LtA4J',
    title: 'Tais vs Braivs collection 2014-2017',
    category: 'MIXED WRESTLING',
    patreonId: 'nc50-braivs-vs-tais-collection-2014-2017-290070',
    duration: 23,
  },
  {
    id: 51,
    mvtubeId: 'm9ekQpiuFFP9N6B',
    title: 'Kara, Darya, Tais. 08.05.2012',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc51-kara-darya-tais-2012-290104',
  },
  {
    id: 52,
    mvtubeId: 'UOmYWuD9Pvel7ta',
    title: 'Braivs vs MMA girl. 06.10.2016',
    category: 'MIXED WRESTLING',
    patreonId: 'nc52-braivs-vs-mma-girl-06-10-2016-290101',
  },
  {
    id: 53,
    mvtubeId: 'Nh5y4CBbeLKiKw9',
    title: 'Tais vs Alexsander. 05.08.2012',
    category: 'MIXED WRESTLING',
    patreonId: 'nc53-tais-vs-alexsander-05-08-2012-290083',
  },
  {
    id: 54,
    mvtubeId: 'TZvI5AwmfANH74Q',
    title: 'Tais vs Alyona collection 2016',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc54-tais-vs-alyona-collection-2016-289972',
  },
  {
    id: 55,
    mvtubeId: 'zYTSL6ERaT7ydXK',
    title: '1 vs 2. Tais vs Kristina & Natasha. Pins. 25.05.2015',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc55-1-vs-2-tais-vs-kristina-natasha-25-289954',
  },
  {
    id: 56,
    mvtubeId: 'ZgUcserUj9QsiOQ',
    title: 'Tais, Braivs, Nastya. 10.02.2014',
    category: 'MIXED WRESTLING',
    patreonId: 'nc56-tais-braivs-nastya-10-02-2014-289942',
  },
  {
    id: 57,
    mvtubeId: '45OQUgWsOidFswn',
    title: 'Tais vs Villian. 16.02.2017',
    category: 'MIXED WRESTLING',
    patreonId: 'nc57-tais-vs-villian-16-02-2017-289868',
  },
  {
    id: 58,
    mvtubeId: 'NJaB4XsYMWpMXKn',
    title: 'Namazon girls vs Newcomers. 2015',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc58-namazon-girls-vs-newcomers-2015-289819',
  },
  {
    id: 59,
    mvtubeId: 'm2KQuzVzOhL1Cvs',
    title: 'Alex vs JudoGirlAmrita',
    category: 'MIXED WRESTLING',
    patreonId: 'nc59-fm-alex-vs-157250136',
    isPost: true,
    duration: 15,
  },
  {
    id: 60,
    mvtubeId: 'dSGfRJktswuPNox',
    title: 'Siya vs Skuf - round 1',
    category: 'MIXED WRESTLING',
    patreonId: 'nc60-fm-siya-vs-157276901',
    isPost: true,
    duration: 30,
  },
  {
    id: 61,
    mvtubeId: 'BceCOJkbbY7z65l',
    title: 'Siya vs Skuf - round 2',
    category: 'MIXED WRESTLING',
    patreonId: 'nc61-fm-siya-vs-157346614',
    isPost: true,
    duration: 19,
  },
  {
    id: 62,
    mvtubeId: 'tJJLhl71bzkCl66',
    title: 'Siya vs Tryapka',
    category: 'MIXED WRESTLING',
    patreonId: 'nc62-siya-vs-157533888',
    isPost: true,
    duration: 21,
  },
  {
    id: 63,
    mvtubeId: 'qKUnt72zLyUTsdr',
    // Source file is 960×720 (4:3); default MvTube shell is ~16:9 and left black bars.
    mvtubeAspectRatio: '4 / 3',
    title: 'Siya vs Skuf - fight 2',
    category: 'MIXED WRESTLING',
    patreonId: 'nc63-siya-vs-2-157655160',
    isPost: true,
    duration: 20,
  },
  {
    id: 64,
    mvtubeId: 'VD3uiI3PuzS5w23',
    title: 'Siya in socks',
    category: 'MIXED WRESTLING',
    patreonId: 'nc64-siya-in-157720494',
    isPost: true,
    duration: 29,
  },
  {
    id: 65,
    mvtubeId: 'S1H3piGl5ICftOh',
    title: 'Aizet vs Alex',
    category: 'MIXED WRESTLING',
    patreonId: 'nc65-aizet-vs-157731669',
    isPost: true,
    duration: 14,
  },
  {
    id: 66,
    mvtubeId: 'T7Da9soGtdhYAeW',
    title: 'Aizet in kimono vs Alex',
    category: 'MIXED WRESTLING',
    patreonId: 'nc66-aizet-in-vs-157950269',
    isPost: true,
    duration: 13,
  },
  {
    id: 67,
    mvtubeId: 'GEB8hULvWxi6all',
    title: 'Aizet vs Alex wrestling & shibari',
    category: 'MIXED WRESTLING',
    patreonId: 'nc67-aizet-vs-157954076',
    isPost: true,
    duration: 11,
  },
  {
    id: 68,
    mvtubeId: 'RtGKy2KQ6ePE7qC',
    title: 'Angelina vs Alex',
    category: 'MIXED WRESTLING',
    patreonId: 'nc68-angelina-vs-157976798',
    isPost: true,
    duration: 27,
  },
  {
    id: 69,
    mvtubeId: 'jm5WTflh37DiyXZ',
    title: 'Simona vs Alex - fight 1',
    category: 'MIXED WRESTLING',
    patreonId: 'nc69-simona-vs-1-159381795',
    isPost: true,
  },
  {
    id: 70,
    mvtubeId: 'q8MdwPpfizjKq2m',
    title: 'Simona vs Alex - fight 2',
    category: 'MIXED WRESTLING',
    patreonId: 'nc70-simona-vs-2-159379562',
    isPost: true,
  },
  {
    id: 71,
    mvtubeId: 'TmtbrbyoEnHUlyt',
    title: 'Simona vs Alex - fight 3',
    category: 'MIXED WRESTLING',
    patreonId: 'nc71-simona-vs-159383997',
    isPost: true,
  },
  {
    id: 72,
    mvtubeId: 'VWM1y2kjueMdau2',
    title: 'Nastya vs Alex',
    category: 'MIXED WRESTLING',
    patreonId: 'nc72-nastya-vs-159387030',
    isPost: true,
  },
  {
    id: 73,
    mvtubeId: 'OWy8w5uI2pz992m',
    title: 'Candy vs Alex',
    category: 'MIXED WRESTLING',
    patreonId: 'nc73-candy-vs-160023333',
    isPost: true,
  },
  {
    id: 74,
    mvtubeId: 'rUzulubbUoLf1HA',
    title: 'Radmila vs Alex',
    category: 'MIXED WRESTLING',
    patreonId: 'nc74-radmila-vs-161324586',
    isPost: true,
  },
  {
    id: 75,
    mvtubeId: 'QDEk8iHLMIED4SR',
    title: 'Lilya vs Alex',
    category: 'MIXED WRESTLING',
    patreonId: 'nc75-lilya-vs-161325573',
    isPost: true,
  },
  {
    id: 76,
    mvtubeId: '8M594Ps8rBBs6Ei',
    title: 'Sveta vs Alex',
    category: 'MIXED WRESTLING',
    patreonId: 'nc76-sveta-vs-161326775',
    isPost: true,
  },
  {
    id: 77,
    mvtubeId: 'eYRSoyR4qgZgH6Y',
    title: 'Siya vs Cherviak',
    category: 'MIXED WRESTLING',
    patreonId: 'nc77-siya-vs-163923789',
    isPost: true,
    duration: 14,
  },
  {
    id: 78,
    mvtubeId: 'ZDLxsL73AzLON5f',
    title: 'Sima vs Cherviak - fight 4',
    category: 'MIXED WRESTLING',
    patreonId: 'nc78-sima-vs-4-163971597',
    isPost: true,
    duration: '20:36',
  },
  {
    id: 79,
    mvtubeId: 'nHov6GF3fADbSX9',
    title: 'Sima vs Cherviak - fight 5',
    category: 'MIXED WRESTLING',
    patreonId: 'nc79-sima-vs-5-163972314',
    isPost: true,
    duration: 12,
  },
  {
    id: 80,
    mvtubeId: 'iZ66VyCivErpsJl',
    title: 'Sima vs Alex - fight 6',
    category: 'MIXED WRESTLING',
    patreonId: 'nc80-sima-vs-6-163972724',
    isPost: true,
    duration: '12:55',
  },
  {
    id: 81,
    mvtubeId: 'bd9oUJxHsvNcyCK',
    title: 'Amrita vs Alex - fight 2',
    category: 'MIXED WRESTLING',
    patreonId: 'nc81-amrita-vs-2-163974393',
    isPost: true,
    duration: '40:26'
  },
  {
    id: 82,
    mvtubeId: 'II8lCxJry3Nzy2x',
    title: 'Sveta vs Alex - fight 2',
    category: 'MIXED WRESTLING',
    patreonId: 'nc82-sveta-vs-2-163975412',
    isPost: true,
    duration: '34:56'
  },
  {
    id: 83,
    mvtubeId: 'CF9dZ1yJpWIMgaK',
    title: 'Alfia vs Alex 2026',
    category: 'MIXED WRESTLING',
    patreonId: 'nc83-alfia-vs-166669247',
    isPost: true,
    duration: '36:12'
  },
  {
    id: 84,
    mvtubeId: 'waK8JWvCpBGFfEQ',
    title: 'Rada vs Alex 2026 - fight 2',
    category: 'MIXED WRESTLING',
    patreonId: 'nc84-rada-vs-2-166667619',
    isPost: true,
    duration: '24:21'
  },
  {
    id: 85,
    mvtubeId: 'F74AIPD49qOLyoU',
    title: 'Alfia vs Maria',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc85-alfiya-vs-178336241',
    isPost: true,
    duration: '7:30',
    isPreviewScrollable: true,
  },
  {
    id: 86,
    mvtubeId: 'VPMS62pBJRP3V2L',
    title: 'Sima vs Siya',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc86-sima-vs-178337840',
    isPost: true,
    duration: '8:18',
    isPreviewScrollable: true,
  },
  {
    id: 87,
    mvtubeId: 'TE9YcUTM2gUb5EB',
    title: 'Rada vs Siya',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc87-rada-vs-178335820',
    isPost: true,
    duration: '10:00',
    isPreviewScrollable: true,
  },
  {
    id: 88,
    mvtubeId: 'e538DYkGPKjvANY',
    title: 'Sima vs Siya - fight 2',
    category: 'SUBMISSION WRESTLING',
    patreonId: 'nc88-sima-vs-178349194',
    isPost: true,
    duration: '20:12',
    isPreviewScrollable: true,
  },
  // Topless starts at 1001 so it doesn't eat the next regular video number (NC89 onward).
  {
    id: 1001,
    code: 'NCT01',
    mvtubeId: '8TOTgSxOH6rEyiN',
    title: 'Sima vs Siya',
    category: 'TOPLESS',
    patreonId: 'nct01-sima-vs-178351929',
    isPost: true,
    duration: '7:30',
    isPreviewScrollable: true,
  },
  {
    id: 1002,
    code: 'NCT02',
    mvtubeId: 'Ke1Tgx1Dy3GXBSd',
    title: 'Sima vs Maria',
    category: 'TOPLESS',
    patreonId: 'nct02-sima-vs-178352921',
    isPost: true,
    duration: '11:35',
    isPreviewScrollable: true,
  }
];

// Add data to video_data_src
export const video_data: Array<Video_data> = video_data_src_all.reverse().map(video => {
  const formattedId = video.id < 10 ? `0${video.id}` : formatNumber(video.id)
  return {
    ...video,
    color: 'pink-icon',
    img: `/assets/img/video/${video.code ?? `NC${formattedId}`}.jpg`,
    des: video.des ?? '',
    description: video.description ?? function () {
      return <DescriptionComponent id={video.id} duration={video.duration}/>
    }
  }
})

export const video_data_blank: Video_data = {
  id: 0,
  color: '',
  img: '',
  category: "SUBMISSION WRESTLING",
  title: '',
  des: '',
  description: () => {
    return <></>
  },
}

type Video_data_src_all = {
  id: number
  /** Shown instead of NC plus the id, for example NCT01. */
  code?: string
  category: Category
  youtubeID?: string
  youtubeID2?: string
  title: string
  des?: string,
  description?: () => React.ReactNode
  /** Patreon shop/post id. Omit (or leave empty) for free videos. */
  patreonId?: string
  /** Optional second Patreon product when the page has two separately purchasable videos. */
  patreonId2?: string
  /** If true, Patreon link is `patreon.com/posts/{patreonId}` instead of shop. */
  isPost?: boolean
  /** If true, second Patreon link uses `patreon.com/posts/{patreonId2}` instead of shop. */
  isPost2?: boolean
  /** If true, video page shows poster `img` linking to YouTube instead of an embed. */
  isClickable?: boolean
  /** If true, the catalog card cycles extra posters (NC86_2, NC86_3, …). Off unless set. */
  isPreviewScrollable?: boolean
  /** One or more direct MP4 URLs; if several, the video page shows tabs (primary / alternative player). */
  directVideoUrl?: string | string[]
  /** MixedWrestling.Video embed id to render via iframe when set. */
  mvtubeId?: string
  /** Optional second MixedWrestling.Video embed shown below the primary player. */
  mvtubeId2?: string
  /** CSS aspect-ratio for MvTube shell when the source is not ~16:9 (e.g. '4 / 3'). */
  mvtubeAspectRatio?: string
  /** If set (non-empty), poster links to this URL with “click to see the video” overlay (e.g. Facebook). */
  facebookPreview?: string
  /** Full video duration: minutes as number, or exact time as string (e.g. '20:36'). */
  duration?: number | string
  /** i18n key under `video.details` — shows poster with overlay text instead of a video player. */
  willBeAvailableString?: string
  /** Direct download / Drive link for free videos (shown instead of Patreon purchase). */
  downloadUrl?: string
}

export type Video_data = Video_data_src_all & {
  des: string,
  color: string
  img: string
  description: () => React.ReactNode
}

/** No on-page player and no external preview (YouTube, Facebook, Patreon, “coming soon” line). */
export function lacksVideoPreview(video: Pick<
  Video_data,
  | 'directVideoUrl'
  | 'mvtubeId'
  | 'mvtubeId2'
  | 'youtubeID'
  | 'youtubeID2'
  | 'facebookPreview'
  | 'patreonId'
  | 'willBeAvailableString'
>): boolean {
  const raw = video.directVideoUrl
  const hasDirect = Array.isArray(raw)
    ? raw.some((url) => typeof url === 'string' && url.trim() !== '')
    : typeof raw === 'string' && raw.trim() !== ''
  if (hasDirect) return false
  if (video.mvtubeId?.trim() || video.mvtubeId2?.trim()) return false
  if (video.youtubeID?.trim() || video.youtubeID2?.trim()) return false
  if (video.facebookPreview?.trim()) return false
  if (video.patreonId?.trim()) return false
  if (video.willBeAvailableString?.trim()) return false
  return true
}

// todo: v2 after release: remake pictures size for video
// todo: v2: integrate shop into app
// todo: v2: fix video previews that is not available
