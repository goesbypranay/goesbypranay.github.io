const blogger = 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/';

function proof(file, path, height, caption, masks = []) {
  return {
    type: 'image',
    src: `${blogger}${path}/${file}.jpg`,
    previewSrc: `${blogger}${path.replace(/\/s\d+$/, '/w480')}/${file}.jpg`,
    aspectRatio: `1080 / ${height}`,
    alt: caption,
    caption,
    masks,
  };
}

export const relaxingPage = [
  proof('1000174698', 'AVvXsEg7qLHvYYQZRcg-DhkKGB-iuCBR-ODisVhNpDk_SGAUb85YHImX-U4U47gbEdY7eMr9adNYC45jqBTGjqejsljRyqiW2QDWzcf7oAH51EWp3aDWdRUiZ4rwuBSy58W3TaqcnXGeHmlCAE-Lp2niVRaOtG40RZmXAUcLr7gzAOTdIKVgeHyqJlNq6eLRYg0/s2312', 2312, '20.0M views, almost all from Reels · 5 Feb to 4 Mar 2025'),
  proof('1000174697', 'AVvXsEjkch36ea4gB9xOaZQvyKpbI7KB4armNPCr7cNkWz18Lc_ovRD57D4ezpe6GvhnVBsSC6V6aVHpPMP9h69I_uzH_riPwr_GUeQMUQcBa-PpW_ysB9V_GqVgNF9ofT8wn2G9z8kag6Wzya9RRoS9vBO-4Xp2uGFz52XgDdLAoeJHuGvxq_DPaerROQK_JDc/s2312', 2312, '240,653 interactions and 17,764 total followers at the time · 5 Feb to 4 Mar 2025'),
  proof('1000174696', 'AVvXsEirV7Z6PJINe8vyo_zM7eAY4vuhvw4dQxfXCxWXql04KtqtduqVedKM3BJXZeDCbKhnkhPd9T6QJKpSwPAVX3yn72zNATqK2qSaEVAZPJOaTyTJVkIZmeSXAvjwQFzzl1__LGP4PRe_1-B71yIsC_HfxdD1WAAoeNedyr5s-RF7IVSBBDHTQs_tcT961bg/s2312', 2312, '$0.00 in approximate earnings · 5 Feb to 4 Mar 2025'),
  proof('1000158385', 'AVvXsEhA3IIQeJa3XfHuCoaXU_Ot2ADtu7IEZJE0XJtPDFMvxfRo3TtvD6bpLxaODal8sLKGoaxKKx_eSf1gQLBxKl97mHkj9qf7t6Ja7Av47FPK9b9OpC2xwN4clLJ5HQcLzkOXvzPzHzT_n_XZAJtyj6iCRru__JUozw-pxRkoVURb3Q3_sS7qzToAGrZFRPg/s2312', 2312, '17.2M views · 2 Feb to 1 Mar 2025'),
  proof('1000155664', 'AVvXsEjS97mHD79Py4QlAhIxe-XSDD5SfTxDkGCDAi6RqUJCi7-2uG8EPI1cFXkY5OcGPiLvKlk_cmzxNTeI8bQOnszCwouRz_xJvStplKDRc_CTnms0ftJmU9FxgU6PiUHPs7x37flVq-dGU6q2eRJK6aFoXbNGBdfpyz7iq2Tu2349bP5Ubsk41UQEWfwFVqk/s2312', 2312, '12.8M views in a 28-day dashboard snapshot'),
  proof('1000156251', 'AVvXsEik3Ynag1-j18O1jr4yPq1xwLEbPaO7cLbsx47DqYcvKsPQ8rgaXXDH3YbpuHrLsxb-a9pmkf6SXkS4BBUh6UctRuEHYPwlLhZ68VMymw6XVGxv-V-9RnjIxWtrone1T3TG7wx3TDAkrOAqkEjL1qfa1M3A3_WuyK3AvIuOVPiXZRaCZQMAaDefhL2lLYc/s2312', 2312, '12,887,965 organic views and about 6M reach · 26 Jan to 22 Feb 2025', [[16,39.5,82,15.8],[50,59.3,47,6.4]]),
  proof('1000177294', 'AVvXsEhRPAjShAiBeEQl9WBIgVDg8zWcjPPmjfvbgfOOvllGvzZ5n8_K2ccjG5rb9Gx1DKIEhthQtN9-i6AtGmQ-MwSFgi0NYdQsxCJjYyTZiGVXdbZRa44NZ2l8uCudPNJkgwdf_w8h7rXXeEGVsbsBvyGg0qXOTokJ0t6Qys_5USsaXBgtm3TIG6nwlaybIbQ/s2311', 2311, '10.5M views in another 28-day dashboard snapshot'),
  proof('1000174714', 'AVvXsEgdAV94Fmn1RJhMYWnfkDoIwqGRrSRIxGPdoSZFL07tZFB2obLBm6bV7Jap9asCklsbmZQo9COcOvyrj1bM4ybbSTg7hew0mYjwz3PEJhkmreSkRUckWriQmvPCtyKzXwz32P2uIF8DmugoK0edEfpf3kQ8id3DfNGaH0M9gcXc0eaKyyZpHuMUrNoBRbM/s2312', 2312, 'Monetisation dashboard showing Stars and partnership ads, with Ads on Reels listed under Not yet eligible'),
];

export const asmrWorld = [
  proof('1000254131', 'AVvXsEjCil2XrWa7DE2G274-HL8twERhkLoLOm6t-neJKi2rEGR91ujytmpJq9tFqsLp-fYVWAobePyHNGzzOFArXs_sSg5j0-EM0wK7Kx8kteI7Gymct2p02HZVYmWT9yRn7HDHb_T_cJHtrJlCBeXO0gn-vWM555ffMwaEREdwVu60JjzKr1vGEkYKbzAi8vg/s2400', 2400, '1.0M views, 17.1K content interactions and 4.3K follows · 28 days', [[0,64,94,25]]),
  proof('1000252214', 'AVvXsEhdpmtluUIug90BAt4HHegl3xmUWvdV9ibxvOm2Sznp02L3ITlvOxVQPLwFblm8fTNGXwm-VATohig_5wlPGMMX5WFTpH57Zw97-Obo8d5utV2Yif0fI6RUyY3QAZbOIeoGBemUE9479EhKJO7W8yu5DPW23N4vf8Fnclfb_ILSyn3oNpYLTxhx7F8YO8E/s2400', 2400, '406.6K views, 11.2K engagement and 1.5K net followers · another 28-day snapshot', [[6,24.8,10,4.7],[17.6,25.5,12.5,1.8],[2,82.5,96,17.5]]),
];

export const coconut = [
  proof('1000180572', 'AVvXsEjAm1uDd96LwNyAnPFJRnLqPpv1IZVEzomvoLjj6KZQGE2Vu12xVFN5XmZ_wgeuS9KnQTfbdedOPWkDSJUOWHNrb2ZISZ0ptuOD_SDDGH06dBb1wqPlFtqNF9Vg5n2-pktW88GaA-XwdT_5vzw0RWl4FLXmLmcKxk8EYjbFEtnLC_SXNHPIkN76kgoV_Es/s2312', 2312, '3,022 total subscribers · around 120K views and 5.4K watch hours over 28 days', [[3,7.7,22,11],[28,8.1,37,3.3],[88,0.9,11,3.9],[5,54.9,92,6.1]]),
  proof('1000179924', 'AVvXsEh-aSAfTfo4eR6LhCJUsAxNVVYYq5Bgu3Oa_bFJQMuCNN8MTiF2DVpnqZ8lJs2pONxsyLSQnGLU_S_XhumYWKbYMIVESNq8s-i2Wdso2wAieb9_v918PZ0afnnSNZ-fkW28oFsJzRJxsDKZa4rpbgFKQTZQYqer2q6LnczOM6pNYIvl3seiasymTg-J-Gg/s2024', 2024, '2,814 total subscribers · around 100K views and 4.7K watch hours over 28 days', [[0,8,28,14],[27.5,8.7,44,4.8],[87.5,0,12.5,7],[4,62,94,9.8]]),
  proof('1000182569', 'AVvXsEiyXMgTpUAqDqWc3U7D_E_D7p59QNCx45rXjLyjPAIWUkW0AB4B0zK0TLLAz1CfLhWwuyotxU5cuplwlS_ISbiCeXLIZ6SKMuuXPugqaLjLUHWCSHVpGG7N-8nnitp9q7ejWWg9VafmsDnesj4b4ZtFUMtxlzjw3KHzsQzObd0QQ3wzTc0Pg1tGVbHrhyphenhyphenQ/s2312', 2312, '3,168 total subscribers · around 110K views, 5K watch hours and $26.44 estimated revenue over 28 days', [[3,7,22,11.5],[26,7.5,56,4.5],[88,0.5,12,5.5],[3,54,96,8.3]]),
  proof('1000184262', 'AVvXsEi0iLKzopsYo_iAMaNuAmyJUcazioawIgVBGZLVhxikmsPQPNNh3HUJUtrT7qHjOL_6O2c66NB-8qwE1JUvpRpywYXx-PdCtucvgKXsrHHAncfdo500euPNHSPAYxLg2g40lrkNUyb0rQhJfLzySgVZ2KZ6RD5UxpGNI60JdgpvUz9mzCCk6mFaL5CTtAw/s2312', 2312, 'Geography · United States 18.5%, Canada 3.9% · 4 Apr to 1 May 2025'),
  proof('1000184263', 'AVvXsEgMaA_RUKcMpOavuXxMWDrxfu0s_b8PeG-yyuTCnan8C9ibm8gKTLhQCVgKRCy_cSDYVlTzGchHbSwKRFqHKgDeMIwQxuqWhCFIVUc6YtiFO_qS2gc-Rg2vJlS-2g6EOnTV7qNedi1bxxg4La4rz3Dm96mpciy_HF4zx-cWH1ms0kzXz9nQHVx77pbZzlU/s2312', 2312, 'Audience devices and age · mobile accounted for 67% of watch time over 28 days'),
  proof('1000180085', 'AVvXsEgefwrKyh-7g1HPu1RtOBYErSCyFUXgULE0mEF_pJbsSpZKBljs7XNs_7dCLQM0ZIx5DFteUhB5jG4lOPDsDBx_xtu1CeSFCLB1iFyUmGxEvCCWKUF1Dvn8OFVOX5C_Rm4fWyysY13uqBJIfzCfJHcwippJjKypVu7Z2Kvmf3tGtRAwipZ6vr3G31m9pUA/s2312', 2312, 'Viewer geography · Indonesia 11.4%, United States 10.4% · 12 Apr 2024 to 11 Apr 2025'),
  proof('1000177369', 'AVvXsEjMgRz9AQ7TH9xiklinfxvB8QfGA3KzsuXqSqfBzWZQ-63nUYd4WM6oOxbIz5-pldfx6MssdbqZvbs5JSquW9D5V159Aaugo_jiZtxcWk1B4UGh_nTCXgklPzIVlbM9qtAlKX8YpG9YlWDFI6c_z8KXNNRVE6LDZI3R6lmySJh6TNgLgnu2pYKmgCxci5c/s2312', 2312, '2,625 total subscribers · 87.8K views and 4K watch hours over 28 days', [[2,7,25,14],[25,7.5,51,4.3],[87.5,0,12.5,6],[3,43,94,8.6],[4,63.4,91,5],[3,75.7,96,17.8]]),
  proof('1000177948', 'AVvXsEji-kUNZCFhZwjHoQOIRZH5HY8gnGj8UWhUfYxvI9uj9SmCBQHxmr1N9ofrvgsn2GI2CsdQIHAnt6js-o5D8cLqEMiqM2BzM2XWT9E-1CzLCcgpPfkOw3m53pWlURbkLF9Lz4Mh-KqAVkpIrIVDrKcNKZtXQr02z1ak0n-o1gtAoKUBbp0AM9IJQBLRMOw/s2312', 2312, '2,591 total subscribers · 89.9K views and 4.1K watch hours over 28 days', [[2,7,26,13],[27,7,54,5],[87.5,0,12.5,6],[5,43,91,8],[4,62,90,6],[4,70.5,94,10],[4,88,95,6.2]]),
];

export const financialFire = [
     proof(
    '1000195915',
    'AVvXsEhO5eb-Npg-NteOrkj_XNg0lfjuqyr6dxMwG68fDcFuwtgYjjqWM_7N' +
      'oYQYcEzrZsXH3PWYveD83wKPykhmPuIiRhR4JajfYnP1qij8UQ2uFCJ3qVhP' +
      '2VM652-Gvt-oLwSyDwsZ-WdSVeXVj9OetpSJ0nFH3AMC43HowsBxyxErxeZ2' +
      'FyMo0D5dNopjfLU/s2312',
    2312,
    'Google AdSense account approval email',
    [[16, 42, 58, 7.6]],
  ),
  proof('1000205312', 'AVvXsEikiDrJZi28fhP9fbid1eXfpXVM4NiqpCLamxbj4Wwf6dyHYWe-UMWb70wJztldKjN2Z70moXBUfyRLIvvGWPhm3aW1IEKIbOC10C6jHUzxfHu3z1mtkTf-LtOz0axY3Zt-8Jra6cHnITkHUnMY0c3BbcMqie2hFzzpu-5sO7oGWKGIS9xyz_JC_G1eAag/s2400', 2400, 'Earlier AdSense site review asking for changes to Financial Fire'),
  proof('1000199559', 'AVvXsEhoMEWYaDnKGOlQRDZ3fgo7eG8AKvLLWvXUy3Kz1F7ujBGw5wSdo6wrcQS47MvUCvV1pxmPpBjaWoZYnnZ4jMFRV2vO8f_K9uB9hausnA_e899JBMDvs-nzfAg8rNs1UeH6HDfjBzKJQAt7lYHUJX9Cp-FcdL_LY4Ky7eHw-UB2QP_jB1Q5orhcFkjdAjg/s2400', 2400, 'AdSense home · US$0.53 in estimated earnings for the month so far'),
  proof('1000199560', 'AVvXsEgPhQvkILNbBif2pAuHw2de3E1plTr1ToV0CS_HAwjunQ66U0mxHw8SlSb59MpKKn47pjiH9FeHyXufS28NsojICsri7-GhTZA2EiDI0GZRnIgi87I4rrSJEs5UC1tQC-zYVMUN8_IQu6fi85qbjsg3VQbnZJdErmGXsjegJtu82V5vWUhCeAiCIDPuVus/s2400', 2400, 'AdSense performance · about 1,010 page views and 1,280 ad impressions over three months'),
  proof('1000199558', 'AVvXsEijLMq0J6VDCTIq9SyD6zNIFZh9WXteFSA6N1TT8NNsooij18cQTLdeDhPWr8mtn2lqHfVXL8WIPfNIq-s1OElJd5NnvryEFyxNhwk-zHa8gbiNdGXWE_aD-MxcwbA9vNSVgELmzRU2-SAu9EjQ8gH_DMxwCIi2KKSfNvU-jfhJPHtro5PnMhmm9-RxbzY/s2400', 2400, 'Search Console · 17 clicks and 164 Google Search impressions over three months'),
  proof('1000198157', 'AVvXsEiRbu54c3mYyQZsUc0kwKZwO5gqy8vnCtbb2r9emiVm2ctr2oh2xGOpkNIJfddMqtCoh2iuSovnU8V7cO6apRLZf6FewyQCFZHxQIasWiOqGh6gusu5hiiVp0eqFx1fEYsN-tUcW7ylFMCxIEFml67OBPOkAT3KKAqZDLgldMpkL-e63PiDsrIo9FfgBRQ/s2312', 2312, 'Search Console · search queries that surfaced the site over 28 days'),
  proof('1000198159', 'AVvXsEiLJwbB87JfsyKDj4LEzMuMHNMoOifHZgDzUrHXAAEKtLH4FzaFMwlv3-5Ie2EDPyTnF-yoDjjEBaC3BlRs5L1OadVzMtSyXgytlpxGgEipFOd-WyiFUch5IXIDu-C41zEtmivLnol0HvVzzAJcEji4WnZQonMr9rfUshFNew4vV66K4LKzkOJZe0O73-U/s2312', 2312, 'AdSense · daily performance and country breakdown'),
  proof('1000198158', 'AVvXsEjlHEnjYuGm0up7Ly4-7qxeZXTyartkPgMQaba4ll4tmvUsmP4k6anusSqDWgSaQ9VDNLjKSiTHbvemVfk1NB_Y01-Zd9KdXoV7esgl5_XsF-4pqm473xJwpiECVQIHV85SLcxA2DT8JN_SEwf4jgYfptTNkeVGVl8zTWDVdLtfRFVApVrf2pn40xAy-Vk/s2312', 2312, 'AdSense home · US$0.48 in estimated earnings for the month so far'),
  proof('1000196591', 'AVvXsEgtmCS5wZC0YwjgkhdKyeZe71oIv-zeRXEvIO6LkKwm2ibtrSFJM897uAlB_k8lt6RKoTSYt31bpRTJqSJUcL5_E6gF9j1_q79Kh_IZe5ZnfGi_bxley8rh4afXaWf6jhKUdSR7fQtbeiWFVg0ccbF4W0F7-3hcjonDip3YJWep2Jr1ScnhfzvEM5wiJDw/s1093', 1093, 'AdSense performance snapshot · 605 page views and 757 ad impressions over three months'),
  proof('1000195921', 'AVvXsEi1JTpMhPUbKjkgkPLG2uZJl167WvDKSsWAdXYW67tqCskQhxqCbKg6S8iIu46vvwuxwtbxWrccaNwbQI6iYjBdWJDUubGZGCZOOjqZOB1R43lk2xnunSKVbvxHa87SFFXVXZkuA7hlr6wlVTEUo2jP9TXAV1C_YBX083hu7_VC2qagfxF3D7Db1wqyy_0/s2312', 2312, 'AdSense home · ads.txt warning and account balance'),
];
