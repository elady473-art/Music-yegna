document.addEventListener("DOMContentLoaded", () => {

  /* ================= DATA ================= */
  const songs = [
    { id:1, title:"Beseba Deraja", artist:"Teddy Afro", cat:"teddyafro", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYh9t-r3Av5Izu359iX2uCFGZUHn67xtuO_-UY2a0CRQ&s=10", src:"https://soundcloud.com/user-457081092/fikir-aster-aweke?si=be228df21dc04146a2e499ef28b010a4&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing.mp3", plays:437 },
    { id:2, title:"Abebayosh", artist:"Teddy Afro", cat:"teddyafro", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS033AAqb-IhKEqajnPfxAUWRKrn7IQudmrFYNGRurAgQ&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", plays:474 },
    { id:3, title:"Monalisa", artist:"Teddy Afro", cat:"teddyafro", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnXlQVilBdHsXNZA_-D8yz8-EmbqMMBFh3iAfr11RtRQ&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", plays:511 },
    { id:4, title:"Lambadina", artist:"Teddy Afro", cat:"teddyafro", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR34uVHN6cIV6eq8wRv6lOGpWjeDiGerL1GnuOuLesh3w&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", plays:548 },
    { id:5, title:"Marina Taf", artist:"Teddy Afro", cat:"teddyafro", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2HOg_nSq6TUQgTlg64gnI1pJMlQ1M12Yx2p0uy053nw&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", plays:585 },
    { id:6, title:"Tezeta", artist:"Eyob Mekonnen", cat:"eyob", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqGOp5FgvwD1EYYa5bZ2bckyfvxZVhhzvGrL7Vit5fCA&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", plays:622 },
    { id:7, title:"Nafkot", artist:"Eyob Mekonnen", cat:"eyob", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWJB_1-QAI5X9US7Wajugh8u4Cb2WS-dY5jhTPUXOZFg&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3", plays:659 },
    { id:8, title:"Yehagere Shita", artist:"Eyob Mekonnen", cat:"eyob", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSTdZTi2gENm-kULGXRz7dPOlbqyVEIoUNq9DH6QGi-w&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", plays:696 },
    { id:9, title:"Ende Kal", artist:"Eyob Mekonnen", cat:"eyob", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhZ-NwxH85gBZp5oHNCn0t27AlsQrXpb0552xgJjAaIQ&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3", plays:733 },
    { id:10, title:"Sew Arif", artist:"Eyob Mekonnen", cat:"eyob", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFC-ONcpzkt5ifQGjKyvvmvKW28uuED-8jilHpT8gvog&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", plays:770 },
    { id:11, title:"Ager Betam", artist:"Eyob Mekonnen", cat:"eyob", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsM2dyLq_3n9etBn9NP2tLNgVYk2cnvOO1ubkCf4-nOg&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3", plays:807 },
    { id:12, title:"Yenor Endate", artist:"Eyob Mekonnen", cat:"eyob", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzAm9-dDkV6hmqHlZh6XT7mqv6BknHoKZbvsK6ZUUbUA&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3", plays:844 },
    { id:13, title:"Ethiopia", artist:"Eyob Mekonnen", cat:"eyob", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1znjplQIDmHjWW26NDWLZJbwLivADTqV7IAwReuNy1w&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3", plays:881 },
    { id:14, title:"Merkato Sefere", artist:"Abdu Kiar", cat:"abdukiar", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeei0MYp-ecvckXYKklgllbzjIGXsWjrIUNpDJjfoz2Q&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3", plays:918 },
    { id:15, title:"Fikir Beamargna", artist:"Abdu Kiar", cat:"abdukiar", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgypNCbr_4v3wrhchA5Rmw2Yh238HwY5ONrGcvyp-Eaw&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3", plays:955 },
    { id:16, title:"Minew Shewa", artist:"Abdu Kiar", cat:"abdukiar", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAeo1D2zxPWma-H4EwUwVwRBIkf3CCIV2RwetkGutPQg&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3", plays:992 },
    { id:17, title:"Tikur Anbessa", artist:"Abdu Kiar", cat:"abdukiar", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf9JR-eoXDb8d5ytjbgAhgtAZn-FzD4yeKzTdPklgnMA&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", plays:1029 },
    { id:18, title:"Ethio Romantic", artist:"Abdu Kiar", cat:"abdukiar", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQselZD_sFN65t0RykvBUsfFH2v3q_d7Bv3yTPYO4s4A&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", plays:1066 },
    { id:19, title:"Yene Mar", artist:"Abdu Kiar", cat:"abdukiar", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqa-6TewJ0VJ7MGzz7OQCpNcV7ZCnS0LJRzbrFPi_QLw&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", plays:1103 },
    { id:20, title:"Gizie", artist:"Abdu Kiar", cat:"abdukiar", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrvc4saeFk3DUHHWCtwWXCKCSR8S8LLl0Zs4teCP9xLA&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", plays:1140 },
    { id:21, title:"Ychalal", artist:"Abdu Kiar", cat:"abdukiar", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwX1a5BaN0NoETSwc0GNdihWjTmhOUd4Y1xTdmJtiyuQ&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", plays:1177 },
    { id:22, title:"Altelashim", artist:"Abdu Kiar", cat:"abdukiar", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz7fl36UFDTjjG-YPYcSz3VueSkDNBg61DpkRSbQYPHg&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", plays:1214 },
    { id:23, title:"Ethiopian Romantic", artist:"Abdu Kiar", cat:"abdukiar", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYv6Z4cRaIpE_1xWJLAAD7jL9KTIvLYpOY-fg5qz1oDw&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3", plays:1251 },
    { id:24, title:"Weye Weye", artist:"Abdu Kiar", cat:"abdukiar", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgNxWAoo0vyAxHwgGulSnWP6RwMOdDegFC2iiGHmVFpQ&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", plays:1288 },
    { id:25, title:"Papapa", artist:"Abdu Kiar", cat:"abdukiar", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSREKpSry8kMQEkZ05GOMgmEC40eLZwHSDNqHF_rUX3vw&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3", plays:1325 },
    { id:26, title:"Addis Aba", artist:"Abdu Kiar", cat:"abdukiar", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5FZrcOmCvBYKN5EoemiB7RacSuys5nETsdO3gphZfUA&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", plays:1362 },
    { id:27, title:"Anleyaym", artist:"Tamrat Desta", cat:"tamratdesta", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShy-fSMLprxauH6W7l2tj2Telt5vge0t1bLlT7qCdiwA&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3", plays:1399 },
    { id:28, title:"Hakime Nesh", artist:"Tamrat Desta", cat:"tamratdesta", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtm9MsT7LunI_RVOr01MGzHuKG3PBBfYFblHJJKKD5iw&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3", plays:1436 },
    { id:29, title:"Lemn Yelegnm Alsh", artist:"Tamrat Desta", cat:"tamratdesta", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZGQLrL0XCUPJqruIQJEu4Jdvzwbchvph_RwY5tqAtpw&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3", plays:1473 },
    { id:30, title:"Aykebdim Wey", artist:"Tamrat Desta", cat:"tamratdesta", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyQrYhk0d6OcaXUKklEY43HGEZgmVbWcoyB-eEYXDsag&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3", plays:1510 },
    { id:31, title:"Yelben", artist:"Tamrat Desta", cat:"tamratdesta", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_lKJ2vfKM4tTex7cqGw0evvA3kgn-CG8kF2RaZcu_DQ&s", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3", plays:1547 },
    { id:32, title:"Igna New Mayet", artist:"Tamrat Desta", cat:"tamratdesta", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7Z9uafWNEipcSgjUeRzmGQZviV213NcKJaz6rsG_Iwg&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3", plays:1584 },
    { id:33, title:"Inde Yhuda", artist:"Tamrat Desta", cat:"tamratdesta", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDE7os1gqdKP4rn0W_S2UAFs8tb_cYKRvS5qIDeJQ0Tw&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", plays:1621 },
    { id:34, title:"Keza Sefer", artist:"Tamrat Desta", cat:"tamratdesta", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJN_GOysx829sE0yW9TgqWxqZtKF69jujf0oRKDuULyA&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", plays:1658 },
    { id:35, title:"Alhedm", artist:"Tamrat Desta", cat:"tamratdesta", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy8M7WTQysZsaPcoOtX9WydjnzXqyJ_nNoAnHb1wOD4Q&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", plays:1695 },
    { id:36, title:"Eskesher", artist:"Sayat Demssie", cat:"sayatdemssie", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYJJXYnA76kh6tg4fXE3KXTlrh4PClReD7BEkek48_WA&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", plays:1732 },
    { id:37, title:"Tew Maneh", artist:"Sayat Demssie", cat:"sayatdemssie", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjtSzNPW5QgERjp49AM3V2oTQOs3tZ3SWyw-QsVWke6Q&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", plays:1769 },
    { id:38, title:"Hasabun Mesrek", artist:"Sayat Demssie", cat:"sayatdemssie", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjToe2dBF_nhsgbpuKebZndcoyqYBs2dbTu98ybz-umQ&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", plays:1806 },
    { id:39, title:"Endelijinete", artist:"Sayat Demssie", cat:"sayatdemssie", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2Eybv0Wk0CfgBCPOL8xAZboinhb1htAoEsADgUjbMTg&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3", plays:1843 },
    { id:40, title:"Yehager Kasma", artist:"Sayat Demssie", cat:"sayatdemssie", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-NUEmzCIkMKOYiWVB-oJDMmrTz20rerlk0FQ2l1jp_A&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", plays:1880 },
    { id:41, title:"Ayasasbegem", artist:"Sayat Demssie", cat:"sayatdemssie", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFuWDmEmfRnm65WOM0M6CqmSz_RNdhPAYxtCW3qCCcQA&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3", plays:1917 },
    { id:42, title:"Ayne Siyayeh", artist:"Sayat Demssie", cat:"sayatdemssie", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKTYkBsvPUbUIAmNzei9VFB2DTUIj06yBZUg-53bNMsg&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", plays:1954 },
    { id:43, title:"Yet Nesh Wodaje", artist:"Sayat Demssie", cat:"sayatdemssie", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzHOQeD1Ct2ScSbNrTD_PR1F36ROaFKJ55358ujNyONQ&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3", plays:1991 },
    { id:44, title:"Mikit Stegne", artist:"Sayat Demssie", cat:"sayatdemssie", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuRlVNIS0DyAiyD-KM9WHfwd-YQ0MIqo_TySduEQP2Fg&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3", plays:2028 },
    { id:45, title:"Kenie Gar New", artist:"Sayat Demssie", cat:"sayatdemssie", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4obZsV_9ZDzB9BmU5UPqu8qXl7_AT3ziN6C3A8a4Cbw&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3", plays:2065 },
    { id:46, title:"Teteyeki Zaret", artist:"Ahmed", cat:"ahmed", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ10HLgf6XAYVHkvEHb6DNQHPGySWfzf3zDR2ivg2Bo1w&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3", plays:2102 },
    { id:47, title:"Dinbi", artist:"Ahmed", cat:"ahmed", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE-EdPcQ95Z20wEd3buEVXdYC9_4spq_fuxy7Go5mfZA&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3", plays:2139 },
    { id:48, title:"Aywashegnim", artist:"Abeba Desalegn", cat:"abebadesalegn", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfptTLN8WSjp0f6PF1Kse0eDD80ml3vj-OFZpYrBoGRw&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3", plays:2176 },
    { id:49, title:"Askenagn", artist:"Abeba Desalegn", cat:"abebadesalegn", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8HOyMiNjN5vFXol370uzmFxxzQi5YgvcqNmqwlBvFzA&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", plays:2213 },
    { id:50, title:"Alemiknyat", artist:"Abeba Desalegn", cat:"abebadesalegn", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWPVa57z6s1Mb2jkfX_IiMYuc1HRJB510_jUYRgorhaA&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", plays:2250 },
    { id:51, title:"Sergih Lay Neberkugn", artist:"Abeba Desalegn", cat:"abebadesalegn", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFyBLzD7ntW3Z_cSZGGXtExvNuRWBEv6M7YNvXdsHkDQ&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", plays:2287 },
    { id:52, title:"Liju Yene New", artist:"Abeba Desalegn", cat:"abebadesalegn", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvqP2CJlKIs7xZfm_Qls8yhNet5bZXeCIxc0E_1QV-NQ&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", plays:2324 },
    { id:53, title:"Wenchifhn Sitegn", artist:"Abeba Desalegn", cat:"abebadesalegn", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyKBPbFFP9QAZrprbD5OKmfE1y8lsDiI6JaZtA2J7GiQ&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", plays:2361 },
    { id:54, title:"Moteh Bayne Endalay", artist:"Abeba Desalegn", cat:"abebadesalegn", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBlZCvEMLSblFO9qgYy7NWjPf-K2x3WSGdkJ7-srPwfw&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", plays:2398 },
    { id:55, title:"Dihinet", artist:"Abeba Desalegn", cat:"abebadesalegn", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTWtkG3u-LBgsBpCzRza6K4azata1Bx1MQgAy448wyUg&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3", plays:2435 },
    { id:56, title:"Yanten Mewded", artist:"Abeba Desalegn", cat:"abebadesalegn", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo4Uwc23hC3xjBTRMFFYbAuvkY8g8G8Fo-6uLJKyVJbw&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", plays:2472 },
    { id:57, title:"Min Tesemah", artist:"Abeba Desalegn", cat:"abebadesalegn", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbyQQBeN5FAEePvNr-91oJOjrVsCUz69Aq8ygfL2pMuQ&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3", plays:2509 },
    { id:58, title:"Shegiye", artist:"Rophnan", cat:"rophnan", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREV8LLuW4aUOC_qp_RLdyegEmTxw15qt2j7ItxuNjyLg&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", plays:2546 },
    { id:59, title:"Tesfa", artist:"Rophnan", cat:"rophnan", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzdlvlkfJJKm7crHG9WmRKgQzHN1a8r6UJDkW8RzaCwQ&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3", plays:2583 },
    { id:60, title:"Yelomi (feat. Harmonize)", artist:"Rophnan", cat:"rophnan", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEIM9FBNdklZhOXYjeGvtskaJQ01BLcMVu30T8_Bepag&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3", plays:420 },
    { id:61, title:"Nor", artist:"Rophnan", cat:"rophnan", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT76ZsZe1zc-MuFlyO00uOxVmX5A0zm2AlxwYKSSeU0iw&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3", plays:457 },
    { id:62, title:"Pele", artist:"Rophnan", cat:"rophnan", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE5qKqYb4a3zH8ETDN7IZfR77vuU1TQ0BDGvZe_ckNew&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3", plays:494 },
    { id:63, title:"Amen", artist:"Rophnan", cat:"rophnan", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-6s4X4eU6msxtr6Uqre_ug9QziCtQNhwv6KCBxS5-Mw&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3", plays:531 },
    { id:64, title:"Wegahta", artist:"Rophnan", cat:"rophnan", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-px1tkNcfOTZG3_BtiOwMY-JFv5kMwjjLchmOX7IS1A&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3", plays:568 },
    { id:65, title:"Kebad", artist:"Temesgen G/Egzabher", cat:"temesgengegzabher", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaiob5XlsvSOLSzVABGiPE8_a4gba5xRAmsj7A-gobXQ&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", plays:605 },
    { id:66, title:"Ketema", artist:"Temesgen G/Egzabher", cat:"temesgengegzabher", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPsxkJhkxlzJBi4TaGO0enyk9U-pKJNNrDeEyrRWXZqA&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", plays:642 },
    { id:67, title:"Ayamrm Wey", artist:"Temesgen G/Egzabher", cat:"temesgengegzabher", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBUS1a_ap7viScyS1WI3SModS6D_UiJW5L2vUMLtwXwA&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", plays:679 },
    { id:68, title:"Kalat", artist:"Temesgen G/Egzabher", cat:"temesgengegzabher", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBsEAsve8I8a4YSJ49oSKeLAcb4NHUYdkItNMXzp5Mfg&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", plays:716 },
    { id:69, title:"Korahubesh", artist:"Temesgen G/Egzabher", cat:"temesgengegzabher", art:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR08nk-5UhK12qw9qVhYAw0j4OF61B-4xCLDZaj9miyZg&s=10", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", plays:753 },
  ];
const catNames = {
    teddyafro:"Teddy Afro",
    eyob:"Eyob Mekonnen",
    abdukiar:"Abdu Kiar",
    tamratdesta:"Tamrat Desta",
    sayatdemssie:"Sayat Demssie",
    ahmed:"Ahmed",
    abebadesalegn:"Abeba Desalegn",
    rophnan:"Rophnan",
    temesgengegzabher:"Temesgen G/Egzabher",
  };
 
  /* ================= STATE ================= */
  let queue = songs;            // the currently active ordered list of songs
  let currentIndex = -1;
  let isPlaying = false;
  let autoplayNext = true;
  let shuffleOn = false;
  let liked = new Set();
 
  /* ================= ELEMENTS ================= */
  const audio = document.getElementById("audio");
  const vinyl = document.getElementById("vinyl");
  const npArt = document.getElementById("npArt");
  const npTitle = document.getElementById("npTitle");
  const npArtist = document.getElementById("npArtist");
  const playBtn = document.getElementById("playBtn");
  const playIcon = document.getElementById("playIcon");
  const pauseIcon = document.getElementById("pauseIcon");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const shuffleBtn = document.getElementById("shuffleBtn");
  const repeatBtn = document.getElementById("repeatBtn");
  const likeBtn = document.getElementById("likeBtn");
  const progress = document.getElementById("progress");
  const curTime = document.getElementById("curTime");
  const durTime = document.getElementById("durTime");
  const volume = document.getElementById("volume");
 
  /* ================= RENDER: HOME GRID ================= */
  const homeGrid = document.getElementById("homeGrid");
 
  function renderHomeGrid(filter = "all") {
    const list = filter === "all" ? songs : songs.filter(s => s.cat === filter);
    homeGrid.innerHTML = list.map(s => `
      <div class="song-card ${isCurrentSong(s) ? "playing" : ""}" data-id="${s.id}">
        <div class="art">
          <img src="${s.art}" alt="${s.title} cover" loading="lazy">
          <div class="play-overlay">
            <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg>
          </div>
          <div class="card-progress-track"><div class="card-progress-fill" data-card-progress-for="${s.id}"></div></div>
        </div>
        <div class="card-footer">
          <div class="card-text">
            <h3>${s.title}</h3>
            <p>${s.artist}</p>
          </div>
          <button class="card-like ${liked.has(s.id) ? "liked" : ""}" data-like-id="${s.id}" aria-label="Toggle favourite">
            <svg viewBox="0 0 24 24" fill="none"><path d="M12 20s-7.5-4.6-9.8-9C.6 7.7 2 4 5.7 4c2 0 3.6 1.2 4.3 2.7C10.7 5.2 12.3 4 14.3 4 18 4 19.4 7.7 17.8 11c-2.3 4.4-9.8 9-9.8 9Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>
          </button>
        </div>
      </div>
    `).join("");
 
    homeGrid.querySelectorAll(".song-card").forEach(card => {
      card.addEventListener("click", () => playSongById(Number(card.dataset.id), songs));
    });
    homeGrid.querySelectorAll(".card-like").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleLike(Number(btn.dataset.likeId));
      });
    });
  }
 
  document.getElementById("categoryChips").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    renderHomeGrid(chip.dataset.cat);
  });
 
  /* ================= RENDER: SONG ROW (shared by Popular / Playlist) ================= */
  function songRowHTML(s, index, listRef) {
    const isLiked = liked.has(s.id);
    return `
      <div class="song-row ${isCurrentSong(s) ? "playing" : ""}" data-id="${s.id}">
        <span class="row-index">${index + 1}</span>
        <div class="eq"><span></span><span></span><span></span></div>
        <img class="row-art" src="${s.art}" alt="${s.title} cover" loading="lazy">
        <div class="row-meta">
          <h4>${s.title}</h4>
          <p>${s.artist}</p>
          <div class="row-progress-track"><div class="row-progress-fill" data-row-progress-for="${s.id}"></div></div>
        </div>
        <span class="row-cat">${catNames[s.cat]}</span>
        <button class="row-like ${isLiked ? "liked" : ""}" data-like-id="${s.id}" aria-label="Toggle favourite">
          <svg viewBox="0 0 24 24" fill="none"><path d="M12 20s-7.5-4.6-9.8-9C.6 7.7 2 4 5.7 4c2 0 3.6 1.2 4.3 2.7C10.7 5.2 12.3 4 14.3 4 18 4 19.4 7.7 17.8 11c-2.3 4.4-9.8 9-9.8 9Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>
        </button>
        <span class="row-duration">--:--</span>
      </div>
    `;
  }
 
  function attachRowHandlers(container, listRef) {
    container.querySelectorAll(".song-row").forEach(row => {
      row.addEventListener("click", () => playSongById(Number(row.dataset.id), listRef));
    });
    container.querySelectorAll(".row-like").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleLike(Number(btn.dataset.likeId));
      });
    });
  }
 
  /* ================= FAVOURITES ================= */
  function toggleLike(id) {
    liked.has(id) ? liked.delete(id) : liked.add(id);
    if (currentIndex !== -1 && queue[currentIndex].id === id) {
      likeBtn.classList.toggle("liked", liked.has(id));
    }
    renderAll();
  }
 
  /* ================= RENDER: POPULAR ================= */
  const popularList = document.getElementById("popularList");
  function renderPopular() {
    const sorted = [...songs].sort((a, b) => b.plays - a.plays);
    popularList.innerHTML = sorted.map((s, i) => songRowHTML(s, i, sorted)).join("");
    attachRowHandlers(popularList, sorted);
  }
 
  /* ================= RENDER: CATEGORY GROUPS ================= */
  const categoryGroups = document.getElementById("categoryGroups");
  function renderCategoryGroups() {
    const cats = Object.keys(catNames);
    categoryGroups.innerHTML = cats.map(cat => {
      const list = songs.filter(s => s.cat === cat);
      return `
        <div class="category-group">
          <h2><span class="dot"></span>${catNames[cat]}</h2>
          <div class="song-list" data-cat="${cat}">
            ${list.map((s, i) => songRowHTML(s, i, list)).join("")}
          </div>
        </div>
      `;
    }).join("");
 
    cats.forEach(cat => {
      const list = songs.filter(s => s.cat === cat);
      const container = categoryGroups.querySelector(`.song-list[data-cat="${cat}"]`);
      attachRowHandlers(container, list);
    });
  }
 
  /* ================= RENDER: PLAYLIST ================= */
  const playlistList = document.getElementById("playlistList");
  function renderPlaylist() {
    playlistList.innerHTML = songs.map((s, i) => songRowHTML(s, i, songs)).join("");
    attachRowHandlers(playlistList, songs);
  }
 
  /* ================= RENDER: FAVOURITES ================= */
  const favouritesList = document.getElementById("favouritesList");
  const favEmpty = document.getElementById("favEmpty");
  function renderFavourites() {
    const favSongs = songs.filter(s => liked.has(s.id));
    favEmpty.hidden = favSongs.length !== 0;
    favouritesList.innerHTML = favSongs.map((s, i) => songRowHTML(s, i, favSongs)).join("");
    attachRowHandlers(favouritesList, favSongs);
  }
 
  function isCurrentSong(s) {
    return currentIndex >= 0 && queue[currentIndex] && queue[currentIndex].id === s.id;
  }
 
  function renderAll() {
    const activeChip = document.querySelector(".chip.active");
    renderHomeGrid(activeChip ? activeChip.dataset.cat : "all");
    renderPopular();
    renderCategoryGroups();
    renderPlaylist();
    renderFavourites();
  }
 
  /* ================= PLAYBACK ================= */
  function playSongById(id, listRef) {
    queue = listRef;
    const index = queue.findIndex(s => s.id === id);
    if (index === -1) return;
    loadTrack(index);
    playAudio();
  }
 
  function loadTrack(index) {
    currentIndex = index;
    const song = queue[currentIndex];
    audio.src = song.src;
    npArt.src = song.art;
    npTitle.textContent = song.title;
    npArtist.textContent = song.artist;
    likeBtn.classList.toggle("liked", liked.has(song.id));
    progress.value = 0;
    updateProgressFill(0);
    renderAll();
  }
 
  function playAudio() {
    audio.play();
    isPlaying = true;
    playIcon.hidden = true;
    pauseIcon.hidden = false;
    vinyl.classList.add("spin");
  }
 
  function pauseAudio() {
    audio.pause();
    isPlaying = false;
    playIcon.hidden = false;
    pauseIcon.hidden = true;
    vinyl.classList.remove("spin");
  }
 
  playBtn.addEventListener("click", () => {
    if (currentIndex === -1) {
      playSongById(songs[0].id, songs);
      return;
    }
    isPlaying ? pauseAudio() : playAudio();
  });
 
  function playAt(index) {
    if (queue.length === 0) return;
    const wrapped = (index + queue.length) % queue.length;
    loadTrack(wrapped);
    playAudio();
  }
 
  prevBtn.addEventListener("click", () => {
    if (currentIndex === -1) return;
    playAt(shuffleOn ? randomIndex() : currentIndex - 1);
  });
 
  nextBtn.addEventListener("click", () => {
    if (currentIndex === -1) return;
    playAt(shuffleOn ? randomIndex() : currentIndex + 1);
  });
 
  function randomIndex() {
    if (queue.length <= 1) return currentIndex;
    let idx;
    do { idx = Math.floor(Math.random() * queue.length); } while (idx === currentIndex);
    return idx;
  }
 
  shuffleBtn.addEventListener("click", () => {
    shuffleOn = !shuffleOn;
    shuffleBtn.classList.toggle("active-toggle", shuffleOn);
  });
 
  repeatBtn.addEventListener("click", () => {
    autoplayNext = !autoplayNext;
    repeatBtn.classList.toggle("active-toggle", autoplayNext);
  });
 
  likeBtn.addEventListener("click", () => {
    if (currentIndex === -1) return;
    toggleLike(queue[currentIndex].id);
  });
 
  /* Bonus: autoplay next track when the current one ends */
  audio.addEventListener("ended", () => {
    if (autoplayNext) {
      playAt(shuffleOn ? randomIndex() : currentIndex + 1);
    } else {
      pauseAudio();
    }
  });
 
  /* ================= PROGRESS / TIME ================= */
  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }
 
  function updateProgressFill(pct) {
    progress.style.background = `linear-gradient(to right, var(--accent-1) ${pct}%, var(--accent-2) ${pct}%, var(--surface-3) ${pct}%)`;
  }
 
  audio.addEventListener("loadedmetadata", () => {
    durTime.textContent = formatTime(audio.duration);
  });
 
  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    progress.value = pct;
    updateProgressFill(pct);
    curTime.textContent = formatTime(audio.currentTime);
    updateMiniProgress(pct);
  });
 
  function updateMiniProgress(pct) {
    if (currentIndex === -1) return;
    const activeId = queue[currentIndex].id;
    document.querySelectorAll(`[data-row-progress-for="${activeId}"]`).forEach(el => {
      el.style.width = pct + "%";
    });
    document.querySelectorAll(`[data-card-progress-for="${activeId}"]`).forEach(el => {
      el.style.width = pct + "%";
    });
  }
 
  progress.addEventListener("input", () => {
    if (!audio.duration) return;
    audio.currentTime = (progress.value / 100) * audio.duration;
    updateProgressFill(progress.value);
  });
 
  /* ================= VOLUME ================= */
  audio.volume = volume.value / 100;
  volume.addEventListener("input", () => {
    audio.volume = volume.value / 100;
  });
 
  /* ================= NAV TABS ================= */
  const navLinks = document.querySelectorAll(".nav-link");
  const navList = document.getElementById("navList");
  const navToggle = document.getElementById("navToggle");
 
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
 
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
      document.getElementById(`tab-${link.dataset.tab}`).classList.add("active");
 
      navList.classList.remove("open");
      navToggle.classList.remove("open");
    });
  });
 
  navToggle.addEventListener("click", () => {
    const open = navList.classList.toggle("open");
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", open);
  });
 
  /* ================= KEYBOARD SHORTCUTS ================= */
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT") return;
    if (e.code === "Space") { e.preventDefault(); playBtn.click(); }
    if (e.code === "ArrowRight") nextBtn.click();
    if (e.code === "ArrowLeft") prevBtn.click();
  });
 
  /* ================= INIT ================= */
  renderAll();
});
 
























































  