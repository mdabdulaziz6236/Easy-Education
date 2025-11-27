# Easy Education 

A modern, responsive Next.js (App Router) application with authentication using NextAuth.js.  
This project demonstrates public and protected pages with a clean, polished UI.  



## Demo
**Live Demo:** [https://easy-education-weld.vercel.app/]  

## Features
- Public landing page with 7 sections:
  - Navbar with logo, routes, login/register (sticky & responsive)
  - Hero section with headline, subtitle, CTA
  - 4 relevant content sections (features, items, testimonials, banner)
  - Uniform cards with hover/focus states
  - Footer with links and social icons
- Authentication:
  - Google OAuth login
  - Credential-based login
  - Redirect to home after login
- Protected pages (requires login):
  - Add Product
  - Manage Products
- Item List & Item Details:
  - Search & filter UI
  - Grid/list of items with title, description, image, meta info
  - Detailed page with full info and back button
- Responsive design across mobile, tablet, desktop  
- Clean UI with consistent spacing, typography, and colors  

## Technologies
- Frontend: Next.js (App Router), React 18  
- Authentication: NextAuth.js  
- Styling: Tailwind CSS, DaisyUI  
- State & Data Fetching: SWR, Axios  
- Notifications: React Hot Toast  
- Backend: Express.js (for API)  

## Pages & Routes
| Route | Description | Protected |
|-------|-------------|-----------|
| `/` | Landing/Home page | ❌ Public |
| `/login` | Login / Register page | ❌ Public |
| `/items` | Item List page | ❌ Public |
| `/items/[id]` | Item Details page | ❌ Public |
| `/add-product` | Add Product page | ✅ Protected |
| `/manage-products` | Manage Products page | ✅ Protected |

## Setup & Installation
1. **Clone the repository**
```bash
git clone https://github.com/your-username/easy-education-client.git
cd easy-education-client
npm install

