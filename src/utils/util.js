function lt() {
  // 使用排列三专用的键名前缀
  var t = localStorage.getItem("pl3_fourSetNum"),
    e = localStorage.getItem("pl3_threeSetNum"),
    i = localStorage.getItem("pl3_twoSetNum"),
    a = localStorage.getItem("pl3_oneSetNum"),
    s = localStorage.getItem("pl3_twoHasNum"),
    o = localStorage.getItem("pl3_threeHasNum"),
    r = [];
  r = t
    ? JSON.parse(t)
    : Array.from(
        {
          length: 1000,
        },
        function (t, e) {
          return "X" + e.toString().padStart(3, "0");
        },
      );
  var l = [];
  if (e) l = JSON.parse(e);
  else
    for (var c = 0; c < r.length; c++)
      for (var u = 1; u <= 3; u++) l.push(ct(r[c], [u]));
  l = Array.from(new Set(l));
  var h = [];
  if (i) h = JSON.parse(i);
  else
    for (var d = 0; d < r.length; d++)
      for (var m = 1; m <= 3; m++)
        for (var g = m + 1; g <= 3; g++) h.push(ct(r[d], [m, g]));
  h = Array.from(new Set(h));
  var f = [];
  // 排列三不需要oneSetNum，因为三位数不能去掉3个位置
  if (a) f = JSON.parse(a);
  // else: 保持为空数组
  var x = [];
  if (s) x = JSON.parse(s);
  else
    for (var y = 0; y <= 99; y++) {
      var w = y.toString().padStart(2, "0");
      x.push(ut(w));
    }
  x = Array.from(new Set(x));
  var k = [];
  if (o) k = JSON.parse(o);
  else
    for (var C = 0; C <= 999; C++) {
      var N = C.toString().padStart(3, "0");
      k.push(ut(N));
    }
  return (
    (k = Array.from(new Set(k))),
    setTimeout(function () {
      (localStorage.setItem("pl3_fourSetNum", JSON.stringify(r)),
        localStorage.setItem("pl3_threeSetNum", JSON.stringify(l)),
        localStorage.setItem("pl3_twoSetNum", JSON.stringify(h)),
        localStorage.setItem("pl3_oneSetNum", JSON.stringify(f)),
        localStorage.setItem("pl3_twoHasNum", JSON.stringify(x)),
        localStorage.setItem("pl3_threeHasNum", JSON.stringify(k)));
    }, 0),
    {
      zeroX: r,
      oneX: l,
      twoX: h,
      threeX: f,
      twoHasNum: x,
      threeHasNum: k,
    }
  );
}
function ct(t, e) {
  var i = t.split("");
  return (
    e.forEach(function (t) {
      i[t] = "X";
    }),
    i.join("")
  );
}
function ut(t) {
  return t.split("").sort().join("");
}
function ht(t, e) {
  switch (t) {
    case "oneSet":
      return e.twoSetNum;  // 一定:有2个X
    case "twoSet":
      return e.threeSetNum;  // 二定:有1个X
    case "threeSet":
      return e.fourSetNum;  // 三定:完整三位数,无X
    case "fourSet":
      return e.fourSetNum;  // 保留兼容性
    case "twoHas":
      return e.twoHasNum;
    case "threeHas":
      return e.threeHasNum;
    default:
      return [];
  }
}
function dt(t) {
  for (var e = [], i = 0; i < t.length; i++) t[i] && e.push(i);
  return e.join("");
}
function mt(t) {
  return t.replace(/X/g, "");
}
function gt(t, e) {
  var n = e.bai,
    a = e.shi,
    s = e.ge,
    o = (e.da, e.xiao, e.dan, e.shuang, e.num),
    r = dt(o);
  return r.length
    ? ((e.flag = !0),
      n || a || s
        ? t.filter(function (t) {
            var e = !1;
            return (
              n && r.includes(t[1]) && (e = !0),
              a && r.includes(t[2]) && (e = !0),
              s && r.includes(t[3]) && (e = !0),
              e
            );
          })
        : [])
    : ((e.flag = !1), t);
}
function ft(t, e) {
  var i = e.inc,
    n = e.exc,
    s = e.bai,
    o = e.shi,
    r = e.ge,
    c = s.split(""),
    u = o.split(""),
    h = r.split("");
  return (s.length || o.length || r.length) && (i || n)
    ? ((e.flag = !0),
      i
        ? t.filter(function (t) {
            // 排列三格式：X + 百十个（索引1,2,3）
            // 如果某个位置设置了条件但该位置是X，则直接排除
            if (s.length && t[1] === 'X') return false;
            if (o.length && t[2] === 'X') return false;
            if (r.length && t[3] === 'X') return false;

            return (
              (!c.length || c.includes(t[1])) &&
              (!u.length || u.includes(t[2])) &&
              (!h.length || h.includes(t[3]))
            );
          })
        : n
          ? t.filter(function (t) {
              // 排除逻辑：如果某个位置设置了条件
              // 1. 该位置是X -> 排除（因为X不符合任何明确的排除条件）
              // 2. 该位置有明确数字且匹配排除条件 -> 排除
              if (s.length && t[1] === 'X') return false; // 百位是X，排除
              if (o.length && t[2] === 'X') return false; // 十位是X，排除
              if (r.length && t[3] === 'X') return false; // 个位是X，排除

              // 检查非X位置是否匹配排除条件
              var baiMatch = s.length && c.includes(t[1]);
              var shiMatch = o.length && u.includes(t[2]);
              var geMatch = r.length && h.includes(t[3]);

              // 如果设置了多个位置，需要所有设置的位置都匹配才排除
              var setPositions = [];
              if (s.length) setPositions.push(baiMatch);
              if (o.length) setPositions.push(shiMatch);
              if (r.length) setPositions.push(geMatch);

              // 只有所有设置的位置都匹配时，才排除
              var shouldExclude = setPositions.length > 0 && setPositions.every(function(match) { return match; });

              return !shouldExclude;
            })
          : void 0)
    : ((e.flag = !1), t);
}
function pt(t, e) {
  for (var i = !0, n = 0; n < e.length; n++)
    if (e[n] && "X" === t[n]) {
      i = !1;
      break;
    }
  return i;
}
function vt(t, e) {
  for (var i = 0, n = 0; n < t.length; n++) t[n] === e && i++;
  return i;
}
function bt(t, e, i) {
  var n = e.inc,
    a = e.exc,
    s = e.setCnt;
  if (!s[0].length && !s[1].length && !s[2].length)
    return ((e.flag = !1), t);
  if (!n && !a) return ((e.flag = !1), t);
  e.flag = !0;
  for (var o = "", r = 0; r < i; r++)
    s[r].length ? (o += s[r]) : (o += "0123456789");
  return t.filter(function (t) {
    for (var e = !0, a = 0; a < i; a++) {
      var r = !1;
      if (s[a].length) {
        for (var l = 0; l < t.length; l++)
          if (s[a].includes(t[l])) {
            r = !0;
            break;
          }
      } else r = !0;
      if (!r) {
        e = !1;
        break;
      }
    }
    for (var c = !0, u = 0; u < t.length; u++)
      if ("X" !== t[u]) {
        var h = vt(t, t[u]),
          d = vt(o, t[u]);
        if (h > d) {
          c = !1;
          break;
        }
      }
    var m = e && c;
    return n ? m : !m;
  });
}
function _t(t, e, i) {
  var n = e.inc,
    a = e.exc,
    s = e.setCnt;
  if (!s[0].length && !s[1].length && !s[2].length) return ((e.flag = !1), t);
  if (!n && !a) return ((e.flag = !1), t);
  e.flag = !0;
  for (var o = "", r = 0; r < i; r++)
    s[r].length ? (o += s[r]) : (o += "0123456789");
  return t.filter(function (t) {
    for (var e = !0, a = 0; a < i; a++) {
      var r = !1;
      if (s[a].length) {
        for (var l = 0; l < t.length; l++)
          if (s[a].includes(t[l])) {
            r = !0;
            break;
          }
      } else r = !0;
      if (!r) {
        e = !1;
        break;
      }
    }
    for (var c = !0, u = 0; u < t.length; u++)
      if ("X" !== t[u]) {
        var h = vt(t, t[u]),
          d = vt(o, t[u]);
        if (h > d) {
          c = !1;
          break;
        }
      }
    var m = e && c;
    return n ? m : !m;
  });
}
function xt(t) {
  if (0 === t) return "0";
  if (!t) return "";
  var e = "".concat(t);
  return e[e.length - 1];
}
function yt(t, e, i) {
  if (2 === e || 3 === e)
    for (var n = 0; n < t.length; n++)
      for (var a = n + 1; a < t.length; a++) {
        var s = 1 * t[n] + 1 * t[a];
        if (2 === e) {
          if (xt(s) === i) return !0;
        } else
          for (var o = a + 1; o < t.length; o++) {
            var r = s + 1 * t[o];
            if (xt(r) === i) return !0;
          }
      }
  return !1;
}
function wt(t) {
  for (var e = "", i = 0; i < t.length; i++) {
    if ("X" === t[i]) {
      e = "N";
      break;
    }
    e = 1 * e + 1 * t[i];
  }
  return xt(e);
}
function kt(t, e) {
  var i = e.inc,
    n = e.exc,
    a = e.setCnt;
  
  // 检查是否有任何有效的条件
  var hasCondition = false;
  for (var c = 0; c < a.length; c++) {
    if (a[c].cnt.length && (a[c].bai || a[c].shi || a[c].ge)) {
      hasCondition = true;
      break;
    }
  }
  
  if (!hasCondition || (!i && !n)) {
    e.flag = false;
    return t;
  }
  
  e.flag = true;
  
  return t.filter(function (num) {
    // 对每个 setCnt 条目，检查是否满足条件
    var allMatch = true;
    
    for (var idx = 0; idx < a.length; idx++) {
      var condition = a[idx];
      
      // 如果这个条目没有设置合数，跳过
      if (!condition.cnt.length) continue;
      
      // 如果这个条目没有选择任何位置，跳过
      if (!condition.bai && !condition.shi && !condition.ge) continue;
      
      // 计算选中位置的和
      // 注意：排列三格式为 "X" + 三位数字，索引0固定为X，索引1=百，2=十，3=个
      var sum = 0;
      var hasX = false;
      
      if (condition.bai) {
        if (num[1] === 'X') {
          hasX = true;
        } else {
          sum += parseInt(num[1]);
        }
      }
      
      if (condition.shi) {
        if (num[2] === 'X') {
          hasX = true;
        } else {
          sum += parseInt(num[2]);
        }
      }
      
      if (condition.ge) {
        if (num[3] === 'X') {
          hasX = true;
        } else {
          sum += parseInt(num[3]);
        }
      }
      
      // 如果有 X，无法判断，跳过这个号码
      if (hasX) {
        allMatch = false;
        break;
      }
      
      // 取个位数
      var sumMod = sum % 10;
      var sumStr = sumMod.toString();
      
      // 检查和是否在 cnt 中
      if (!condition.cnt.includes(sumStr)) {
        allMatch = false;
        break;
      }
    }
    
    // 根据 inc/exc 决定是保留还是排除
    return i ? allMatch : !allMatch;
  });
}
function Ct(t, e) {
  var i = e.hasErShuHe,
    n = e.erShuHe,
    a = e.hasSanShuHe,
    s = e.sanShuHe;
  return ((i && n.length) || (a && s.length)) && (i || a)
    ? ((e.flag = !0),
      t.filter(function (t) {
        var e = !1,
          o = !1;
        if (i && n.length) {
          e = !0;
          for (var r = 0; r < n.length; r++)
            if (yt(t, 2, n[r])) {
              o = !0;
              break;
            }
        }
        var l = !1,
          c = !1;
        if (a && s.length) {
          l = !0;
          for (var u = 0; u < s.length; u++)
            if (yt(t, 3, s[u])) {
              c = !0;
              break;
            }
        }
        return e && l ? o && c : e ? o : l ? c : void 0;
      }))
    : ((e.flag = !1), t);
}
function Nt(t) {
  for (var e = 0, i = 0; i < t.length; i++) "X" !== t[i] && (e += 1 * t[i]);
  return e;
}
function St(t, e) {
  var i = e.start,
    n = e.end;
  return i.length || n.length
    ? ((e.flag = !0),
      t.filter(function (t) {
        var e = Nt(t);
        // 只设置了start，返回所有等于start的值（不是大于等于）
        if (i.length && !n.length) {
          return e === parseInt(i, 10);
        }
        // 只设置了end，返回所有等于end的值
        if (!i.length && n.length) {
          return e === parseInt(n, 10);
        }
        // 同时设置了start和end，返回在范围内的值
        if (i.length && n.length) {
          return e >= parseInt(i, 10) && e <= parseInt(n, 10);
        }
        return false;
      }))
    : ((e.flag = !1), t);
}
function zt(t, e) {
  var i = e.cnt;
  return i.length
    ? ((e.flag = !0),
      t.filter(function (t) {
        for (var e = !0, n = i, a = 0; a < t.length; a++)
          if ("X" !== t[a] && n.includes(t[a])) n = n.replace(t[a], "");
          else if ("X" !== t[a]) {
            e = !1;
            break;
          }
        return e;
      }))
    : ((e.flag = !1), t);
}
function At(t, e) {
  var i = e.cnt;
  if (!i.length) return ((e.flag = !1), t);
  e.flag = !0;
  var n = i.split("");
  return t.filter(function (t) {
    for (var e = mt(t), i = e, a = 0; a < n.length; a++)
      t.includes(n[a]) && (i = i.replace(n[a], ""));
    return e.length > n.length
      ? i.length === e.length - n.length
      : 0 === i.length;
  });
}
function Lt(t, e) {
  var i = e.cnt;
  if (!i.length) return ((e.flag = !1), t);
  e.flag = !0;
  var n = i.split("");
  return t.filter(function (t) {
    for (var e = !0, i = 0; i < n.length; i++) t.includes(n[i]) && (e = !1);
    return e;
  });
}
function Dt(t, e) {
  var n = e.bai,
    a = e.shi,
    s = e.ge;
  return n || a || s
    ? ((e.flag = !0),
      t.filter(function (t) {
        var e = !0;
        return (
          n && "X" !== t[1] && (e = !1),
          a && "X" !== t[2] && (e = !1),
          s && "X" !== t[3] && (e = !1),
          e
        );
      }))
    : ((e.flag = !1), t);
}
function Tt(t, e) {
  var i = e.inc,
    n = e.exc,
    a = e.han,
    s = e.fushi;
  return (a.length || s.length) && (i || n)
    ? ((e.flag = !0),
      t.filter(function (t) {
        var hanMatch = !1;
        // han条件：号码包含指定数字中的任意一个
        if (a.length) {
          for (var h = 0; h < a.length; h++) {
            if (t.includes(a[h])) {
              hanMatch = !0;
              break;
            }
          }
        }

        var fushiMatch = !1;
        // fushi条件：根据模式不同含义不同
        if (s.length) {
          if (i) {
            // 包含模式：号码的所有非X数字都是指定数字
            fushiMatch = !0;
            var hasNonX = !1; // 标记是否有非X数字
            for (var f = 0; f < t.length; f++) {
              if ("X" !== t[f]) {
                hasNonX = !0;
                if (!s.includes(t[f])) {
                  fushiMatch = !1;
                  break;
                }
              }
            }
            // 如果没有非X数字，也视为不匹配
            if (!hasNonX) fushiMatch = !1;
          } else if (n) {
            // 排除模式：排除完全由指定数字组成的号码（所有非X数字都是指定数字）
            fushiMatch = !0;
            var hasNonX = !1; // 标记是否有非X数字
            for (var f2 = 0; f2 < t.length; f2++) {
              if ("X" !== t[f2]) {
                hasNonX = !0;
                if (!s.includes(t[f2])) {
                  fushiMatch = !1;
                  break;
                }
              }
            }
            // 如果没有非X数字，也视为不匹配（不排除）
            if (!hasNonX) fushiMatch = !1;
          }
        }

        // 根据用户要求调整逻辑：
        // 包含模式：优先取fushi，如果两个同时存在只取fushi
        // 排除模式：号码满足han或fushi中的任意一个就应该被排除
        var matches = !1;
        if (i) {
          // 包含模式
          if (s.length) {
            // 如果有fushi，只使用fushi
            matches = fushiMatch;
          } else if (a.length) {
            // 只有han，使用han
            matches = hanMatch;
          }
        } else if (n) {
          // 排除模式：满足han或fushi中的任意一个就排除
          if (a.length && s.length) {
            // 同时有han和fushi，使用OR逻辑
            matches = hanMatch || fushiMatch;
          } else if (a.length) {
            // 只有han条件
            matches = hanMatch;
          } else if (s.length) {
            // 只有fushi条件
            matches = fushiMatch;
          }
        }

        // 根据模式返回结果
        return i ? matches : n ? !matches : false;
      }))
    : ((e.flag = !1), t);
}
function Ot(t, e) {
  // for (var i = !1, a = !1, s = !1, o = !1, r = [], l = 0; l < t.length; l++)
  //   if ("X" !== t[l]) {
  //     if (t.split(t[l]).length - 1 === 2 && (r.push(t[l]), (i = !0), 2 === e))
  //       break;
  //     if (t.split(t[l]).length - 1 === 3 && ((s = !0), 3 === e)) break;
  //     if (t.split(t[l]).length - 1 === 4 && ((o = !0), 4 === e)) break;
  //     if (((r = Array.from(new Set(r))), r.length >= 2 && ((a = !0), 22 === e)))
  //       break;
  //   }
  // return 2 === e ? i : 22 === e ? a : 3 === e ? s : 4 === e && o;
    for (var i = !1, a = !1, s = !1, o = !1, r = [], l = 0; l < t.length; l++)
    if ("X" !== t[l]) {
      var count = t.split(t[l]).length - 1;
      
      if (count === 2 && (r.push(t[l]), (i = !0), 2 === e)) break;
      // 修改：出现3次或以上都算满足3次条件
      if (count >= 3 && ((s = !0), 3 === e)) break;
      if (count === 4 && ((o = !0), 4 === e)) break;
      
      // 相同数字的判断
      var chars = Array.from(new Set(t.split('').filter(c => c !== 'X')));
      if (chars.length === 1 && 22 === e) {
        a = !0;
        break;
      }
      
      if (((r = Array.from(new Set(r))), r.length >= 2 && ((a = !0), 22 === e)))
        break;
    }
  return 2 === e ? i : 22 === e ? a : 3 === e ? s : 4 === e && o;
}
function Mt(t, e) {
  var i = e.erChong,
    n = e.ererChong,
    a = e.sanChong,
    s = e.siChong;
  return i.inc || i.exc || n.inc || n.exc || a.inc || a.exc || s.inc || s.exc
    ? ((e.flag = !0),
      t.filter(function (t) {
        var e = !0;
        return (
          i.inc && (Ot(t, 2) || (e = !1)),
          i.exc && Ot(t, 2) && (e = !1),
          n.inc && (Ot(t, 22) || (e = !1)),
          n.exc && Ot(t, 22) && (e = !1),
          a.inc && (Ot(t, 3) || (e = !1)),
          a.exc && Ot(t, 3) && (e = !1),
          s.inc && (Ot(t, 4) || (e = !1)),
          s.exc && Ot(t, 4) && (e = !1),
          e
        );
      }))
    : ((e.flag = !1), t);
}
function Ft(t) {
  return "".concat(1 * t >= 10 ? 1 * t - 10 : 1 * t < 0 ? 1 * t + 10 : t);
}
function Xt(t, e) {
  for (var i = !1, n = !1, a = !1, s = 0; s < t.length; s++) {
    var o = t[s];
    if ("X" !== o) {
      var r = Ft(1 * o + 1),
        l = Ft(1 * o - 1);
      if (t.includes(r)) {
        if (((i = !0), 2 === e)) break;
        var c = Ft(1 * o + 2);
        if (t.includes(c)) {
          if (((n = !0), 3 === e)) break;
          var u = Ft(1 * o + 3);
          if (t.includes(u) && ((a = !0), 4 === e)) break;
        }
      }
      if (t.includes(l)) {
        if (((i = !0), 2 === e)) break;
        var h = Ft(1 * o - 2);
        if (t.includes(h)) {
          if (((n = !0), 3 === e)) break;
          var d = Ft(1 * o - 3);
          if (t.includes(d) && ((a = !0), 4 === e)) break;
        }
      }
    }
  }
  return 2 === e ? i : 3 === e ? n : 4 === e && a;
}
function Pt(t, e) {
  var i = e.erXiongdi,
    n = e.sanXiongdi,
    a = e.siXiongdi;
  return i.inc || i.exc || n.inc || n.exc || a.inc || a.exc
    ? ((e.flag = !0),
      t.filter(function (t) {
        var e = !0;
        return (
          i.inc && (Xt(t, 2) || (e = !1)),
          i.exc && Xt(t, 2) && (e = !1),
          n.inc && (Xt(t, 3) || (e = !1)),
          n.exc && Xt(t, 3) && (e = !1),
          a.inc && (Xt(t, 4) || (e = !1)),
          a.exc && Xt(t, 4) && (e = !1),
          e
        );
      }))
    : ((e.flag = !1), t);
}
function Rt(t) {
  return "".concat(1 * t < 5 ? 1 * t + 5 : 1 * t - 5);
}
function Bt(t, e) {
  var i = e.inc,
    n = e.exc,
    a = e.setCnt;
  return a.length && (i || n)
    ? ((e.flag = !0),
      t.filter(function (t) {
        for (var e = !1, n = 0; n < a.length; n++)
          if (t.includes(a[n]) && t.includes(Rt(a[n]))) {
            e = !0;
            break;
          }
        return i ? e : !e;
      }))
    : ((e.flag = !1), t);
}
function Zt(t, e) {
  return 0 === e ? "02468".includes(t) : 1 === e ? "13579".includes(t) : void 0;
}
function jt(t, e) {
  var i = e.dan,
    n = e.shuang,
    a = (i.inc || i.exc) && (i.qian || i.bai || i.shi || i.ge),
    s = (n.inc || n.exc) && (n.qian || n.bai || n.shi || n.ge);
  if (!a && !s) return ((e.flag = !1), t);
  if (((e.flag = !0), !t.length)) return [];

  // 如果同时有奇数和偶数过滤条件，应该分别处理然后合并结果
  if (a && s) {
    var danResult = It(t, i);
    var shuangResult = Ut(t, n);
    // 根据模式决定如何合并结果
    if (i.inc && n.inc) {
      // 包含模式下，取两个结果的并集
      return Array.from(new Set([].concat(danResult, shuangResult)));
    } else if (i.exc && n.exc) {
      // 排除模式下，先排除奇数再排除偶数
      return Ut(danResult, n);
    } else if (i.inc && n.exc) {
      // 包含奇数但排除偶数
      return Ut(danResult, n);
    } else if (i.exc && n.inc) {
      // 排除奇数但包含偶数
      return It(shuangResult, i);
    }
  } else if (a) {
    // 只有奇数过滤
    return It(t, i);
  } else {
    // 只有偶数过滤
    return Ut(t, n);
  }
}
function It(t, e) {
  var i = e.inc,
    n = e.exc,
    s = e.bai,
    o = e.shi,
    r = e.ge;
  if ((!i && !n) || !(s || o || r)) return t;
  if (!t.length) return [];
  var l = t[0].length;
  return t.filter(function (t) {
    var shouldInclude = true;
    var hasX = false;

    if (4 === l) {
      if (s) {
        if (t[1] === 'X') hasX = true;
        else if (i && !Zt(t[1], 1)) shouldInclude = false; // 包含模式：如果不是奇数，则不应包含
        else if (n && Zt(t[1], 1)) shouldInclude = false; // 排除模式：如果是奇数，则不应包含
      }
      if (o) {
        if (t[2] === 'X') hasX = true;
        else if (i && !Zt(t[2], 1)) shouldInclude = false; // 包含模式：如果不是奇数，则不应包含
        else if (n && Zt(t[2], 1)) shouldInclude = false; // 排除模式：如果是奇数，则不应包含
      }
      if (r) {
        if (t[3] === 'X') hasX = true;
        else if (i && !Zt(t[3], 1)) shouldInclude = false; // 包含模式：如果不是奇数，则不应包含
        else if (n && Zt(t[3], 1)) shouldInclude = false; // 排除模式：如果是奇数，则不应包含
      }
    }

    if (2 === l) {
      if (o && t[0] === 'X') hasX = true;
      else if (o) {
        if (i && !Zt(t[0], 1)) shouldInclude = false; // 包含模式：如果不是奇数，则不应包含
        else if (n && Zt(t[0], 1)) shouldInclude = false; // 排除模式：如果是奇数，则不应包含
      }
      if (r && t[1] === 'X') hasX = true;
      else if (r) {
        if (i && !Zt(t[1], 1)) shouldInclude = false; // 包含模式：如果不是奇数，则不应包含
        else if (n && Zt(t[1], 1)) shouldInclude = false; // 排除模式：如果是奇数，则不应包含
      }
    }

    // 如果有X，无论是包含还是排除模式，都直接排除该号码
    // 因为我们无法确定X是否满足奇数条件
    if (hasX) return false;

    // 在包含模式下，只有当所有指定位置都是奇数时才包含
    // 在排除模式下，只要有一个位置是奇数就排除
    return shouldInclude;
  });
}
function Ut(t, e) {
  var i = e.inc,
    n = e.exc,
    s = e.bai,
    o = e.shi,
    r = e.ge;
  if ((!i && !n) || !(s || o || r)) return t;
  if (!t.length) return [];
  var l = t[0].length;
  return t.filter(function (t) {
    var shouldInclude = true;
    var hasX = false;

    // 排列三：长度为4（X+3位数字），索引1=百，2=十，3=个
    if (4 === l) {
      if (s) {
        if (t[1] === 'X') hasX = true;
        else if (i && !Zt(t[1], 0)) shouldInclude = false; // 包含模式：如果不是偶数，则不应包含
        else if (n && Zt(t[1], 0)) shouldInclude = false; // 排除模式：如果是偶数，则不应包含
      }
      if (o) {
        if (t[2] === 'X') hasX = true;
        else if (i && !Zt(t[2], 0)) shouldInclude = false; // 包含模式：如果不是偶数，则不应包含
        else if (n && Zt(t[2], 0)) shouldInclude = false; // 排除模式：如果是偶数，则不应包含
      }
      if (r) {
        if (t[3] === 'X') hasX = true;
        else if (i && !Zt(t[3], 0)) shouldInclude = false; // 包含模式：如果不是偶数，则不应包含
        else if (n && Zt(t[3], 0)) shouldInclude = false; // 排除模式：如果是偶数，则不应包含
      }
    }
    // 二字现/三字现：长度为2或3
    if (2 === l) {
      if (o && t[0] === 'X') hasX = true;
      else if (o) {
        if (i && !Zt(t[0], 0)) shouldInclude = false; // 包含模式：如果不是偶数，则不应包含
        else if (n && Zt(t[0], 0)) shouldInclude = false; // 排除模式：如果是偶数，则不应包含
      }
      if (r && t[1] === 'X') hasX = true;
      else if (r) {
        if (i && !Zt(t[1], 0)) shouldInclude = false; // 包含模式：如果不是偶数，则不应包含
        else if (n && Zt(t[1], 0)) shouldInclude = false; // 排除模式：如果是偶数，则不应包含
      }
    }

    // 如果有X，无论是包含还是排除模式，都直接排除该号码
    // 因为我们无法确定X是否满足偶数条件
    if (hasX) return false;

    // 在包含模式下，只有当所有指定位置都是双数时才包含
    // 在排除模式下，只要有一个位置是双数就排除
    return shouldInclude;
  });
}
function qt(t, e) {
  return 0 === e ? "01234".includes(t) : 1 === e ? "56789".includes(t) : void 0;
}
function Ht(t, e) {
  var i = e.da,
    n = e.xiao,
    a = (i.inc || i.exc) && (i.qian || i.bai || i.shi || i.ge),
    s = (n.inc || n.exc) && (n.qian || n.bai || n.shi || n.ge);
  if (!a && !s) return ((e.flag = !1), t);
  if (((e.flag = !0), !t.length)) return [];
  var o = Wt(t, i);
  return ((o = $t(o, n)), o);
}
function Wt(t, e) {
  var i = e.inc,
    n = e.exc,
    s = e.bai,
    o = e.shi,
    r = e.ge;
  if ((!i && !n) || !(s || o || r)) return t;
  if (!t.length) return [];
  var l = t[0].length;
  return t.filter(function (t) {
    var e = !0;
    return (
      4 === l &&
        (s && (qt(t[1], 1) || (e = !1)),
        o && (qt(t[2], 1) || (e = !1)),
        r && (qt(t[3], 1) || (e = !1))),
      2 === l &&
        (o && (qt(t[0], 1) || (e = !1)), r && (qt(t[1], 1) || (e = !1))),
      i ? e : !e
    );
  });
}
function $t(t, e) {
  var i = e.inc,
    n = e.exc,
    s = e.bai,
    o = e.shi,
    r = e.ge;
  if ((!i && !n) || !(s || o || r)) return t;
  if (!t.length) return [];
  var l = t[0].length;
  return t.filter(function (t) {
    var e = !0;
    return (
      4 === l &&
        (s && (qt(t[1], 0) || (e = !1)),
        o && (qt(t[2], 0) || (e = !1)),
        r && (qt(t[3], 0) || (e = !1))),
      2 === l &&
        (o && (qt(t[0], 0) || (e = !1)), r && (qt(t[1], 0) || (e = !1))),
      i ? e : !e
    );
  });
}
function Et(t) {
  for (var e = Array(10).fill(!1), i = 0; i < t.length; i++) {
    var n = t[i];
    if (e[n]) return !0;
    e[n] = !0;
  }
  return !1;
}
function Vt(t) {
  return t.filter(function (t) {
    return !Et(t);
  });
}

export {
  lt,
  ct,
  ut,
  ht,
  dt,
  mt,
  gt,
  ft,
  pt,
  vt,
  bt,
  _t,
  xt,
  yt,
  wt,
  kt,
  Ct,
  Nt,
  St,
  zt,
  At,
  Lt,
  Dt,
  Tt,
  Ot,
  Mt,
  Ft,
  Xt,
  Pt,
  Rt,
  Bt,
  Zt,
  jt,
  It,
  Ut,
  qt,
  Ht,
  Wt,
  $t,
  Et,
  Vt,
};
