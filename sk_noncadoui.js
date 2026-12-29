// ===== NON CADO UI =====
// Non Cado: a knife of the author's own, for the game (his photographs of it, 29 December 2026). A curved blade that is flat and flared where it
// meets the guard, three slots cut in either edge there, then ground from both sides to a ridge; a steel guard shaped like a boat, a brass collar, a
// fluted handle of dark wood that bends down to a flared end; a sheath of the same wood under three brass bands with a leather loop for the belt.
// Cut into one face is Non Cado (I do not fall) under an angular mark, into the other Gratiam Teneo (I hold grace) and a mark of one leaf.
// It was measured off the photographs: the outline is the mean of its two sides, the words and the marks are traced from the close views. It is a
// dagger in every number the rules read. Here are its measures, which the 3D knife is made from too (spike/three/noncado.js), and its painting.
// In the weapon's frame, as every design: x along it to the point, y across it, its belly (the edge) toward +y; the hand holds it `hold` behind 0, with
// the flutes in the fist, the brass before it and the flared end behind.
if(ArmsLook.ok){const {def,SC,M,mix,pPoly,pLine,pRound,pCmd,pCirc,matOf}=ArmsLook.tools,TAU=Math.PI*2,lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>v<a?a:v>b?b:v;
const NC=ArmsLook.NONCADO={hold:.95,
  // along the blade: x, its back, its belly
  blade:[[5.02,-2.41,2.56],[5.41,-2.24,2.44],[5.81,-2.08,2.33],[6.21,-1.94,2.24],[6.61,-1.79,2.16],[7,-1.66,2.09],[7.4,-1.53,2.04],[7.8,-1.41,1.99],[8.2,-1.29,1.96],[8.85,-1.12,1.91],[9.68,-.92,1.89],[10.51,-.74,1.88],[11.34,-.59,1.9],
    [12.17,-.46,1.92],[12.99,-.34,1.95],[13.82,-.24,1.98],[14.65,-.15,2],[15.48,-.09,2.02],[16.31,-.03,2.03],[17.14,.02,2.03],[17.96,.05,2.02],[18.79,.07,1.99],[19.62,.08,1.95],[20.45,.07,1.88],[21.28,.04,1.79],[22.11,-.01,1.66],
    [22.93,-.08,1.5],[23.76,-.17,1.3],[24.59,-.3,1.03],[25.25,-.41,.78],[25.9,-.53,.47],[26.48,-.63,.14],[26.97,-.72,-.17],[27.38,-.79,-.47],[27.66,-.83,-.69],[27.84,-.85,-.85]],
  // where the flat of it gives way to the grinding: x, and how far across from its back to its belly the two grinds have come (they meet in the ridge)
  plunge:[[7.95,0,1],[8.2,.035,.945],[8.53,.085,.885],[8.85,.145,.835],[9.18,.205,.79],[9.59,.275,.738],[10,.335,.687],[10.49,.392,.625],[10.98,.443,.559],[11.47,.491,.491]],
  ridge:x=>.491-.0747*(x-11.47)*.061,
  // the line it leaves the guard on (x at y), and the guard's four corners: at the back and at the belly, on the handle's side and on the blade's
  base:y=>5.02-.106*(y-.14),guard:{hb:[4.66,-2.51],bb:[5.25,-2.28],hl:[4.05,2.69],bl:[4.73,2.58]},
  // the slots: where each opens on the edge, and where it ends
  slots:[[5.98,-2.02,6.05,-1.56],[6.27,-1.92,6.38,-1.45],[6.54,-1.82,6.68,-1.36],[5.76,2.36,5.72,2.05],[5.96,2.3,6.16,1.86],[6.24,2.24,6.44,1.84]],
  // the collar and the handle, a ring at a time: its middle (x, y), how far it leans (its belly toward the blade), its half-width up and down, and through
  collar:[[4.36,.03,0,.92,.74],[4.26,.03,0,1,.82],[3.3,.02,0,1.02,.84],[2.12,0,0,1.06,.87]],
  grip:[[2.12,0,0,1.09,.9],[1.48,-.01,0,1.12,.93],[.92,-.02,0,1.15,.95],[.6,-.01,0,1.16,.96],[0,0,1,1.17,.97],[-.82,.04,3,1.19,.98],[-1.64,.12,7,1.2,.98],[-2.46,.26,13,1.19,.97],[-3.28,.47,21,1.18,.96],[-4,.7,28,1.18,.96],[-4.22,.76,29.5,1.23,.98],[-4.62,.96,33,1.35,1],
    [-5,1.15,36.5,1.5,1.03],[-5.2,1.24,37,1.57,1.05],[-5.72,1.56,37,1.8,1.14],[-6.12,1.82,36.5,2.02,1.24],[-6.26,1.91,36.3,2.08,1.27]],
  dome:.78,rings:[[.76,-.02,0],[-4.11,.73,28.7],[-5.1,1.19,36.8]],flutes:14,
  // the sheath, its mouth at 0, lying as the blade does: x, its back, its belly, how far through it is, how far a ring of it leans; how square it is there
  sheath:[[0,-1.33,1.32,.84,0,.45],[.86,-1.6,1.42,.92,0,.45],[1.75,-1.84,1.64,.98,0,.5],[2.52,-2.04,1.92,1,0,.56],[2.66,-2.05,1.96,1,0,.58],[3.5,-1.91,1.98,1,0,.75],[4.15,-1.8,1.94,1,0,.85],[5.2,-1.71,1.91,.98,2,.95],[8.05,-1.42,1.76,.92,4,1],[10.6,-1.24,1.52,.86,7,1],[12.5,-1.24,1.3,.82,10,1],[15,-1.32,1.04,.76,12,1],[17.4,-1.52,.64,.68,14,1],
    [18.9,-1.72,.22,.62,16,1],[20.3,-1.95,-.26,.56,16,1],[21.6,-2.13,-.74,.5,14,1]],
  // its end, turned out to a point like a fish's tail; the bands; the leather, and the loop of it behind the mouth
  tail:[[21.68,-2.18,-.88,.5],[21.95,-2.52,-.86,.52],[22.2,-2.58,-.84,.5],[22.62,-2.44,-.84,.44],[22.95,-2.3,-1.24,.32],[23.36,-2.12,-2.06,.12]],
  bands:[[4.1,5.18,1],[12.05,13.2,10],[18.25,19.2,16]],leather:[5.26,8.08],loop:{x0:-2.35,x1:5.6,y0:-.66,y1:1.3,gap:.34},
  // how deep the knife sits in it: the sheath's mouth is this far along the blade, where the blade is as wide as the mouth, so the words stay in sight
  seat:[10.6,.58]};
const MARK_A='N6E0NZDpNuDYO2DEO4CrNyCPNiBzNABHMiArM9ASLbA9K-9zKW9tJs9rJG9wIvA4IdALIVAaIRAuITBEIbBcImB-IxCEJJCfJkD1KRDVL8DoMLD_MrE2 MXD9LuD9LND4KqCxK0CeJMCFJ8C1I-BhI-BTJ1BKJBB7JVAuJnAmK2AkKvAnLeAvMSBBMrBRN'+
    '3BeNJB_NPCKNMCdNACwMtD5 MTIvMnIqN2IgNDIUNGIHNBI0MyHZMJGiMGGaMHGSMNGNMWGKNIGMNRGGNWG2NUFpNNFYN3F4MoEnMgEmMeEpMkFMMgFTMYFVKWF1FvDjFnDjFgDpFfDxFnELFzEmG8E-GGE_GNEtGYEnGoElHREvHkF5HqFIHuG2I4GXId'+
    'HKJBHtJuIHL1IlLuIw L-I2LbI2KlHwJwHeI_H9IeGqIRGUING6IUFmIfFbIwFUJBFUJkFZK4FeKcFrLRGJLvGiMCH5MKHKMMHYMJHmMBHx Q3jnQ6jcP-j2P_iRQJfuQieKRSc6S2ZzS5ZAS5Y4S3XlRwXCRxW_S0WqSCWjSUWiT3WpTLWiTPWaTOWSTE'+
    'WKSdW8STW3SMVwSJViSNVQScUiSoTsSsTNSuRESoOMSpNCSvMVSvLpT0L0TBKLTIK1TbJUTZJMTVJLTKJST2JxSoKYSeLESZLzSXNBSaQ3SXQxSLRyRcU5RbUVRiVTRgVkRcVrRUVyRJW0R7W0QyVvQnVbQdVYPtVtPFV_P8W5PFWDP_WcQWW_QhX0QyWm'+
    'R6WjRGWpRLX5RKXTRAYCR4Z1RBaZR4bYQrceQLeCPyfePqgPPfhyPej5PkjfPpjnPvjr LwNYMCNUMQNLMaN8MeMuMZMUM6LfM5LSMBLKMYLDMiL7MoK-MrKpMqKaMiKHMVJ-MBJdM4JZM0JZLzJeM9K3M9KBM4KKLuKMLOKHKfK5HiJDHaJDHXJKHYJZH'+
    'WJmH6KPH4KmH9K_HNLOHkLuH_MBIIMRIXMaIrMfJ0MbJ2MRIyMJIHLzHyLgHmLNHiK_HlKqHrKhI0KYICKRIjKOJEKTJVKdJhKtKJMaKcN4KtNJLFNULYNY LaMhLJMgK-MaKoMTKeMJKNLnKALFK8KwKDKqKKKnKQKpK_L5LVLTLmLlLwM4LxMMLpMa K'+
    '7UBKXU7L1TzLiTdMGTBMRS-MYSlMpRYMoQzMbQKMIPmLzPHLBOSL2ONKzOOL0OVLSO_LrPaM2Q7M6QdM0RCLqRhLRSBKzSYK2SxJ2T2IJT1HgSxGSSdFFS5EPRXE4RFDlQuDFQAD2PZC_OzD7OMDMNxDpNVEGNEEfN8FYN8FfN3FZMyFJMqDNM0DFM0DCM'+
    '4D4MTClM-CZNTCROBCROmCZPRCnQ4D9QpDkRbEHS9EwShFWT4GRTYHDTqHmTyIyU7JkUB S7U-R_U-RwUqRyUBSJSwSMSrSUSoSbSuSdT0SbTeSNUaSFUt IdvqIvvmJ8veJNvPJbv4JjunJouNJntiJZspJBrzIcr4HsqAHNplGZp8FlofEqo9EMnyDUn'+
    'gCunP9emI9Qm89Hlr9Jln9QliDGl4GGkTI3k2JHjfJ-jMKQj5KVixKUiqKMijKCieISiAGfhZEaglDXgGBjfFALeE9pdm9GdC8rcf8Ebk7yb97kaV7cZq7cZI7hYq7_YI8PXt8vXb9TXWA0XdAPXrAkYCB9Z8BHZCBLZBBNZ1BDYZB1YCAdXhAFXK9fW_9'+
    'GWu8nWs8IWz84X57pXJ7cXX7SXo7DYX7CZO7Sak7obc81c28sdB9RdrATenBLfRBqflDsgrFPhWGLhpHniMHxiRH_iXHwieHkinHGiy9QkQ7zkj7Kkz6clK64lh5bm54ymu4inN4QoE4ApS4Dpo4Vqg4vrN5xsg6btA7atc86tl8ztt9ttuANtlAftcA-t'+
    'PBHt6BlsNBuroBurSBpr2BgqeBXqWBRqZBOqlBLrSBHrtBAs8A-sRAlsgASssA4t09PtD8qtI8HtH7etA75s-69sS5fs15Orl5HrY4zqa4vqG4vpw4zpY55pB5Koa5YoB65nQ6jmn7AmT7lm986m58Qm8AYn1DEo2EuonGSpcH5q4HeqZIOrQIns0I-sgJ'+
    '1tKIutwIbuSICunHUv8HQvEHQvMHZvZHrvjIGvq KLbqKRbhKWbKKWb8KRa-KBasJAaeIWaRHvaBHBZpGeZQGOZBG7YmG1YQG4YCGBY4GOY1GkY2HmYJJjYxKDZ1KYZ1KiYyKpYpKsYeKsYTKkY6KHXIK9XEK5XJK9XhK6XvJ-Y0JoY2I-XuHgXTGRXAFe'+
    'X8FPXCFHXIFBXSFAXcFGY1FaYbG5ZIGAZTG7ZbG0ZgFFZgF6ZiF1ZoE-Z-F0aEFCaoFMb3FUb6FYb5FkanFsagG2aeGHafH7arHrb3J_brKCbs ReZzRXZyRSZqRMYwRSYBRXY3ReY1RiY2RmY9RoYpRlZnRiZw IhgKJEgBJdfwJsfcJ-f8JyefJje5JX'+
    'dnIzd7ILcaHscGHLc1GgbrG4bpFHbvEuc3EccIEScWEMcqEKdCEOdZEXdwEmeLE-eeFPf7FifNGHfoH5g8HrgJIMgM HwfKHMfGGnf6FiebFHeGF3d_EydfF1dMFGd6FacyFzcsGRcrHXd0IIdIIcdTIvdkJAe8JGeTJEemJ3f0ImfCISfI VcWmfRT3h6'+
    'Uie3W0eEWQkqX3dtPbj1QDpGXot9YCxqUswafDtDavrUakmZe8wWfUwHi8f4fvnXaCdxZ0gdbAeEcp';
const MARK_B='WhDxW-E4XIENXcEqXpFGY0FrYAGTYSIfYeIyZFJRZZJuZiKHZoKiZqL3ZpLYZgMGZZMZZMMyZDN9Y-NMYsNPYlNOYfNJYgNCZ7MbZGMEZOLeZPLHZMKmZAKDYpJiYgJZYZJYYTJfYGKzXxMfXcNnXVOGVeTHV5V0UqWCUjWvUgX-UgYyUnZgUuZwU-ZzVA'+
    'ZrVUZRVwYnWJY5WXXZWkWjWlWIWhViWlVZWpVVWxVWX1VbX5VkXCWFX9WnWzXPWfYCWUYYVzZSVEaUVAafVEaoVVb7VlbJW0bNWSbGWgbHXZbkXxbuY0byY2c2Y1c6XwcCXOcNWxcaWSclWAcmVmcZVTcZV5cnUwd0UtdDUudTV7eGVMfeVZhxVWjFVEkw'+
    'V2lfUpmPUKnWU4nzTloTTKoxT2p8ShpJSKpNS0pKRkp8Rfp1RfowRqouSLo-SZozShowTCoTTgntU3nCUQmOUllNUzkQV7jdVDiRVDhnV4gNUufNUeeXUTe7UGdpU9doT-dzTgeYTRfBT6gKSwhRSsiLSvjPT3k8TRkyTQlATIlCTAlAS_l2StkvShkVSV'+
    'jmSQiiSRhjSVh1SqfISofASgfDSVfPS2g3RXgvQriDQWi_QJjWPnl9PRmWPEnaP6p7P9q1PMrUPyt_QAv8QHwCQHxBQ0y3PsyMPeygPKyzO_zBOizJOMzMO7zJNyzCNtz5NuywO1ysOcysOsypP7yfPKySPWy5PexePnwvPrw3PlvFPItQOwrcOpqoOhpO'+
    'OhoKOmnWOymKP9lQPyj5QQh-QjhSRKgQSPeqTqd0TtcrTrchTRc2TPbxUHb0UOanUKaVU0ZmTeYjTKXgS-W8SrVCSjU5SgTISlSITBPaTVO4TtMxUHM3UtL0VIKPVuJlWLJNWsJ4XfIpXnIiXqIZXqHgXfGfXOFpXBFKW-E_WbEcWJEWVsEaVKEuVFEuVB'+
    'EqVAEjVDEdVbEFVqE4WFDw BKmjBNmqBMm-BCn-B7o5A-o7AIo99joF96oR8Kon7lp679pb6np_6ZqR6aqb6gqg6sqi77qh8ZqNAVpqAfppAlptApq4AlqUAdqtATr4AGrA9lr79LrB8urK82rh7Es96fsb6Ft164tN64tU68tZ6Ftc6Ntc70tU8tsz9Vs'+
    's9tsuA1syAAt5AEtEAGtQA9to9ruJ9Pun95v28zv68sv58ru-99ub9DuK99u88zu38Lu968ul5Wur5Cuo51ue4zuS4zu854tr5Yt66Vs46Tr-5nrw5Zrp5Trh5QrW5Tr85mqY67q477o-76ox72ow6Cow61ot5wol5woa62oI6gnM6tn76_n573nA76nT7'+
    'Dnc7Ong7nnf9OnGB5mgBDmg pjV9pnVCplVJpAVhocW7nqWsn4XhmQYYl_ZBlaZwl7askoblkTcpjxf6iol8iWmhiYmoihmrj4mqkdmhlumOm-m2oUlSphktqnkFrojXskijtthZuaglvcfKwBePwddaxHc8xhamxragxyamx_bBxkcvxUe8xFe_x2ffwh'+
    'gZvxhvvXiYuajttjkqt1lYrmmbqrnFpxnnoyoHnwolmsp7lJpZjspsi1q5gCqGfJqIfCqHf8qDf7q6fNocg1l2gghDgpgkh8eqhRdghlciiOb0iwZsjeYfk6Y3l7WzloWQmPW0moVpnIVdo1VPorVCpNV8 KxkpLJkvLel4LslKLylcLymDLsmsLcnSLLn'+
    'qKzoEKTohJlpAJGpOIepaI1peHapZH9pNGpp6GhotGboUGan_GfnfG-mzHSmJI7lgIWlQJ1l8JbkwJxkrKQko KglyK6lxJXm2IgmKI2mfHcm-HHnNHEnhHLo2HUoAHjoHIToLJ3oGJao7K5nwKQnmKnnWL2nFLCm_LJmiLImRLAmEKzm3 o5OupPP1qQP'+
    'ErPPcsFQ2tdR2uCRev4SfveTXvuT_wIUywaVywmX8wmYSwZZtwMamw8bMvicMv5dYuReau1f6tSfispgLrthArRhYqQiJpfiookjImvkBm3kZkzkykVl0kGkzkBknkEkQkLjykVjjl7jGmQiUnghfp4gXq9fZqvenrPeEsDdAsvc3tHbEtmZBtrYdtsY3t'+
    'kXBtbWjtAVmsjV0sLUXreTqrATTqBSrpYSYovSNo8SGmMSAlwSBlHSGkOSVjZSoieTEhUTvgcUZfhVPenWRd-XVdTYLclZjcGa-bucFbhdFbZeAbXfEbdgTbphQb-i1cFird6kad3kfbVm3aqmaaimdabmXaKm6ZokyZTk4Z8ivYzi2YmgeYlf9YoeJYxd'+
    '3ZGbSZfa9a6YwaYXualXZazX5bmVncUUlcyU9drTAesSBfXRegQQ_hFQTi8P_j1PckeP4lUOwmVOs Bih7C0hHCBhUCFhkCDi5C7iSBwinBajAAtjpAqjwAtk2BKk7BXkCBgkLBkkXBjkqBbl7BKlVB1loAUmBAMmDAFmBAFm4AbldAklIAjlFAclAA3l8'+
    '9DlI6-lu6clz6Ulz6Rlw6Slp6flS6klB6ekN6kj-6vjd7Fj87piW8dhu9EhY9XhQAZh7BKh5 Ami7ADiC9fiM90id8Cj37qjL7Wjl7Ok57OkH7RkO7bkW7oka8OkU9Jk89rjuAMjaAxj7B6iuBCihBDiUB8iIAziB LqfwMDg2MZgIMpgiMuh9MshfMgiE'+
    'MLioL_jDLcjbLHjpL9jsL2joL1jgL8jULviUL_iEM1h-LyheLhhJLLh6L2h4Krh9KfhLJoivJOjRJ7jjImj_IRk9I6kBHrk4HgjtHZjZHXjEHailHhiOHpi5IJhXJGgiJjgQKCgBKVg4L5fxLSfv JvhNJkhPJ7hgIai4IJiLIBiZI9imIGiyIRj2Icj1J'+
    '3inJNiYJgiCJshvJzhW 6Ifk6Ofv6NgA6HgN66gc5vgn5ggu5Sgw5Ggr57gi54gU58gG5Ig25Xfs5ofj63fh 8Vee8bf48gf98rfCBcefBxedCHedCWehCfepCmf1CmfGCffWCMfwBygMBcgdBUgcBSgXBUgMBkfsBjflBcfkAtfq7lgZ7Oga7KgW7IgP7'+
    'Rg07gfY80e-8Gee8Peb OBZbODZiO3afN_auNwa_Mxb8MJbILYbcK_buKPcIJzciJdd7JMdbJPdmJedoKWdeMSdBMwd8NHdCNQdKNVdTNVdfNSdsNKe8NAePMdf1MCfNM5fPM0fMM0fCMMenMVeYMVeNMLeJKFeqJUe-Iuf2Ihf0IXeyIQenIOeWIRe8IZ'+
    'doIrdNK5byK4bvJzbtJMbxJ4bwIwbsIsbjIubTJ4b4JXaLJpZ_JxZvK1ZyJzaHK1aSKAaXKPaYL4aSM0aFN7ZwO4ZZ D1bDDDbMDJbYDIbvDCcHCvcpCgd6CIdSBydhBmdhBkdZBodSCAd2CHcoCJcbCHcUCAcOBncMBRcOABcd94cv8nd18ed78ZdE8Rd'+
    'l8FeC87eN7_eS7weQ7seJ7rd-7wdU7vdO7rdL7YdM6Cdj65di5_dd62dS6DdI74cc8JbV8fbF8qbH8ubg8zbl95bnBybECkbB UlbPUebOUWbSULbfUHbqUIc9UPcMUVcRUhcMV7c1V9bzV7bs DeUzD_V9EEVREIVhEGW9EDWSD_WrD6XpD2XwD4Y2DUY'+
    '7DgYCDrYNDuYXDsYpDlZ3DWZQDCZlCfaDCVaHCRaGCPa6ClZcCpZOCkZECVZBBUZN9HZ-8da78Ta48Ra18UZw8lZa8rZM8qZ68hYT8lY28wXh9EXE9oWbA6WJAeVvBaVPCRV4DCUx LENmLVNrLmN-LxOBM3ORM7OuM7PEM3PZLvP-LgQGLcQHLWQCLVP-'+
    'LbPOLbOxLROfL9ORKnOMKIONJqOYJROoJ7P8IxPUIcQSISR3IKRtIBSRI6T5I7TQICTUIvTNMKSdO4SAOgRxOxRnP6RcPRR5PVR2PdR1PgR5PhREPXSQPCTrPATuP2TwOrThOdTaOQTYO4TZJtUNIrUcIJUnIBUyI4VFHcXnHLYaG_Y_GUZRG5ZeFmZfFg'+
    'ZYFhZRG6Z0GNYdGWYIGhXbGqWrHAT5HNReHbQdHrPqIAPCIMOwIwOMJNO2JkNsK9NmKgNk NhUxO9V1OXVHOmVeOtW8OqWcOcXEOCXtNpYJNJYkNBYnN4YkN5YZNqXWNwXFNyW_NtWbNjWMNPWBM-WAMlWFMcWOMNWlLyXaLeY4LPYNL3YkKgY_KKZ7JzZ'+
    '7JgY-JVYmJPYYJNYGJPXyJkX9KFWRK-VoLXVSL_VDMuUz CyWDCHWDBgWNAvWhA4XA9jXT9VXr9OYG9PYS9TYZ9bYf9pYgAYYVBFYGBxXxCHXkCnXIC-X1D8WmDCWbDBWQD6WI LtWSLlWQLTWWKrWqKQX7KBXMK5XWK5XlKBXwKOX-KdXzKxXpLHXZLZX'+
    'FLlWyLuWZ XQJOX0JSWYJhWAJzVnKLVQKpUjLzURMZUHM-T-O1TdPyTTRBTKSlTJU5TfWhTtXmTxXvT_XxU3XtU5XjUCWeUOVdUmU7VdRfWlOsXBNCXgKvXoJzXmJXXeJR F1R8F4RGF3RWExSMEsScElSfDvSdDFShCWSsBOTHApTfAgTpAaT_AaUGB0U'+
    'pA-UxAKVE9zVL9hVK9VVC9OV19LUo9MUX9RUJ9hTzAKTRAPTKAITD9xT09pSt9iSf9kSP9wS0ACReATRNAbRJAjRKAnRPArRhAwRpB3RuBGRvBqRqCdRgEoR6EwR5 JIHmJbHtJuI4K8INKJIiKNJ2KNJaKCKXJ_L9JpLcJYM5JBMdITNSHwNvHUOEGVOo'+
    'FaPAEEPZCEQ2BNQKB0QVAlQfAJR5AFR6A9R4A8QwAePfB8NoBCNhBINfBPNkBaOOBhOYBrOdC2OeCFOcD4OIDnNtEJNSEdN7EtMoF6MNFILjFJL8FBKhEuKAEkJ_EXJsDvJhCaJXBuJXBMJbAYJo9zJ_97KO8AK-7fLM6mMB6FMr5xNN5jNz5cOh5hPA5p'+
    'PT5xPd67Pn6JPs6bPw6qPv7KPl8NP58ZP28eP68fPD8HPl7oQD7PQX6-Qm6WQy68Q_5nQx5SQm5DQW53QE4uPl4qP84-O35GNI5KM-6KLd7RKR8PJd9LIzA4IZAsIEBWI2CCHzDDHyDqI0EKI5EvIGFDIQFNIYFlI-G1JdG9KEG7L4F-LpFgMWFLN0ESO4'+
    'EUO9EjO9G7NrHDNOHiN6I9MoIdMNJ0LxJMLOJdKgJjJvJiJdJdJQJMJ8JAJ2I-J0IfJ0IQJ4ICJDHtJVHlJYHeJYHaJVHXJDHbIyHkIhHwIPIDI6IVHwInHnJ1Hl';
{const AB='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_',n=(s,i)=>(AB.indexOf(s[i])*64+AB.indexOf(s[i+1]))*3.5/4095,read=s=>s.split(' ').map(q=>{const o=[];for(let i=0;i<q.length;i+=4)o.push([5+n(q,i),n(q,i+2)-1.8]);return o;});
  NC.marks=[read(MARK_A),read(MARK_B)];}
// a value of a table of rows at x
const row=NC.row=(T,x)=>{let i=0;while(i<T.length-2&&T[i+1][0]<x)i++;const a=T[i],b=T[i+1],t=clamp((x-a[0])/(b[0]-a[0]||1),0,1);return a.map((v,k)=>lerp(v,b[k],t));};
// where the grinds have come to at x: from the back, and from the belly
NC.cut=x=>{const [,a,b]=row(NC.blade,x);if(x>=11.47){const y=lerp(a,b,NC.ridge(x));return[y,y];}if(x<7.95)return[a,b];const P=NC.plunge;let i=0;while(i<P.length-2&&P[i+1][0]<x)i++;const q=P[i],r=P[i+1],o=P[Math.max(0,i-1)],z=P[i+2]||[2*r[0]-q[0],2*r[1]-q[1],2*r[2]-q[2]],t=clamp((x-q[0])/(r[0]-q[0]),0,1);
  // (a smooth curve through the readings)
  const S=[1,2].map(k=>{const s=(r[k]-o[k])/2,e=(z[k]-q[k])/2;return q[k]+t*(s+t*(3*(r[k]-q[k])-2*s-e+t*(2*(q[k]-r[k])+s+e)));});return[lerp(a,b,S[0]),lerp(a,b,S[1])];};
// the two ends of a ring of the handle: its back's and its belly's
const ends=NC.ends=([x,y,d,h],k=1)=>{const a=d*Math.PI/180,s=Math.sin(a)*h*k,c=Math.cos(a)*h*k;return[[x-s,y-c],[x+s,y+c]];};
const STEEL={b:'#a4afbb',s:'#5f6b79',l:'#dde4eb',e:'#ffffff',o:'#0b0c0f'},WOOD={b:'#231a1a',s:'#100b0b',l:'#4f4346',o:'#070405'},BRASS={b:'#b98d3c',s:'#6b4a19',l:'#ffe08f',e:'#fff3c4',o:'#130d04'},INK='#1b1d29',HIDE={b:'#19181c',s:'#0c0b0e',l:'#3b3a42',o:'#050406'};
NC.col={STEEL,WOOD,BRASS,INK,HIDE};
def('noncado','dagger','Non Cado','a curved knife with a flared, engraved blade and a fluted handle of dark wood',B=>{
  const at=(G,q)=>{const [a,b]=ends(G);return[lerp(a[0],b[0],q),lerp(a[1],b[1],q)];},side=(L,q)=>L.map(G=>at(G,q)),strip=(L,q0,q1)=>pPoly([...side(L,q0),...side(L,q1).reverse()]);
  // the handle: its outline round the domed end, the light along its back, the shade under its belly, the flutes and the three rings cut round it
  {const g=NC.grip,z=g[g.length-1],a=z[2]*Math.PI/180,dome=[];for(let i=1;i<12;i++){const t=i/12*Math.PI,q=.5-.5*Math.cos(t),p=at(z,q),u=Math.sin(t)*NC.dome;dome.push([p[0]-Math.cos(a)*u,p[1]+Math.sin(a)*u]);}
    B.part(pPoly([...side(g,0),...dome,...side(g,1).reverse()]),WOOD);B.fill(strip(g,.08,.34),WOOD.l,.55);B.fill(strip(g,.74,.98),WOOD.s,.8);B.fill(pPoly([at(z,.04),...dome,at(z,.96)]),WOOD.l,.4);
    const f=g.slice(3,10),fl=new Path2D();for(let k=0;k<7;k++){const q=.5-.5*Math.cos((k+.5)/7*Math.PI);pLine(side(f,q),fl);}B.line(fl,WOOD.o,.16,.9);
    const rg=new Path2D();for(const r of NC.rings){const [a,b]=ends([...r,row(g.map(v=>[-v[0],...v.slice(1)]),-r[0])[3]],1);pLine([a,b],rg);}B.line(rg,WOOD.o,.3,1);}
  // the brass collar
  B.part(strip(NC.collar,0,1),BRASS);B.fill(strip(NC.collar,.12,.36),BRASS.l,.75);B.fill(strip(NC.collar,.72,.96),BRASS.s,.75);
  // the blade: the flat, the two grinds, the ridge between them, the edge
  const T=NC.blade,sk=(x,y)=>x+(NC.base(y)-5.02)*clamp((7-x)/1.98,0,1),bk=T.map(([x,a])=>[sk(x,a),a]),be=T.map(([x,,b])=>[sk(x,b),b]);B.part(pPoly([...bk,...be.slice().reverse()]),STEEL);
  const xs=[...NC.plunge.map(p=>p[0]),...T.filter(p=>p[0]>11.5).map(p=>p[0])],cut=xs.map(x=>[x,...NC.cut(x)]),eb=xs.map(x=>[x,row(T,x)[2]]),ab=xs.map(x=>[x,row(T,x)[1]]);
  B.fill(pPoly([...ab,...cut.map(([x,a])=>[x,a]).reverse()]),STEEL.s,.8);B.fill(pPoly([...eb,...cut.map(([x,,b])=>[x,b]).reverse()]),STEEL.l,.85);
  B.fill(pPoly([...eb,...eb.map(([x,y],i)=>[x,lerp(y,cut[i][2],.2)]).reverse()]),STEEL.e,.7);B.line(pLine(cut.filter(c=>c[0]>11.4).map(([x,a])=>[x,a])),STEEL.e,.16,.7);
  {const s=new Path2D();for(const [x0,y0,x1,y1] of NC.slots){s.moveTo(x0,y0);s.lineTo(x1,y1);}B.line(s,INK,.17,1);}
  B.faces=NC.marks.map(L=>{const p=new Path2D();for(const q of L)pPoly(q,p);return[{p,fill:INK,rule:'evenodd'}];});
  // the guard over the joint, the dark line where the blade leaves it
  B.line(pLine([[NC.base(-2.3)-.02,-2.3],[NC.base(2.5)-.02,2.5]]),STEEL.o,.3,1);
  {const {hb,bb,hl,bl}=NC.guard,m=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];B.part(pPoly([hb,bb,bl,hl]),STEEL);B.fill(pPoly([m(hb,bb,.15),m(hb,bb,.5),m(hl,bl,.5),m(hl,bl,.15)]),STEEL.l,.8);B.fill(pPoly([m(hb,bb,.74),bb,bl,m(hl,bl,.74)]),STEEL.s,.7);}
  B.rimE=pLine(be);B.rimS=pLine(bk);B.rimCol='#ffffff';B.rimW=.6;B.glintAt(9,25,1.2);B.dx=NC.hold;
},SC(WOOD.b,'brass',{kind:'wood',paint(c,k,paint){const B={ops:[]},fill=(p,f,a)=>B.ops.push({p,fill:f,a}),part=(p,m,lw)=>B.ops.push({p,stroke:m.o,lw:lw||.9},{p,fill:m.b}),L=[...NC.sheath.map(r=>r.slice(0,3)),...NC.tail.map(r=>r.slice(0,3))],up=(q,x0,x1)=>L.filter(r=>r[0]>=x0&&r[0]<=x1).map(r=>[r[0],lerp(r[1],r[2],q)]),strip=(q0,q1,x0,x1)=>{const e=x=>{const r=row(L,x);return[r[0],r[1],r[2]];},R=[e(x0),...L.filter(r=>r[0]>x0&&r[0]<x1),e(x1)];return pPoly([...R.map(r=>[r[0],lerp(r[1],r[2],q0)]),...R.map(r=>[r[0],lerp(r[1],r[2],q1)]).reverse()]);};void up;
  const lp=NC.loop;part(pRound(lp.x0,lp.y0,2,lp.y1,.4),HIDE);fill(pRound(lp.x0+.25,lp.y0+.2,1.9,lp.y0+.6,.2),HIDE.l,.7);
  part(strip(0,1,0,23.36),WOOD);fill(strip(.08,.3,.1,22.6),WOOD.l,.6);fill(strip(.76,.98,.1,22.6),WOOD.s,.8);
  part(strip(-.02,1.02,...NC.leather),HIDE,.5);fill(strip(.1,.3,...NC.leather),HIDE.l,.8);
  for(const [a,b] of NC.bands){part(strip(-.03,1.03,a,b),BRASS,.6);fill(strip(.12,.34,a,b),BRASS.l,.85);fill(strip(.74,.98,a,b),BRASS.s,.75);}
  paint(c,B,k);}}));}
// ===== NON CADO UI END =====
