import './App.css'

function App() {
 function handleSubmit(e: React.FormEvent) {
  e.preventDefault();

  const name = document.getElementById("name") as HTMLInputElement;
  const email = document.getElementById("email") as HTMLInputElement;
  const subject = document.getElementById("subject") as HTMLSelectElement;
  const message = document.getElementById("message") as HTMLTextAreaElement;

  let valid = true;

  // NAME
  if (name.value.trim().length < 2) {
    document.getElementById("name-error")!.textContent =
      "Ad en az 2 karakter olmalıdır.";
    valid = false;
  } else {
    document.getElementById("name-error")!.textContent = "";
  }

  // EMAIL
  if (!email.value.includes("@")) {
    document.getElementById("email-error")!.textContent =
      "Geçerli bir e-posta giriniz.";
    valid = false;
  } else {
    document.getElementById("email-error")!.textContent = "";
  }

  // SUBJECT
  if (subject.value === "") {
    document.getElementById("subject-error")!.textContent =
      "Lütfen bir konu seçiniz.";
    valid = false;
  } else {
    document.getElementById("subject-error")!.textContent = "";
  }

  // MESSAGE
  if (message.value.trim().length < 10) {
    document.getElementById("message-error")!.textContent =
      "Mesaj en az 10 karakter olmalıdır.";
    valid = false;
  } else {
    document.getElementById("message-error")!.textContent = "";
  }

  if (valid) {
    alert("Mesaj başarıyla gönderildi ✅");
  }
}
  return (
    <>
      {/* Skip link */}
      <a href="#main-content" className="skip-link">
        Ana içeriğe atla
      </a>

      <header>
        <h1>Sude Demir</h1>
        <nav aria-label="Ana navigasyon">
          <ul>
            <li><a href="#hakkimda">Hakkımda</a></li>
            <li><a href="#projeler">Projeler</a></li>
            <li><a href="#iletisim">İletişim</a></li>
          </ul>
        </nav>
      </header>

      <main id="main-content">

        <section id="hakkimda">
  <h2>Hakkımda</h2>
<ul>
  <li>React</li>
  <li>TypeScript</li>
  <li>Python</li>
  <li>HTML & CSS</li>
</ul>
  <figure>
    <img
      src="/profil.jpg"
      alt="Sude Demir'in profil fotoğrafı"
      width="180"
    />
    <figcaption>Sude Demir</figcaption>
  </figure>

  <p>Yazılım mühendisliği öğrencisiyim.</p>
  <p>Hobilerim: müzik dinlemek</p>
</section>

        <section id="projeler">
  <h2>Projelerim</h2>

  <article>
    <h3>İlk Web Projem</h3>

    <figure>
      <img
        src="/webproje.jpg"
        alt="React ile geliştirdiğim web sitesi ana sayfa görünümü"
        width="300"
      />
    </figure>

    <p>React kullanarak oluşturduğum web sayfası.</p>

    <ul>
      <li>React</li>
      <li>TypeScript</li>
      <li>CSS</li>
    </ul>
  </article>

  <article>
    <h3>Python Şifreleme</h3>

    <figure>
      <img
        src="/pythonproje.jpg"
        alt="Python ile geliştirdiğim şifreleme uygulamasının ekran görüntüsü"
        width="300"
      />
    </figure>

    <p>Python ile şifreleme algoritmaları geliştirdim.</p>

    <ul>
      <li>Python</li>
      <li>Algoritmalar</li>
      <li>Kriptografi Temelleri</li>
    </ul>
  </article>
</section>
      <section id="iletisim">
  <h2>İletişim</h2>

  <form onSubmit={handleSubmit} noValidate>
    <fieldset>
      <legend>İletişim Formu</legend>

      <div className="form-group">
        <label htmlFor="name">Ad Soyad:</label>
        <input
          type="text"
          id="name"
          name="name"
          required
          minLength={2}
          aria-describedby="name-error"
        />
        <small id="name-error" className="error-msg" role="alert"></small>
      </div>

      <div className="form-group">
        <label htmlFor="email">E-posta:</label>
        <input
          type="email"
          id="email"
          name="email"
          required
          aria-describedby="email-error"
        />
        <small id="email-error" className="error-msg" role="alert"></small>
      </div>

      <div className="form-group">
        <label htmlFor="subject">Konu:</label>
        <select
          id="subject"
          name="subject"
          required
          aria-describedby="subject-error"
        >
          <option value="">-- Seçiniz --</option>
          <option value="is">İş Teklifi</option>
          <option value="soru">Soru</option>
          <option value="oneri">Öneri</option>
        </select>
        <small id="subject-error" className="error-msg" role="alert"></small>
      </div>

      <div className="form-group">
        <label htmlFor="message">Mesajınız:</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          minLength={10}
          aria-describedby="message-error"
        ></textarea>
        <small id="message-error" className="error-msg" role="alert"></small>
      </div>

      <button type="submit">Gönder</button>
    </fieldset>
  </form>
</section>

      </main>

      <footer>
        <p>© 2025 Sude Demir</p>
      </footer>
    </>
  )
}

export default App