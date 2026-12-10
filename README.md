<div align="center">
    <h1>rp Roxy</h1>
    <p><strong>Rose Park Proxy</strong></p>
    <p>A clean, fast web proxy built for Rose Park.</p>
</div>

---

**rp Roxy** is a customized fork of Interstellar focused on speed, simplicity, and a clean black & white look.

### Features

- About:Blank Cloaking
- Tab Cloaking
- Wide collection of apps & games
- Clean, Easy to use UI
- Inspect Element
- Various Themes
- Password Protection
- Built-in Tab System
- Now.gg Support
- Fast Speeds
- GeForce NOW Support
- Quick Links for popular sites

---

### Password Protection

Password protection is **enabled** by default.

1. Open `config.js`
2. Change the password in the `users` section:

```js
users: {
  roxy: "your-secure-password-here",
},
```

You can add more users if needed.

---

### Deployment

> **Important**  
> You cannot deploy this to pure static hosts (GitHub Pages, plain Netlify static, Cloudflare Pages alone) without a proper backend + Wisp server.

#### Recommended options:

- **GitHub Codespaces** (fastest for testing)
- **Railway**
- **Render**
- Any VPS / Docker host

#### GitHub Codespaces (quick start)

1. Open this repository
2. Click the green **Code** button → **Codespaces** → **Create codespace on main**
3. In the terminal run:

```bash
pnpm i && pnpm start
```

4. Make the port public when prompted
5. Open the link from the Ports tab

---

### Customization Progress

- [x] Password protection enabled
- [x] Basic branding started
- [ ] Logo + favicon swap
- [ ] Quick Links list
- [ ] Theme polish (black/white)
- [ ] Math Mode cloak page

---

Based on [UseInterstellar/Interstellar](https://github.com/UseInterstellar/Interstellar)
