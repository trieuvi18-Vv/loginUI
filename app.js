$(function(){
  const $bg = $("#spotlight");
  const $card = $("#card");
  const $u = $("#username");
  const $p = $("#password");
  const $bar = $("#bar");
  const $hint = $("#hint");

  const $remember = $("#remember");
  const $forgot = $("#forgot");
  const $signup = $("#signup");

  // ===== Restore "Ghi nhớ" =====
  const savedUser = localStorage.getItem("saved_user");
  if (savedUser) {
    $u.val(savedUser);
    $remember.prop("checked", true);
  }

  // ===== Spotlight (mouse + touch) =====
  function setSpot(x, y){
    $bg.css("--x", x + "px");
    $bg.css("--y", y + "px");
  }
  $(document).on("mousemove", function(e){
    setSpot(e.clientX, e.clientY);
  });
  $(document).on("touchmove", function(e){
    const t = e.originalEvent.touches[0];
    if(t) setSpot(t.clientX, t.clientY);
  });

  // ===== 3D Tilt (mouse + touch) =====
  (function tiltCard(){
    const maxTilt = 10;
    const lift = 10;
    const scale = 1.01;

    function applyTilt(clientX, clientY){
      const rect = $card[0].getBoundingClientRect();
      const px = (clientX - rect.left) / rect.width - 0.5;
      const py = (clientY - rect.top)  / rect.height - 0.5;
      const rotY = px * maxTilt * 2;
      const rotX = -py * maxTilt * 2;

      $card.addClass("is-tilting");
      $card.css("transform",
        `rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(${lift}px) scale(${scale})`
      );
    }

    function resetTilt(){
      $card.removeClass("is-tilting");
      $card.css("transform", "rotateX(0deg) rotateY(0deg) translateZ(0) scale(1)");
    }

    $card.on("mousemove", function(e){ applyTilt(e.clientX, e.clientY); });
    $card.on("mouseleave", resetTilt);

    $card.on("touchstart touchmove", function(e){
      const t = e.originalEvent.touches[0];
      if(!t) return;
      applyTilt(t.clientX, t.clientY);
    });
    $card.on("touchend touchcancel", resetTilt);
  })();

  // ===== Toggle password =====
  $("#toggle").on("click", function(){
    const hidden = $p.attr("type") === "password";
    $p.attr("type", hidden ? "text" : "password");
  });

  // ===== Password strength =====
  function strength(pw){
    let s = 0;
    if(!pw) return 0;
    if(pw.length >= 6) s += 25;
    if(pw.length >= 10) s += 15;
    if(/[A-Z]/.test(pw)) s += 15;
    if(/[0-9]/.test(pw)) s += 15;
    if(/[^A-Za-z0-9]/.test(pw)) s += 20;
    if(pw.length >= 14) s += 10;
    return Math.min(100, s);
  }
  function setHint(score){
    if(score < 30) $hint.text("Yếu: thêm độ dài + số/ký tự đặc biệt.");
    else if(score < 60) $hint.text("Vừa: thêm chữ hoa và ký tự đặc biệt để mạnh hơn.");
    else if(score < 85) $hint.text("Mạnh: khá ổn rồi!");
    else $hint.text("Rất mạnh 🔥: password chất lượng!");
  }
  $p.on("input", function(){
    const sc = strength($p.val());
    $bar.css("width", sc + "%");
    setHint(sc);
  });

  // ===== Ripple =====
  $(".btn").on("click", function(e){
    const $btn = $(this);
    const offset = $btn.offset();
    const x = e.pageX - offset.left;
    const y = e.pageY - offset.top;

    const $r = $("<span/>").addClass("ripple");
    $r.css({ left: x + "px", top: y + "px", width: "12px", height: "12px" });
    $btn.append($r);
    setTimeout(()=> $r.remove(), 600);
  });

  // ===== Validate + shake =====
  function err(id, msg){ $(id).text(msg || ""); }

  $("#loginForm").on("submit", function(e){
    e.preventDefault();
    err("#uErr",""); err("#pErr","");

    let ok = true;
    const u = $u.val().trim();
    const p = $p.val();

    if(u.length < 3){ err("#uErr","User tối thiểu 3 ký tự"); ok = false; }
    if(p.length < 6){ err("#pErr","Password tối thiểu 6 ký tự"); ok = false; }

    if(!ok){
      $card.removeClass("shake");
      void $card[0].offsetWidth;
      $card.addClass("shake");
      return;
    }

    // ===== Save "Ghi nhớ" =====
    if ($remember.length && $remember.is(":checked")) {
      localStorage.setItem("saved_user", u);
    } else {
      localStorage.removeItem("saved_user");
    }

    alert("Login OK (demo)\nUser: " + u);
  });

  // ===== Links: Quên mật khẩu / Tạo mới =====
  if ($forgot.length) {
    $forgot.on("click", function(e){
      e.preventDefault();
      alert("Demo: Quên mật khẩu (chưa nối backend).");
    });
  }

  if ($signup.length) {
    $signup.on("click", function(e){
      e.preventDefault();
      alert("Demo: Tạo tài khoản (chưa nối backend).");
    });
  }
});
