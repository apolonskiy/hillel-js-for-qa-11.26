


// const numbers = [1, 2, 3, 4, 5];
// const oddNumbers = []
// numbers.forEach((number) => {
//   console.log(number * 2);
// //   console.log(ind);
// //   console.log(array);
//   if (number % 2 !== 0) {
//     oddNumbers.push(number);
//   }
// });
// console.log(oddNumbers);



// const numbers = [1, 2, 3, 4, 5];
// const evenNumbers = numbers.filter((number) => number % 2 === 0);
// console.log(evenNumbers);

// const fruits = ["apple", "banana", "cherry", "date"];
// const fruitsWithA = fruits.filter((fruit) => fruit.includes("a") && fruit.length > 5);
// console.log(fruitsWithA);

// const numbers = [1, 2, 3, 4, 5];
// const firstEvenNumber = numbers.find((number, ind) => number % 2 === 0 && ind > 2);
// console.log(firstEvenNumber);


// const numbers = [1, 2, 3, 4, 5];
// const firstEvenNumberIndex = numbers.findIndex((number) => number % 2 === 0);
// console.log(firstEvenNumberIndex);


// const numbers = [1, 2, 3, 4, 5];
// const doubledNumbers = numbers.map((number) => number * 2);
// console.log(doubledNumbers);


// const nestedArray = [[1, 2], [3, 4], [5, 6]];
// const flatArray = nestedArray.flat(); // [1, 2, 3, 4, 5, 6]
// console.log(flatArray);

// const numbers = [1, 2, 3];
// // const doubledAndFlattened = numbers.flatMap((number) => [number * 2, number * 3]); // [2, 3, 4, 6, 6, 9]
// // console.log(doubledAndFlattened);
// const doubleAndFlattenedAlt = numbers.map((number) => [number * 2, number * 3]).flat();
// console.log(doubleAndFlattenedAlt);




const chatsArray = [
  {
    "_id": "6b00736216f3911d3db210dc",
    "type": "private",
    "last_message": {
      "message_id": "6b12f4f9142b58c8d0e77bd0",
      "date": "2026-12-04T17:14:33.389Z",
      "text": "прийняв, дякую за попередження",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "69df57819601d4088835da37",
      "avatars": [
        {
          "_id": "69fc2887fd8d62c818e37c49",
          "destination": "uploads/images",
          "filename": "0c197bb638781d6d7239bf58e04a3f7d.jpg"
        }
      ],
      "first_name": "Yevhen",
      "last_name": "Hlinkin"
    }
  },
  {
    "_id": "6af2c3518be0055b1940a073",
    "type": "group",
    "last_message": {
      "message_id": "6b12f429ae78d7c8c0a11de5",
      "date": "2026-12-04T17:11:05.092Z",
      "text": "Добрий вечір, дякую за попередження.",
      "images": [],
      "files": []
    },
    "group": {
      "type": "regular",
      "_id": "6a54ff5c505b58f7dfe8d840",
      "start_date": "2026-11-10T17:15:00.000Z",
      "course": {
        "title_uk": "QA Automation JavaScript",
        "title_en": "QA Automation JavaScript",
        "_id": "6465df6995f6b41718fb9c78",
        "title": "QA Automation JavaScript"
      },
      "lessons_moment": 0,
      "group_name": "QA Automation JavaScript (10.11.26)",
      "id": "6a54ff5c505b58f7dfe8d840"
    },
    "unread_messages": [],
    "unsent_message": "",
    "participants": [
      {
        "avatars": [],
        "_id": "663d16e11db9ed335b2e1afb",
        "first_name": "Марина",
        "last_name": "Голубенко",
        "lng": "uk",
        "id": "663d16e11db9ed335b2e1afb",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "699db2ac7825c74ebc83903f",
            "destination": "uploads/images",
            "filename": "208d52c91aeb799ab91b88c281dc223b.jpg"
          }
        ],
        "_id": "66bcd67755a90fe6fccf0647",
        "lng": "uk",
        "first_name": "Андрій",
        "last_name": "Полонський",
        "id": "66bcd67755a90fe6fccf0647",
        "group_role": "coach"
      },
      {
        "avatars": [
          {
            "_id": "69fc2887fd8d62c818e37c49",
            "destination": "uploads/images",
            "filename": "0c197bb638781d6d7239bf58e04a3f7d.jpg"
          }
        ],
        "_id": "69df57819601d4088835da37",
        "first_name": "Yevhen",
        "last_name": "Hlinkin",
        "lng": "uk",
        "id": "69df57819601d4088835da37",
        "group_role": "student"
      },
      {
        "avatars": [],
        "_id": "69fb1bac396d2ac88776a5cd",
        "first_name": "Serhii",
        "last_name": "Salii",
        "lng": "uk",
        "id": "69fb1bac396d2ac88776a5cd",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "6abdfe1e9cb96661d101cabd",
            "destination": "uploads/images",
            "filename": "e0bcef7c27476355d7581488a5f232a9.jpg"
          }
        ],
        "_id": "6abdfdf23fc5a26283fa7b78",
        "first_name": "Вадим",
        "last_name": "Пашковський",
        "lng": "uk",
        "id": "6abdfdf23fc5a26283fa7b78",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "6ac92ac85847b2a9dbf774c7",
            "destination": "uploads/images",
            "filename": "07e088c595298bc45fccfa7bb62727ab.jpg"
          }
        ],
        "_id": "6ac92b81c0b790acac33b109",
        "first_name": "Світлана",
        "last_name": "Нікітіна",
        "lng": "uk",
        "id": "6ac92b81c0b790acac33b109",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "602a7fbcb2b0e30c1b22ce7a",
            "destination": "uploads/images",
            "filename": "3a0873cc02ef75419eb56615eb8e70e3.jpg"
          }
        ],
        "_id": "602a6b3fb2b0e30c1b22cc01",
        "first_name": "Тетяна",
        "last_name": "Лещенко",
        "lng": "uk",
        "id": "602a6b3fb2b0e30c1b22cc01"
      },
      {
        "avatars": [
          {
            "_id": "61ae336f23a59707a9f9744d",
            "destination": "uploads/images",
            "filename": "d597f9d21a41203e36346398f699adab.jpg"
          }
        ],
        "_id": "61adea0923a59707a9f96764",
        "first_name": "Євген",
        "last_name": "Авакян",
        "lng": "uk",
        "id": "61adea0923a59707a9f96764"
      }
    ]
  },
  {
    "_id": "6b0eff7fa50ce6044ee34b17",
    "type": "private",
    "last_message": {
      "message_id": "6b0f00de155f97048a00ceaf",
      "date": "2026-12-01T17:16:14.774Z",
      "text": "дякую",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "6ac92b81c0b790acac33b109",
      "avatars": [
        {
          "_id": "6ac92ac85847b2a9dbf774c7",
          "destination": "uploads/images",
          "filename": "07e088c595298bc45fccfa7bb62727ab.jpg"
        }
      ],
      "first_name": "Світлана",
      "last_name": "Нікітіна"
    }
  },
  {
    "_id": "6b0ee6a742f578047e217617",
    "type": "private",
    "last_message": {
      "message_id": "6b0ee7e7f7959901ea5fb144",
      "date": "2026-12-01T15:29:43.415Z",
      "text": "Вітаю, дякую за попередження!",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "663d16e11db9ed335b2e1afb",
      "avatars": [],
      "first_name": "Марина",
      "last_name": "Голубенко"
    }
  },
  {
    "_id": "6a87ebbd7ac8dad4465ee51d",
    "type": "group",
    "last_message": {
      "message_id": "6a97e173e48d9b0c699c9496",
      "date": "2026-09-02T08:42:28.000Z",
      "text": "Дякую!",
      "images": [],
      "files": []
    },
    "group": {
      "type": "regular",
      "_id": "6a106cd9fff262c9c67283dd",
      "start_date": "2026-08-21T16:15:00.000Z",
      "course": {
        "title_uk": "QA Automation JavaScript",
        "title_en": "QA Automation JavaScript",
        "_id": "6465df6995f6b41718fb9c78",
        "title": "QA Automation JavaScript"
      },
      "lessons_moment": 0,
      "group_name": "QA Automation JavaScript (21.08.26)",
      "id": "6a106cd9fff262c9c67283dd"
    },
    "unread_messages": [],
    "unsent_message": "",
    "participants": [
      {
        "avatars": [
          {
            "_id": "68bf187d2c117784e790cd73",
            "destination": "uploads/images",
            "filename": "74629746fb697cd1f721e2281ac4282b.jpg"
          }
        ],
        "_id": "68bf19cdb43ad184711cf661",
        "lng": "uk",
        "first_name": "Роман",
        "last_name": "Гарматій",
        "id": "68bf19cdb43ad184711cf661",
        "group_role": "coach"
      },
      {
        "avatars": [
          {
            "_id": "6367734418fb902571f37e47",
            "destination": "uploads/images",
            "filename": "1e85d59dc5b41ed15ba10498d74cb7a6.jpg"
          }
        ],
        "_id": "6367735518fb902571f37e55",
        "first_name": "Anastasiia",
        "last_name": "Shcherbyna",
        "lng": "uk",
        "id": "6367735518fb902571f37e55",
        "group_role": "student"
      },
      {
        "avatars": [],
        "_id": "6a54fce9db3e46f7d2d7bf70",
        "first_name": "Марта",
        "last_name": "Бегун",
        "lng": "uk",
        "id": "6a54fce9db3e46f7d2d7bf70",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "6a5f3d329a25f98606123bc3",
            "destination": "uploads/images",
            "filename": "5ac5f1d514ffc48288fb1f7dcd68c2ce.jpg"
          }
        ],
        "_id": "6a5f3d6aa794ec83730af829",
        "first_name": "Данило",
        "last_name": "Шарков",
        "lng": "uk",
        "id": "6a5f3d6aa794ec83730af829",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "65f309e0f0300238d51778c3",
            "destination": "uploads/images",
            "filename": "bbbcbf3a53f764eecf49fc14dbb9edec.jpg"
          }
        ],
        "_id": "5ed01917a2cc6f7258ac6a19",
        "last_name": "Вініченко",
        "first_name": "Ганна",
        "lng": "uk",
        "id": "5ed01917a2cc6f7258ac6a19",
        "group_role": "student"
      },
      {
        "avatars": [],
        "_id": "6a61b8e27eb01bbb60c65017",
        "first_name": "Viacheslav",
        "last_name": "Pchelintsev",
        "lng": "en",
        "id": "6a61b8e27eb01bbb60c65017",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "6ac4b0029630cc88d4f6614e",
            "destination": "uploads/images",
            "filename": "9451548345dde108fd64cad69604b7b6.jpg"
          }
        ],
        "_id": "6a708040feec203444591cce",
        "first_name": "Сергій",
        "last_name": "Козирєв",
        "lng": "uk",
        "id": "6a708040feec203444591cce",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "6a71dbea73144c36df853d57",
            "destination": "uploads/images",
            "filename": "6f90dbc12ae041e842a476a0bd12aa57.jpg"
          }
        ],
        "_id": "6a71e0cf371b3336eff31bcd",
        "first_name": "Дарʼя",
        "last_name": "Стрілець",
        "lng": "uk",
        "id": "6a71e0cf371b3336eff31bcd",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "699db2ac7825c74ebc83903f",
            "destination": "uploads/images",
            "filename": "208d52c91aeb799ab91b88c281dc223b.jpg"
          }
        ],
        "_id": "66bcd67755a90fe6fccf0647",
        "lng": "uk",
        "first_name": "Андрій",
        "last_name": "Полонський",
        "id": "66bcd67755a90fe6fccf0647",
        "group_role": "coach"
      },
      {
        "avatars": [
          {
            "_id": "6a846e1a0c81784a2a4d4908",
            "destination": "uploads/images",
            "filename": "69bd6d693b4c7b68ef1504ba2a002337.jpg"
          }
        ],
        "_id": "6a846ec7fb89c34a6cc64ade",
        "first_name": "Олена",
        "last_name": "Лозіна",
        "lng": "uk",
        "id": "6a846ec7fb89c34a6cc64ade",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "602a7fbcb2b0e30c1b22ce7a",
            "destination": "uploads/images",
            "filename": "3a0873cc02ef75419eb56615eb8e70e3.jpg"
          }
        ],
        "_id": "602a6b3fb2b0e30c1b22cc01",
        "first_name": "Тетяна",
        "last_name": "Лещенко",
        "lng": "uk",
        "id": "602a6b3fb2b0e30c1b22cc01"
      },
      {
        "avatars": [
          {
            "_id": "61ae336f23a59707a9f9744d",
            "destination": "uploads/images",
            "filename": "d597f9d21a41203e36346398f699adab.jpg"
          }
        ],
        "_id": "61adea0923a59707a9f96764",
        "first_name": "Євген",
        "last_name": "Авакян",
        "lng": "uk",
        "id": "61adea0923a59707a9f96764"
      },
      {
        "avatars": [],
        "_id": "6973b24973e58fc403c17008",
        "first_name": "Анастасія",
        "last_name": "Смаглій",
        "lng": "uk",
        "id": "6973b24973e58fc403c17008",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "698db6ea4fe7a8088741635b",
            "destination": "uploads/images",
            "filename": "ad43939bdb45105751abe2c6cf89d410.jpg"
          }
        ],
        "_id": "659d999b96f958cd74df8b96",
        "first_name": "Ірина",
        "last_name": "Ніколенко",
        "lng": "uk",
        "id": "659d999b96f958cd74df8b96",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "5ecfa390a1d14e72563edf31",
            "destination": "uploads/images",
            "filename": "0e9e83f97cdb8670962c123d9781d150.jpg"
          }
        ],
        "_id": "5ec41f8d6a7fd252453fa773",
        "last_name": "Radanov",
        "first_name": "Volodymyr",
        "lng": "en",
        "id": "5ec41f8d6a7fd252453fa773",
        "group_role": "student"
      }
    ]
  },
  {
    "_id": "6a8e984cc74a6608c12fd98a",
    "type": "private",
    "last_message": {
      "message_id": "6a8e9b4c50f8e00892fc2617",
      "date": "2026-08-26T07:52:44.318Z",
      "text": "=)",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "6a61b8e27eb01bbb60c65017",
      "avatars": [],
      "first_name": "Viacheslav",
      "last_name": "Pchelintsev"
    }
  },
  {
    "_id": "69d49fd6a4424e603e5c3ab9",
    "type": "group",
    "last_message": {
      "message_id": "6a88038887978b08475b3217",
      "date": "2026-08-21T07:51:36.633Z",
      "text": "Вітаю, шановні студенти! 😊\n\nМене звати Євген, я куратор комп’ютерної школи Hillel.\n\nМи вирішили дати вам додаткові вихідні для доздачі домашніх завдань. У понеділок уже будемо генерувати сертифікати.\n\nТож усі, кому потрібен додатковий час, скористайтеся цією можливістю та доздайте свої роботи.\n\nБудемо чекати на ваші ДЗ! 💪\n\nГарного дня та приємних вихідних! 😊",
      "images": [],
      "files": []
    },
    "group": {
      "type": "regular",
      "_id": "69777f6cbe4981c40f3a4b87",
      "start_date": "2026-04-07T16:15:00.000Z",
      "course": {
        "title_uk": "QA Automation JavaScript",
        "title_en": "QA Automation JavaScript",
        "_id": "6465df6995f6b41718fb9c78",
        "title": "QA Automation JavaScript"
      },
      "lessons_moment": 0,
      "group_name": "QA Automation JavaScript (07.04.26)",
      "id": "69777f6cbe4981c40f3a4b87"
    },
    "unread_messages": [],
    "unsent_message": "",
    "participants": [
      {
        "avatars": [
          {
            "_id": "6138e10632e1be1b207f1e79",
            "destination": "uploads/images",
            "filename": "677f441cc1ce99c7aace6693a08d9f22.jpg"
          }
        ],
        "_id": "5dc443b593d9c84cf7be7d14",
        "last_name": "Степанова",
        "first_name": "Дар'я",
        "lng": "en",
        "id": "5dc443b593d9c84cf7be7d14",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "60391481c0d0702eeb692fa9",
            "destination": "uploads/images",
            "filename": "6324315225edb4306aba92273e817827.jpg"
          }
        ],
        "_id": "603914a5c0d0702eeb692fac",
        "lng": "uk",
        "first_name": "Лілія",
        "last_name": "Московчук",
        "id": "603914a5c0d0702eeb692fac",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "63a0493ff40aa45761dd2f17",
            "destination": "uploads/images",
            "filename": "ef1a11ad5a742a9e01fffc12c79a0626.jpg"
          }
        ],
        "_id": "63a0495960b398575bce419e",
        "first_name": "Maksym",
        "last_name": "Tserna",
        "lng": "uk",
        "id": "63a0495960b398575bce419e",
        "group_role": "student"
      },
      {
        "avatars": [],
        "_id": "63dc0ed605793e5980a70276",
        "first_name": "Stanislav",
        "last_name": "Puha",
        "lng": "uk",
        "id": "63dc0ed605793e5980a70276",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "6486f0921a820f3ae30aee1c",
            "destination": "uploads/images",
            "filename": "3b70dc7793c7883d6f42b1568fa5fb34.jpg"
          }
        ],
        "_id": "6486f0aa06045939b6b8e1e5",
        "first_name": "Dmytro",
        "last_name": "Borysenko",
        "lng": "en",
        "id": "6486f0aa06045939b6b8e1e5",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "6507ecf170aa464b500a620e",
            "destination": "uploads/images",
            "filename": "71b1fc1d797823db7f25e0c874a3762d.jpg"
          }
        ],
        "_id": "650010171445e5024d809890",
        "first_name": "Інна",
        "last_name": "Логвин",
        "lng": "uk",
        "id": "650010171445e5024d809890",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "65e5c8c5307e970c9cb67ec4",
            "destination": "uploads/images",
            "filename": "6949b06d2497b3a1009d77bef853cd69.jpg"
          }
        ],
        "_id": "65ce2b32161ca6e5abf3f736",
        "first_name": "Катерина",
        "last_name": "Нікітіна",
        "lng": "uk",
        "id": "65ce2b32161ca6e5abf3f736",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "699db2ac7825c74ebc83903f",
            "destination": "uploads/images",
            "filename": "208d52c91aeb799ab91b88c281dc223b.jpg"
          }
        ],
        "_id": "66bcd67755a90fe6fccf0647",
        "lng": "uk",
        "first_name": "Андрій",
        "last_name": "Полонський",
        "id": "66bcd67755a90fe6fccf0647",
        "group_role": "coach"
      },
      {
        "avatars": [],
        "_id": "6765605bd39a61967bb1f8f7",
        "first_name": "Daniil",
        "last_name": "Savchenko",
        "lng": "en",
        "id": "6765605bd39a61967bb1f8f7",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "689d99e9d36295b3e80e4a41",
            "destination": "uploads/images",
            "filename": "662072d081fe86c28a5c97b72a9332b1.jpg"
          }
        ],
        "_id": "689d9a0993b023b60da49907",
        "first_name": "Ангеліна",
        "last_name": "Хіміч",
        "lng": "uk",
        "id": "689d9a0993b023b60da49907",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "68f28cfdbf62feb9d3fbd092",
            "destination": "uploads/images",
            "filename": "58c9f34bdc769fc848e8d85dc064a978.jpg"
          }
        ],
        "_id": "68cc2a314d21ebbcf1bf4fc3",
        "first_name": "Anton",
        "last_name": "Huskov",
        "lng": "en",
        "id": "68cc2a314d21ebbcf1bf4fc3",
        "group_role": "student"
      },
      {
        "avatars": [],
        "_id": "68df8486e951be88efbf7a15",
        "first_name": "Максим",
        "last_name": "Поцелуєв",
        "lng": "uk",
        "id": "68df8486e951be88efbf7a15",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "699dd00c3afba14f6fe5a318",
            "destination": "uploads/images",
            "filename": "b84632290a4cc5251431b7a5352b2414.jpg"
          }
        ],
        "_id": "699dcf547d2136500af8e524",
        "first_name": "Anastasiia",
        "last_name": "Vinnikova",
        "lng": "en",
        "id": "699dcf547d2136500af8e524",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "69de9787dab7fe0858f978b4",
            "destination": "uploads/images",
            "filename": "52e0dfbbb79b24081f79a0653b5db0f7.jpg"
          }
        ],
        "_id": "69a5b8ccdc63ffb2d100bf38",
        "first_name": "Сергій",
        "last_name": "Кондратюк",
        "lng": "uk",
        "id": "69a5b8ccdc63ffb2d100bf38",
        "group_role": "student"
      },
      {
        "avatars": [],
        "_id": "69ce5f0c114fc283aa22e5d2",
        "first_name": "Іван",
        "last_name": "Халявка",
        "lng": "en",
        "id": "69ce5f0c114fc283aa22e5d2",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "69f9f6d3d6cef3c8933a0586",
            "destination": "uploads/images",
            "filename": "25dfcca8423212051174451d46066b07.jpg"
          }
        ],
        "_id": "69ce6d88c209cf83b645bf68",
        "first_name": "Vlad",
        "last_name": "Marchenko",
        "lng": "uk",
        "id": "69ce6d88c209cf83b645bf68",
        "group_role": "student"
      },
      {
        "avatars": [],
        "_id": "69cf6b3f70b3581e5afc803c",
        "first_name": "Mykola",
        "last_name": "Bilokon",
        "lng": "en",
        "id": "69cf6b3f70b3581e5afc803c",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "602a7fbcb2b0e30c1b22ce7a",
            "destination": "uploads/images",
            "filename": "3a0873cc02ef75419eb56615eb8e70e3.jpg"
          }
        ],
        "_id": "602a6b3fb2b0e30c1b22cc01",
        "first_name": "Тетяна",
        "last_name": "Лещенко",
        "lng": "uk",
        "id": "602a6b3fb2b0e30c1b22cc01"
      },
      {
        "avatars": [
          {
            "_id": "61ae336f23a59707a9f9744d",
            "destination": "uploads/images",
            "filename": "d597f9d21a41203e36346398f699adab.jpg"
          }
        ],
        "_id": "61adea0923a59707a9f96764",
        "first_name": "Євген",
        "last_name": "Авакян",
        "lng": "uk",
        "id": "61adea0923a59707a9f96764"
      },
      {
        "avatars": [
          {
            "_id": "6359684f9c3f2862a4376b6a",
            "destination": "uploads/images",
            "filename": "b9234d23b87d8bcb446dd72a20f8e5cf.jpg"
          }
        ],
        "_id": "6347c991b4c9d03835e0d122",
        "first_name": "Едуард",
        "last_name": "Янков",
        "lng": "uk",
        "id": "6347c991b4c9d03835e0d122",
        "group_role": "student"
      }
    ]
  },
  {
    "_id": "6a6cab9162ca7d83a00c37c2",
    "type": "private",
    "last_message": {
      "message_id": "6a737a5028233e356cbd5080",
      "date": "2026-08-05T18:00:48.935Z",
      "text": "дякую)",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "6347c991b4c9d03835e0d122",
      "avatars": [
        {
          "_id": "6359684f9c3f2862a4376b6a",
          "destination": "uploads/images",
          "filename": "b9234d23b87d8bcb446dd72a20f8e5cf.jpg"
        }
      ],
      "first_name": "Едуард",
      "last_name": "Янков"
    }
  },
  {
    "_id": "6a68878c7eb01bbb60e60652",
    "type": "private",
    "last_message": {
      "message_id": "6a689077d9c3a2b7f54e22e2",
      "date": "2026-07-28T11:20:23.765Z",
      "text": "зрозумів )",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "650010171445e5024d809890",
      "avatars": [
        {
          "_id": "6507ecf170aa464b500a620e",
          "destination": "uploads/images",
          "filename": "71b1fc1d797823db7f25e0c874a3762d.jpg"
        }
      ],
      "first_name": "Інна",
      "last_name": "Логвин"
    }
  },
  {
    "_id": "6a0f298d62fb7bf4a3eecfaa",
    "type": "private",
    "last_message": {
      "message_id": "6a3ebf63d7c7a4c45aa4ca58",
      "date": "2026-06-26T18:05:23.459Z",
      "text": "Так, все бачив, дякую =)",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "69a5b8ccdc63ffb2d100bf38",
      "avatars": [
        {
          "_id": "69de9787dab7fe0858f978b4",
          "destination": "uploads/images",
          "filename": "52e0dfbbb79b24081f79a0653b5db0f7.jpg"
        }
      ],
      "first_name": "Сергій",
      "last_name": "Кондратюк"
    }
  },
  {
    "_id": "69ba4aaf9c6817209ee4a0db",
    "type": "private",
    "last_message": {
      "message_id": "6a3a41a20385edd5e1734cce",
      "date": "2026-06-23T08:19:46.185Z",
      "text": "Дякую)",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "63dc0ed605793e5980a70276",
      "avatars": [],
      "first_name": "Stanislav",
      "last_name": "Puha"
    }
  },
  {
    "_id": "6a155599aede2aca6ebf0f3b",
    "type": "private",
    "last_message": {
      "message_id": "6a155cef19c930c7b17f5995",
      "date": "2026-05-26T08:42:23.577Z",
      "text": "Зрозумів, дякую, ще пограюсь)",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "6486f0aa06045939b6b8e1e5",
      "avatars": [
        {
          "_id": "6486f0921a820f3ae30aee1c",
          "destination": "uploads/images",
          "filename": "3b70dc7793c7883d6f42b1568fa5fb34.jpg"
        }
      ],
      "first_name": "Dmytro",
      "last_name": "Borysenko"
    }
  },
  {
    "_id": "68871444f5634aeb4c8ff2fd",
    "type": "group",
    "last_message": {
      "message_id": "698349144cc4f5d51a85db97",
      "date": "2026-02-04T13:26:44.732Z",
      "text": "🔍 Шукаємо Junior Automation QA Engineer\n\nУ Illuminal відкрили вакансію Automation QA Engineer для роботи з вебзастосунками.\n\nНаш стек:\n• Playwright\n• JavaScript\n• TypeScript\n\nОчікуємо:\n• комерційний досвід в автоматизованому тестуванні\n• розуміння баз тестування вебзастосунків\n• досвід роботи з Playwright / JavaScript 1 рік\n\nПропонуємо:\n• віддалену роботу, гнучкий графік\n• корпоративну англійську\n• дружню команду, тімбілдінги, корпоративи\n• зарплату $500–1000 (залежно від досвіду)\n\n📩 Зацікавило?\nНадсилайте резюме в Telegram: @illuminal_hr",
      "images": [],
      "files": []
    },
    "group": {
      "type": "regular",
      "_id": "682c3039e677545c06ca0d95",
      "start_date": "2025-07-28T16:15:00.000Z",
      "course": {
        "title_uk": "QA Automation JavaScript",
        "title_en": "QA Automation JavaScript",
        "_id": "6465df6995f6b41718fb9c78",
        "title": "QA Automation JavaScript"
      },
      "lessons_moment": 0,
      "group_name": "QA Automation JavaScript (28.07.25)",
      "id": "682c3039e677545c06ca0d95"
    },
    "message_authors": [
      {
        "avatars": [],
        "_id": "663a3864eba16c804df8110c",
        "first_name": "Руслан",
        "last_name": "Смолянінов",
        "lng": "uk",
        "id": "663a3864eba16c804df8110c"
      }
    ],
    "unread_messages": [],
    "unsent_message": "",
    "participants": [
      {
        "avatars": [
          {
            "_id": "5e95a9a411b50d0bcb7cebef",
            "destination": "uploads/images",
            "filename": "9a5b19fd0ec4c44b4b92b42750faad52.jpg"
          }
        ],
        "_id": "5e4e6e6684c121462e1e82ab",
        "last_name": "Kosolapov",
        "first_name": "Serhii",
        "lng": "uk",
        "id": "5e4e6e6684c121462e1e82ab",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "6808e0951e06f2bb8d484158",
            "destination": "uploads/images",
            "filename": "79e061a332b87fc86ed33e89ceff66d1.jpg"
          }
        ],
        "_id": "61dc2147a6bce4122841c28c",
        "first_name": "Станіслав",
        "last_name": "Колісник",
        "lng": "uk",
        "id": "61dc2147a6bce4122841c28c",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "626eca7ec796d0454cb58d27",
            "destination": "uploads/images",
            "filename": "2cbe5ed89ae7b015d161135d10394a29.jpg"
          }
        ],
        "_id": "626ecc0bb9fa4f4457da3edb",
        "lng": "uk",
        "first_name": "Михайло",
        "last_name": "Пишний",
        "id": "626ecc0bb9fa4f4457da3edb",
        "group_role": "coach"
      },
      {
        "avatars": [],
        "_id": "62bd4cc4ad10d61af5695ebf",
        "first_name": "Илья",
        "last_name": "Пульчо",
        "lng": "uk",
        "id": "62bd4cc4ad10d61af5695ebf",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "6748508e1ab76aa3565a35cb",
            "destination": "uploads/images",
            "filename": "47543e46cf3fb757f5842de58d963b92.jpg"
          }
        ],
        "_id": "65818bde6e56fec96b268cd6",
        "first_name": "Ілля",
        "last_name": "Ладига",
        "lng": "uk",
        "id": "65818bde6e56fec96b268cd6",
        "group_role": "student"
      },
      {
        "avatars": [],
        "_id": "6582b6a96464c60b9c8c3fd9",
        "first_name": "Дар'я",
        "last_name": "Миронова",
        "lng": "uk",
        "id": "6582b6a96464c60b9c8c3fd9",
        "group_role": "student"
      },
      {
        "avatars": [],
        "_id": "665cc04da7f1254e8537cfef",
        "first_name": "Polina",
        "last_name": "Shuhaieva",
        "lng": "en",
        "id": "665cc04da7f1254e8537cfef",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "6703a92b038a78ab647c15f4",
            "destination": "uploads/images",
            "filename": "c3159a98cd3d3b3cdd33c5f62b9afae3.jpg"
          }
        ],
        "_id": "6703a943312bc3ac7e7f7d3d",
        "first_name": "Василь",
        "last_name": "Макогон",
        "lng": "uk",
        "id": "6703a943312bc3ac7e7f7d3d",
        "group_role": "student"
      },
      {
        "avatars": [],
        "_id": "683ae62facfd314a7893227c",
        "first_name": "Ірина",
        "last_name": "Краюшкіна",
        "lng": "uk",
        "id": "683ae62facfd314a7893227c",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "687024c6ca7ae1e7ddc612a1",
            "destination": "uploads/images",
            "filename": "499148eb4cf02306ee52d902f3951c2c.jpg"
          }
        ],
        "_id": "6870254c75c11be750598afd",
        "first_name": "Анна",
        "last_name": "Журавель",
        "lng": "uk",
        "id": "6870254c75c11be750598afd",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "6878a595e3dc8c57ae39648b",
            "destination": "uploads/images",
            "filename": "23811502adfc31baf325af7117c55ca0.jpg"
          }
        ],
        "_id": "6878a5b404406658392b5306",
        "first_name": "Денис",
        "last_name": "Васілевський",
        "lng": "uk",
        "id": "6878a5b404406658392b5306",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "6890d8b749be544a4137000c",
            "destination": "uploads/images",
            "filename": "c66386dd50b907fefb6e17567e0f6c50.jpg"
          }
        ],
        "_id": "6878d84d531ecb3e2f2a61c1",
        "first_name": "Олексій",
        "last_name": "Носач",
        "lng": "uk",
        "id": "6878d84d531ecb3e2f2a61c1",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "68887c16511d6a7774945e89",
            "destination": "uploads/images",
            "filename": "bb27426b279f661725b1295bb7f30f61.jpg"
          }
        ],
        "_id": "6885f4b1eeae74290e1e56e6",
        "first_name": "Ксенія",
        "last_name": "Орлюк",
        "lng": "uk",
        "id": "6885f4b1eeae74290e1e56e6",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "602a7fbcb2b0e30c1b22ce7a",
            "destination": "uploads/images",
            "filename": "3a0873cc02ef75419eb56615eb8e70e3.jpg"
          }
        ],
        "_id": "602a6b3fb2b0e30c1b22cc01",
        "first_name": "Тетяна",
        "last_name": "Лещенко",
        "lng": "uk",
        "id": "602a6b3fb2b0e30c1b22cc01"
      },
      {
        "avatars": [],
        "_id": "65e83714b3328c3d9dd2b34c",
        "first_name": "Сергій",
        "last_name": "Шуляк",
        "lng": "uk",
        "id": "65e83714b3328c3d9dd2b34c"
      },
      {
        "avatars": [
          {
            "_id": "630500a801861d1bc143e680",
            "destination": "uploads/images",
            "filename": "fde5f052a450ccf4f5e330f443f5243a.jpg"
          }
        ],
        "_id": "62d95fb0c3325a39d31c5c0b",
        "first_name": "Микита",
        "last_name": "Дроняєв",
        "lng": "uk",
        "id": "62d95fb0c3325a39d31c5c0b",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "699db2ac7825c74ebc83903f",
            "destination": "uploads/images",
            "filename": "208d52c91aeb799ab91b88c281dc223b.jpg"
          }
        ],
        "_id": "66bcd67755a90fe6fccf0647",
        "lng": "uk",
        "first_name": "Андрій",
        "last_name": "Полонський",
        "id": "66bcd67755a90fe6fccf0647",
        "group_role": "coach"
      }
    ]
  },
  {
    "_id": "68b889f64e480a97c952db08",
    "type": "private",
    "last_message": {
      "message_id": "68b88dedef3a299a6fb2cf01",
      "date": "2025-09-03T18:50:21.209Z",
      "text": "дякую)",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "67d02cf1b0ee2c2aa72ec670",
      "avatars": [
        {
          "_id": "689a3711b1b0eb49b578de7b",
          "destination": "uploads/images",
          "filename": "c8bcb4d10e53caebbac0ac74c8c4be27.jpg"
        }
      ],
      "first_name": "Вікторія",
      "last_name": "Прозорова"
    }
  },
  {
    "_id": "6801ecc18937bfb044bfa48a",
    "type": "group",
    "last_message": {
      "message_id": "68a6c8b8ac50392a6a825df1",
      "date": "2025-08-21T07:20:24.003Z",
      "text": "Привіт, друзі!\n\nЯк ви знаєте, наш курс скоро завершується! 🎉 Це означає, що зовсім скоро ви отримаєте свої сертифікати, які підтвердять ваші знання та навички, здобуті протягом навчання.\n\nМи щиро хочемо, щоб кожен із вас отримав найкращу оцінку, адже це свідчення ваших зусиль та наполегливості. Однак наразі деякі з вас ще не здали всі домашні завдання. Пам’ятайте, що кожне завдання – це невід'ємна частина навчального процесу, і його виконання допоможе вам краще засвоїти матеріал та закріпити набуті знання.\n\nКрім того, сертифікат із високою оцінкою може стати вагомим аргументом під час пошуку роботи або подальшого навчання.\n\n📌 Важливо! Сертифікати отримають лише ті студенти, які виконали не менше 40% всіх домашніх завдань. Ви ще маєте шанс покращити свій результат!\n\n⏳ Кінцевий термін здачі завдань – 5 вересня.\n📜 Сертифікати відправимо 8 вересня.\n\nНе відкладайте на останній момент – завершіть виконання пропущених завдань вже зараз! Попереду на вас чекають нові цікаві виклики та можливості.",
      "images": [],
      "files": []
    },
    "group": {
      "type": "regular",
      "_id": "6798d999da47a6d4889c80ad",
      "start_date": "2025-04-18T16:15:00.000Z",
      "course": {
        "title_uk": "QA Automation JavaScript",
        "title_en": "QA Automation JavaScript",
        "_id": "6465df6995f6b41718fb9c78",
        "title": "QA Automation JavaScript"
      },
      "lessons_moment": 0,
      "group_name": "QA Automation JavaScript (18.04.25)",
      "id": "6798d999da47a6d4889c80ad"
    },
    "unread_messages": [],
    "unsent_message": "",
    "participants": [
      {
        "avatars": [],
        "_id": "5babce64c50797181542c669",
        "first_name": "Ольга",
        "last_name": "Іванюта",
        "lng": "uk",
        "id": "5babce64c50797181542c669",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "5db760735fca1e1c87543611",
            "destination": "uploads/images",
            "filename": "d924bb6f049f897c6d955d45ab3deae4.jpeg"
          }
        ],
        "_id": "5d2c765258bf941705643010",
        "first_name": "Olexandr",
        "last_name": "Butenko",
        "lng": "en",
        "id": "5d2c765258bf941705643010",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "66c309127fb551d0ac47d3dc",
            "destination": "uploads/images",
            "filename": "f6c1ac9684deaf45898b92f726df7dd5.jpg"
          }
        ],
        "_id": "5d4820ae9dea364cd272d3ac",
        "first_name": "Владислав",
        "last_name": "Іванов",
        "lng": "uk",
        "id": "5d4820ae9dea364cd272d3ac",
        "group_role": "coach"
      },
      {
        "avatars": [
          {
            "_id": "6809f7a5b1e9acbe12ab944e",
            "destination": "uploads/images",
            "filename": "0f6e53ea8fd03c2fac8ad696439455b5.jpg"
          }
        ],
        "_id": "5f6e058ecfb9e504a1c98b12",
        "last_name": "Дворніков",
        "first_name": "Дмитро",
        "lng": "uk",
        "id": "5f6e058ecfb9e504a1c98b12",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "5f815f5752ba7a7873f49c81",
            "destination": "uploads/images",
            "filename": "886ff85fee81eab21c400bd57ac961c5.jpg"
          }
        ],
        "_id": "5f815f8152ba7a7873f49c88",
        "last_name": "Makarov",
        "first_name": "Oleh",
        "lng": "en",
        "id": "5f815f8152ba7a7873f49c88",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "61c105b19920dd45b1bf8fc2",
            "destination": "uploads/images",
            "filename": "5bca3306c259970996353e41cfd0db00.jpg"
          }
        ],
        "_id": "618d57ff91ed252fff8575ca",
        "first_name": "Владислав",
        "last_name": "Кубрак",
        "lng": "uk",
        "id": "618d57ff91ed252fff8575ca",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "61b48a3adebf0c32c659a6cb",
            "destination": "uploads/images",
            "filename": "8ee00c26ce9c1c0ba8f5a1ebd5f9aaad.jpg"
          }
        ],
        "_id": "61b48a5cdebf0c32c659a6d4",
        "first_name": "Олена",
        "last_name": "Терещенко",
        "lng": "uk",
        "id": "61b48a5cdebf0c32c659a6d4",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "629d9c0b267fc067996e3dec",
            "destination": "uploads/images",
            "filename": "3ad29b155fc8b6c303bf69f75e0bda68.jpg"
          }
        ],
        "_id": "6283913f52f86b47429cf6e8",
        "first_name": "Константин",
        "last_name": "Допилка",
        "lng": "uk",
        "id": "6283913f52f86b47429cf6e8",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "66881b036b93247742c04e9e",
            "destination": "uploads/images",
            "filename": "841cc898f7b7f349df601745d7f9a432.jpg"
          }
        ],
        "_id": "6628f29add9d779bf6f068e6",
        "first_name": "Кирило",
        "last_name": "Плотніков",
        "lng": "uk",
        "id": "6628f29add9d779bf6f068e6",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "67b60674adb6d9395c9db496",
            "destination": "uploads/images",
            "filename": "2c466e98fa908ff587271356ea8d75d6.jpg"
          }
        ],
        "_id": "67b6056972339438cb6b418f",
        "first_name": "Олександр",
        "last_name": "Швець",
        "lng": "uk",
        "id": "67b6056972339438cb6b418f",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "689a3711b1b0eb49b578de7b",
            "destination": "uploads/images",
            "filename": "c8bcb4d10e53caebbac0ac74c8c4be27.jpg"
          }
        ],
        "_id": "67d02cf1b0ee2c2aa72ec670",
        "first_name": "Вікторія",
        "last_name": "Прозорова",
        "lng": "uk",
        "id": "67d02cf1b0ee2c2aa72ec670",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "67e2cbd5600d00c44df014c3",
            "destination": "uploads/images",
            "filename": "c583cd7d1bb505fa7d0101b827b895e2.jpg"
          }
        ],
        "_id": "67e2cbe857cc18c702854be4",
        "first_name": "Віктор",
        "last_name": "Гоголь",
        "lng": "uk",
        "id": "67e2cbe857cc18c702854be4",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "680243177b8c3d6b118c1c76",
            "destination": "uploads/images",
            "filename": "9bc81a1c7d08443f169102f7148e3cef.jpg"
          }
        ],
        "_id": "67e523be57cc18c7029ed65e",
        "first_name": "Наталія",
        "last_name": "Возна",
        "lng": "uk",
        "id": "67e523be57cc18c7029ed65e",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "662f88c0ef2529d489af4e48",
            "destination": "uploads/images",
            "filename": "9760d0da8ed6b3f884932f225343bfc9.jpg"
          }
        ],
        "_id": "5fae9c3294ea685ded215c55",
        "first_name": "Олександра",
        "last_name": "Мартиненко",
        "lng": "uk",
        "id": "5fae9c3294ea685ded215c55"
      },
      {
        "avatars": [
          {
            "_id": "65252c6cedf2b016685f87d0",
            "destination": "uploads/images",
            "filename": "490c9f87ae5441aa5e8559e19f7400fb.jpg"
          }
        ],
        "_id": "6523c9a7190b7f16627ff625",
        "first_name": "Дар'я",
        "last_name": "Васильманова",
        "lng": "uk",
        "id": "6523c9a7190b7f16627ff625"
      },
      {
        "avatars": [
          {
            "_id": "699db2ac7825c74ebc83903f",
            "destination": "uploads/images",
            "filename": "208d52c91aeb799ab91b88c281dc223b.jpg"
          }
        ],
        "_id": "66bcd67755a90fe6fccf0647",
        "lng": "uk",
        "first_name": "Андрій",
        "last_name": "Полонський",
        "id": "66bcd67755a90fe6fccf0647",
        "group_role": "coach"
      },
      {
        "avatars": [],
        "_id": "65e83714b3328c3d9dd2b34c",
        "first_name": "Сергій",
        "last_name": "Шуляк",
        "lng": "uk",
        "id": "65e83714b3328c3d9dd2b34c"
      },
      {
        "avatars": [
          {
            "_id": "68bf187d2c117784e790cd73",
            "destination": "uploads/images",
            "filename": "74629746fb697cd1f721e2281ac4282b.jpg"
          }
        ],
        "_id": "68bf19cdb43ad184711cf661",
        "lng": "uk",
        "first_name": "Роман",
        "last_name": "Гарматій",
        "id": "68bf19cdb43ad184711cf661",
        "group_role": "visitor"
      },
      {
        "avatars": [
          {
            "_id": "68d19431754baba27429323a",
            "destination": "uploads/images",
            "filename": "6b5676e00cc9aa7419c75bf49dde95da.jpg"
          }
        ],
        "_id": "68d19530d570c1a28c070748",
        "lng": "uk",
        "first_name": "Леонід",
        "last_name": "Маєвський",
        "id": "68d19530d570c1a28c070748",
        "group_role": "visitor"
      }
    ]
  },
  {
    "_id": "68712daee35248b87763fdf1",
    "type": "private",
    "last_message": {
      "message_id": "688a1ed4bbf31d2f70ea980d",
      "date": "2025-07-30T13:32:04.283Z",
      "text": "так, я відпишу їм про це, просто що мало людей ще займались цим дз ))",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "5f6e058ecfb9e504a1c98b12",
      "avatars": [
        {
          "_id": "6809f7a5b1e9acbe12ab944e",
          "destination": "uploads/images",
          "filename": "0f6e53ea8fd03c2fac8ad696439455b5.jpg"
        }
      ],
      "last_name": "Дворніков",
      "first_name": "Дмитро"
    }
  },
  {
    "_id": "6791eb5194f5deea9e2a6e84",
    "type": "group",
    "last_message": {
      "message_id": "685430f42340444851ead5ca",
      "date": "2025-06-19T15:47:00.730Z",
      "text": "Привіт! Я Саша, HR Hillel.\nЄ нова вакансія — Trainee/Junior Automation QA в компанії Inforce.\nМожливо, хтось якраз у пошуку:\n🔗 Деталі за посиланням\nhttps://lms.ithillel.ua/employment/vacancies#6853c5ab16874f837eae2643\nЯкщо потрібна допомога з резюме — пишіть в особісті 🙂",
      "images": [],
      "files": []
    },
    "group": {
      "type": "regular",
      "_id": "671a55a7793ce1e1899f3f77",
      "start_date": "2025-01-23T17:15:00.000Z",
      "course": {
        "title_uk": "QA Automation JavaScript",
        "title_en": "QA Automation JavaScript",
        "_id": "6465df6995f6b41718fb9c78",
        "title": "QA Automation JavaScript"
      },
      "lessons_moment": 0,
      "group_name": "QA Automation JavaScript (23.01.25)",
      "id": "671a55a7793ce1e1899f3f77"
    },
    "message_authors": [
      {
        "avatars": [
          {
            "_id": "67962199d6ef37ff4d483a7b",
            "destination": "uploads/images",
            "filename": "5e0003f78d25556afedb35b8db2db278.jpg"
          }
        ],
        "_id": "678576e19245b26fd061c730",
        "first_name": "Ірина",
        "last_name": "Степанець",
        "lng": "uk",
        "id": "678576e19245b26fd061c730"
      }
    ],
    "unread_messages": [],
    "unsent_message": "",
    "participants": [
      {
        "avatars": [
          {
            "_id": "67442c20a11053223cddf6aa",
            "destination": "uploads/images",
            "filename": "c674e79005b8a72c0145670a8d26145e.jpg"
          }
        ],
        "_id": "67442d5db327172248d112d9",
        "first_name": "Алла",
        "last_name": "Буфан",
        "lng": "uk",
        "id": "67442d5db327172248d112d9",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "6261bb11f36baa2f7873674d",
            "destination": "uploads/images",
            "filename": "126f83a2e736a25ceb6aaba3baa4bea1.jpg"
          }
        ],
        "_id": "6261bb4a9c4e8b2e80475c8b",
        "first_name": "Данило",
        "last_name": "Кука",
        "lng": "uk",
        "id": "6261bb4a9c4e8b2e80475c8b",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "6525928cedf2b0166860bc58",
            "destination": "uploads/images",
            "filename": "b6471fadd362281a52a6dfec30b1d245.jpg"
          }
        ],
        "_id": "65257d8d190b7f166285133d",
        "first_name": "Дмитро",
        "last_name": "Швець",
        "lng": "en",
        "id": "65257d8d190b7f166285133d",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "62598f56caff754c3a451be9",
            "destination": "uploads/images",
            "filename": "b2302fd6bd297296c8331cdbe2330eee.jpg"
          }
        ],
        "_id": "61309d45b1f3103fbc5afdcc",
        "first_name": "Ірина",
        "last_name": "Вакула",
        "lng": "uk",
        "id": "61309d45b1f3103fbc5afdcc",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "66ba17271f7e007dcad15555",
            "destination": "uploads/images",
            "filename": "0cae26779e7367bb13c30eaef30fe2d2.jpg"
          }
        ],
        "_id": "66a63ca084150597718da8b3",
        "first_name": "Карина",
        "last_name": "Лебедєва",
        "lng": "uk",
        "id": "66a63ca084150597718da8b3",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "652eaa035690714af7d276c1",
            "destination": "uploads/images",
            "filename": "3a8ac94b4d1acc096bea0783f56ec8b4.jpg"
          }
        ],
        "_id": "5f63b81aa000316423ed28d6",
        "last_name": "Шевченко",
        "first_name": "Анастасия",
        "lng": "uk",
        "id": "5f63b81aa000316423ed28d6",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "6789128e0a855061aa2921aa",
            "destination": "uploads/images",
            "filename": "c70266597b0606bf825bddc15592b6ef.jpg"
          }
        ],
        "_id": "618e60ec91ed252fff858ba4",
        "first_name": "Андрій",
        "last_name": "Пушай",
        "lng": "uk",
        "id": "618e60ec91ed252fff858ba4",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "678ccfc89f1705618ba83aec",
            "destination": "uploads/images",
            "filename": "9f3ece14f2c9f3151ea72c5a6e50813c.jpg"
          }
        ],
        "_id": "655772892a83d5778c50ddee",
        "first_name": "Oleksandra",
        "last_name": "Mladinova",
        "lng": "en",
        "id": "655772892a83d5778c50ddee",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "699db2ac7825c74ebc83903f",
            "destination": "uploads/images",
            "filename": "208d52c91aeb799ab91b88c281dc223b.jpg"
          }
        ],
        "_id": "66bcd67755a90fe6fccf0647",
        "lng": "uk",
        "first_name": "Андрій",
        "last_name": "Полонський",
        "id": "66bcd67755a90fe6fccf0647",
        "group_role": "coach"
      },
      {
        "avatars": [],
        "_id": "665cc04da7f1254e8537cfef",
        "first_name": "Polina",
        "last_name": "Shuhaieva",
        "lng": "en",
        "id": "665cc04da7f1254e8537cfef",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "66a90b95b4fdd49568633597",
            "destination": "uploads/images",
            "filename": "43dfec12f881548d1746e526d4a967f3.jpg"
          }
        ],
        "_id": "66a7acb6616947cf0a3f38f8",
        "first_name": "Марина",
        "last_name": "Латиш",
        "lng": "uk",
        "id": "66a7acb6616947cf0a3f38f8",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "695d593bbe9c746004d45c40",
            "destination": "uploads/images",
            "filename": "b1b423718168564e7814096ee0d5d261.jpg"
          }
        ],
        "_id": "65128cf4781fe044eb70d714",
        "first_name": "Iryna",
        "last_name": "Hryhorieva",
        "lng": "uk",
        "id": "65128cf4781fe044eb70d714",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "652d2e46fe5ff249c7b8b885",
            "destination": "uploads/images",
            "filename": "7ef91112a338e7975c603506223bf30f.jpg"
          }
        ],
        "_id": "6521789acfafa22b130966db",
        "first_name": "Віктор",
        "last_name": "Шматко",
        "lng": "uk",
        "id": "6521789acfafa22b130966db",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "67e82f4d6aba7d86d8e0602b",
            "destination": "uploads/images",
            "filename": "e46eebb971dac5311b0267694bf7e77d.jpg"
          }
        ],
        "_id": "6564ddad6530d8449103af5f",
        "first_name": "Марія",
        "last_name": "Давидова",
        "lng": "uk",
        "id": "6564ddad6530d8449103af5f",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "67921905f57dcdafb28b0397",
            "destination": "uploads/images",
            "filename": "eac6dca7c3f8ca045a85b7eb1652b68a.jpg"
          }
        ],
        "_id": "677d40396e08d53da2182afe",
        "first_name": "Тетяна",
        "last_name": "Рудченко",
        "lng": "uk",
        "id": "677d40396e08d53da2182afe",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "677eab02fe471dadb9e9e64f",
            "destination": "uploads/images",
            "filename": "74727d5a952fbb85e282a8188934513b.jpg"
          }
        ],
        "_id": "677eab36c494ecad31f9dbb3",
        "first_name": "Андрій",
        "last_name": "Поштарук",
        "lng": "uk",
        "id": "677eab36c494ecad31f9dbb3",
        "group_role": "student"
      },
      {
        "avatars": [],
        "_id": "678121803cd6256d07dc8dae",
        "first_name": "Станіслав",
        "last_name": "Войденко",
        "lng": "uk",
        "id": "678121803cd6256d07dc8dae",
        "group_role": "student"
      },
      {
        "avatars": [],
        "_id": "678a61afa3cab65f0ad15ddd",
        "first_name": "Максим",
        "last_name": "Пешко",
        "lng": "uk",
        "id": "678a61afa3cab65f0ad15ddd",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "662f88c0ef2529d489af4e48",
            "destination": "uploads/images",
            "filename": "9760d0da8ed6b3f884932f225343bfc9.jpg"
          }
        ],
        "_id": "5fae9c3294ea685ded215c55",
        "first_name": "Олександра",
        "last_name": "Мартиненко",
        "lng": "uk",
        "id": "5fae9c3294ea685ded215c55"
      },
      {
        "avatars": [
          {
            "_id": "65252c6cedf2b016685f87d0",
            "destination": "uploads/images",
            "filename": "490c9f87ae5441aa5e8559e19f7400fb.jpg"
          }
        ],
        "_id": "6523c9a7190b7f16627ff625",
        "first_name": "Дар'я",
        "last_name": "Васильманова",
        "lng": "uk",
        "id": "6523c9a7190b7f16627ff625"
      },
      {
        "avatars": [
          {
            "_id": "67ae5a6c2b815bc039880723",
            "destination": "uploads/images",
            "filename": "84acfebedce6f41c595f0a5b14e19e0a.jpg"
          }
        ],
        "_id": "66939d7b368fa4da02f83e63",
        "first_name": "Kateryna",
        "last_name": "Kharchenko",
        "lng": "uk",
        "id": "66939d7b368fa4da02f83e63",
        "group_role": "student"
      },
      {
        "avatars": [],
        "_id": "5babce64c50797181542c669",
        "first_name": "Ольга",
        "last_name": "Іванюта",
        "lng": "uk",
        "id": "5babce64c50797181542c669",
        "group_role": "student"
      },
      {
        "avatars": [
          {
            "_id": "68bf187d2c117784e790cd73",
            "destination": "uploads/images",
            "filename": "74629746fb697cd1f721e2281ac4282b.jpg"
          }
        ],
        "_id": "68bf19cdb43ad184711cf661",
        "lng": "uk",
        "first_name": "Роман",
        "last_name": "Гарматій",
        "id": "68bf19cdb43ad184711cf661",
        "group_role": "visitor"
      },
      {
        "avatars": [
          {
            "_id": "6ab19040659f7c8f86dbfaac",
            "destination": "uploads/images",
            "filename": "ca7787956b4b1ef2f063a8814b3d3410.jpg"
          }
        ],
        "_id": "68c31d9bae29cd79f4dcf625",
        "lng": "uk",
        "first_name": "Максим",
        "last_name": "Дроздовський",
        "id": "68c31d9bae29cd79f4dcf625",
        "group_role": "visitor"
      },
      {
        "avatars": [
          {
            "_id": "68d19431754baba27429323a",
            "destination": "uploads/images",
            "filename": "6b5676e00cc9aa7419c75bf49dde95da.jpg"
          }
        ],
        "_id": "68d19530d570c1a28c070748",
        "lng": "uk",
        "first_name": "Леонід",
        "last_name": "Маєвський",
        "id": "68d19530d570c1a28c070748",
        "group_role": "visitor"
      }
    ]
  },
  {
    "_id": "67d1e983446df99e76feed55",
    "type": "private",
    "last_message": {
      "message_id": "683d8907d003074aaa3eb171",
      "date": "2025-06-02T11:20:39.581Z",
      "text": "дякую за гарний відгук, головне що б було корисно і зрозуміло вам =) успіхів!",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "6564ddad6530d8449103af5f",
      "avatars": [
        {
          "_id": "67e82f4d6aba7d86d8e0602b",
          "destination": "uploads/images",
          "filename": "e46eebb971dac5311b0267694bf7e77d.jpg"
        }
      ],
      "first_name": "Марія",
      "last_name": "Давидова"
    }
  },
  {
    "_id": "67a0c4c6839420a2f18e3315",
    "type": "private",
    "last_message": {
      "message_id": "683961c258a4144788e57b62",
      "date": "2025-05-30T07:44:02.594Z",
      "text": "+",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "678a61afa3cab65f0ad15ddd",
      "avatars": [],
      "first_name": "Максим",
      "last_name": "Пешко"
    }
  },
  {
    "_id": "67f00d8d70947da018bae51a",
    "type": "private",
    "last_message": {
      "message_id": "6820c7e1ea45fed21dc98ab0",
      "date": "2025-05-11T15:53:05.373Z",
      "text": "От воно за цей перший відповідає автоматично",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "67442d5db327172248d112d9",
      "avatars": [
        {
          "_id": "67442c20a11053223cddf6aa",
          "destination": "uploads/images",
          "filename": "c674e79005b8a72c0145670a8d26145e.jpg"
        }
      ],
      "first_name": "Алла",
      "last_name": "Буфан"
    }
  },
  {
    "_id": "66dea8e8a1308168a7e539cf",
    "type": "private",
    "last_message": {
      "message_id": "681c7f9e73b19b2bdd7aeca5",
      "date": "2025-05-08T09:55:42.503Z",
      "text": "але думаю що в будь якому випадку дадуть вам сертифікат",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "66939d7b368fa4da02f83e63",
      "avatars": [
        {
          "_id": "67ae5a6c2b815bc039880723",
          "destination": "uploads/images",
          "filename": "84acfebedce6f41c595f0a5b14e19e0a.jpg"
        }
      ],
      "first_name": "Kateryna",
      "last_name": "Kharchenko"
    }
  },
  {
    "_id": "6794ebadd6ef37ff4d3fe84a",
    "type": "private",
    "last_message": {
      "message_id": "680768a826092a2027dcc5e2",
      "date": "2025-04-22T10:00:08.413Z",
      "text": "в плеврайті ось це до конфігу додати що б воно автоматом прокидалось",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "65257d8d190b7f166285133d",
      "avatars": [
        {
          "_id": "6525928cedf2b0166860bc58",
          "destination": "uploads/images",
          "filename": "b6471fadd362281a52a6dfec30b1d245.jpg"
        }
      ],
      "first_name": "Дмитро",
      "last_name": "Швець"
    }
  },
  {
    "_id": "679a6993f206be695c91d8b9",
    "type": "private",
    "last_message": {
      "message_id": "67f9383c0d1dab3a95eb0a32",
      "date": "2025-04-11T15:41:48.409Z",
      "text": "дякую",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "677d40396e08d53da2182afe",
      "avatars": [
        {
          "_id": "67921905f57dcdafb28b0397",
          "destination": "uploads/images",
          "filename": "eac6dca7c3f8ca045a85b7eb1652b68a.jpg"
        }
      ],
      "first_name": "Тетяна",
      "last_name": "Рудченко"
    }
  },
  {
    "_id": "67d724c22fc8977577cbeedf",
    "type": "private",
    "last_message": {
      "message_id": "67db4950c4b35b144b838f0b",
      "date": "2025-03-19T22:46:40.912Z",
      "text": "14 є там",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "618e60ec91ed252fff858ba4",
      "avatars": [
        {
          "_id": "6789128e0a855061aa2921aa",
          "destination": "uploads/images",
          "filename": "c70266597b0606bf825bddc15592b6ef.jpg"
        }
      ],
      "first_name": "Андрій",
      "last_name": "Пушай"
    }
  },
  {
    "_id": "66d9be2f0748bfa072dd80cc",
    "type": "private",
    "last_message": {
      "message_id": "67dab085315f10175ee84a51",
      "date": "2025-03-19T11:54:45.828Z",
      "text": "Дуже дякую =) Гарного дня",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "665cc04da7f1254e8537cfef",
      "avatars": [],
      "first_name": "Polina",
      "last_name": "Shuhaieva"
    }
  },
  {
    "_id": "67d300966c6bab761c2a7326",
    "type": "private",
    "last_message": {
      "message_id": "67d8258fabd8bf75f5857cf3",
      "date": "2025-03-17T13:37:19.364Z",
      "text": "і це все =)",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "678576e19245b26fd061c730",
      "avatars": [
        {
          "_id": "67962199d6ef37ff4d483a7b",
          "destination": "uploads/images",
          "filename": "5e0003f78d25556afedb35b8db2db278.jpg"
        }
      ],
      "first_name": "Ірина",
      "last_name": "Степанець"
    }
  },
  {
    "_id": "67cf0c0277be192aa6492ffe",
    "type": "private",
    "last_message": {
      "message_id": "67d425a52fc8977577afe614",
      "date": "2025-03-14T12:48:37.406Z",
      "text": "дякую, виглядає добре =)",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "678121803cd6256d07dc8dae",
      "avatars": [],
      "first_name": "Станіслав",
      "last_name": "Войденко"
    }
  },
  {
    "_id": "679bb39909a4b022e269548b",
    "type": "private",
    "last_message": {
      "message_id": "67d306e7e91c577570a5c5ed",
      "date": "2025-03-13T16:25:11.083Z",
      "text": "Супер ))",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "655772892a83d5778c50ddee",
      "avatars": [
        {
          "_id": "678ccfc89f1705618ba83aec",
          "destination": "uploads/images",
          "filename": "9f3ece14f2c9f3151ea72c5a6e50813c.jpg"
        }
      ],
      "first_name": "Oleksandra",
      "last_name": "Mladinova"
    }
  },
  {
    "_id": "67ce99d12c793a2b0155e98e",
    "type": "private",
    "last_message": {
      "message_id": "67ceab5f2c793a2b01573de9",
      "date": "2025-03-10T09:05:35.077Z",
      "text": "супер, дякую)",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "6261bb4a9c4e8b2e80475c8b",
      "avatars": [
        {
          "_id": "6261bb11f36baa2f7873674d",
          "destination": "uploads/images",
          "filename": "126f83a2e736a25ceb6aaba3baa4bea1.jpg"
        }
      ],
      "first_name": "Данило",
      "last_name": "Кука"
    }
  },
  {
    "_id": "679756a8c3f1a0018ae06b48",
    "type": "private",
    "last_message": {
      "message_id": "67bccaf117ebe57e51057a0d",
      "date": "2025-02-24T19:39:29.683Z",
      "text": "простотип прибирати не можна =)",
      "images": [],
      "files": []
    },
    "unread_messages": [],
    "unsent_message": "",
    "user": {
      "_id": "67865cc7af5b996f98ebf26f",
      "avatars": [
        {
          "_id": "6797919c559d3979759ca587",
          "destination": "uploads/images",
          "filename": "8627bbdc37583bf53f417c1db7f6f866.jpg"
        }
      ],
      "first_name": "Владислав",
      "last_name": "Андрусик"
    }
  }
]

const groupChats = chatsArray.filter(chat => chat.type === "group");
const groupChatIds = groupChats.map(chat => ({id: chat._id, name: chat.group.group_name}));
console.log(groupChatIds);
