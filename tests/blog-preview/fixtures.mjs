// Fictional editorial fixtures only. Historical and working records never enter the public projection.
export const categories = { 'growth-strategy':'Growth strategy', seo:'SEO', design:'Design', technology:'Technology', marketing:'Marketing', research:'Research' }
const authors = {
  'uga-editorial':['UGA Editorial','Demonstration editorial team','We explore how strategy, design and technology shape the experience of growing a business in the UAE.','Our sample articles follow a question from the first search to the conversation that follows. Topics include search visibility, customer journeys and digital operations.'],
  'noor-haddad':['Noor Haddad','Fictional contributor','Noor writes about small decisions that make digital services easier to use.','This fictional profile explores accessible interfaces, practical content design and the relationship between search and service delivery.'],
  'leila-mansour':['Leila Mariam Al Mansour Al Hashimi','Fictional contributor','Leila explores the choices behind growth planning.','This demonstration profile focuses on service businesses, commercial priorities and the tools that help teams work together.'],
  'guest-editor':['Guest Editor','Demo contributor','A space for guest perspectives.','This profile has no published contributions yet.']
}
export const profiles = Object.fromEntries(Object.entries(authors).map(([slug,[name,role,bio,detail]])=>[slug,{slug,name,role,bio,detail,version:2,url:'/blog/author/'+slug+'/'}]))
export const workingProfile={name:'PRIVATE_PROFILE_SENTINEL'}
export const booking='https://calendly.com/connect-uaegrowthagency/30min'
export const worksheet='Journey review worksheet\n\nCustomer question:\nSearch phrase:\nLanding page:\nFirst unanswered question:\nNext action:\nPerson responsible for follow-up:\nWhat will you observe next week?\n'
const rows=[
 ['the-next-chapter-of-digital-growth','The next chapter of digital growth in the UAE','growth-strategy','dubai','A practical way to connect search, digital experiences and technology around the decisions your customers actually make.'],
 ['local-search','What happens after a local search?','seo','local-services','Follow a customer from a search result to a conversation with your team.'],
 ['booking-journey','A better path from browsing to booking','design','hospitality','Make the next step clearer for a guest comparing dates, rooms and prices.'],
 ['investment','Where should your next growth investment go?','growth-strategy','professional-services','Start with the decision your customer finds hardest to make.'],
 ['commerce','Designing a product page for the second visit','design','ecommerce','Help returning shoppers pick up where they left off.'],
 ['handover','A human handover for automated enquiries','technology','technology','Give the next person in the conversation enough context to help.'],
 ['property','What a property buyer needs from a landing page','marketing','real-estate','Make the location and the next viewing easy to understand.'],
 ['bilingual-seo','How to plan an SEO content review for a bilingual website when your customers ask very different questions in Arabic and English','seo','dubai','Start with the language customers use to describe their needs.'],
 ['appointment','From clinic search to a confident appointment','seo','healthcare','Remove the uncertainty between finding a clinic and choosing a time.'],
 ['service-design','The smallest useful service prototype','design','technology','Test a single decision before mapping the entire service.'],
 ['returning-guests','A useful email for returning guests','marketing','hospitality','Think about the information a guest needs before arrival.'],
 ['stock','Making stock information useful','technology','ecommerce','Connect inventory changes to the choices available at checkout.'],
 ['first-question','Start a discovery call with one question','growth-strategy',null,'Ask what the customer was trying to do before they contacted you.'],
 ['brief','A shorter brief for a clearer campaign','marketing','professional-services',''],
 ['maps','How to review the journey from maps to your front door','seo','real-estate','Walk the route a visitor would take.'],
 ['navigation','Navigation that works on a busy street','design','local-services','Design for a reader with one hand available.']
]
export const sections=[
 ['decision','Start with a real decision'],['backwards','Read the journey backwards'],['visible','Make the next step visible'],['handover','Connect the work behind the page'],['investment','Choose the next investment']
]
export const questions=[
 ['Should we start with SEO or redesign the website?', 'Search for a specific service and follow the result. If the wrong page appears, investigate the query and page structure. If the right page appears but the next action is unclear, test the page first.'],
 ['How do we choose a first journey to review?', 'Ask the team which question they answer repeatedly. Choose one service, one audience and one location. Keep the first review small enough to repeat.'],
 ['What if customers switch between languages?', 'Review the entire journey in each language, including the booking confirmation. Ask a fluent reader to check the wording and the order of the information.']
]
const flags={1:{manual:[1,2,2,5,8,90,91,92,93,94],exclude:[5],tags:['seo'],updated:'2026-06-25'},
  2:{limit:2,noindex:true,expanded:true},3:{limit:1,noFAQ:true},4:{limit:0,noSources:true},5:{noFAQ:true,noSources:true},6:{related:false},7:{short:true},8:{h4:true},13:{intro:false}}
export const posts=rows.map(([slug,title,cat,img,desc],i)=>{
  const id=i+1, author=id===8?'leila-mansour':i%3===1?'noor-haddad':'uga-editorial'
  return {id,slug,title,cat,img,desc,author,url:'/blog/'+slug+'/',date:'2026-06-'+String(22-i).padStart(2,'0'),
    state:'public',revision:Object.freeze({byline:author==='uga-editorial'?'UGA Journal Desk':profiles[author].name,cta:Object.freeze({url:booking,label:'Book a Free Growth Call'})}),...flags[id]}
})
const nonpublic=['draft','private','unpublished','trashed','scheduled'].map((state,i)=>({state,id:90+i,cat:'growth-strategy',title:'PRIVATE_POST_SENTINEL'}))
export function recommendations(post){
  const pool=[...posts,...nonpublic].filter(p=>p.id!==post.id&&p.state==='public'&&p.related!==false&&!post.exclude?.includes(p.id))
  const manual=(post.manual||[]).map(id=>pool.find(p=>p.id===id)).filter(Boolean)
  const matches=pool.filter(p=>p.cat===post.cat||post.tags?.includes(p.cat)).sort((a,b)=>Number(b.cat===post.cat)-Number(a.cat===post.cat)||b.date.localeCompare(a.date)||a.id-b.id)
  return [...new Set([...manual,...matches])].slice(0,post.limit??3)
}
export const mainStory=[
 ['Start with a real decision','A family in Abu Dhabi needs a repair before the weekend. A property manager in Dubai wants a supplier for twelve buildings. Both might type the same words into a search box. What each person needs to see next is very different.'],
 ['Read the journey backwards','Begin with the last question a customer asks before committing. If that question is about availability, look for the first point where someone can check a date. If it is about responsibility, find the name of the team that will take the call.'],
 ['Make the next step visible','Imagine a visitor arriving on a phone between meetings. They have time to read a headline, scan a service area and check a price range. A beautifully written history of the company can wait until they know whether the service is available.'],
 ['Connect the work behind the page','A promise made on a website becomes a task for someone in the business. Before inviting a visitor to request a time, agree who sees the request, what they can confirm and how they will respond if the time is unavailable.'],
 ['Choose the next investment','Your team may have a long list of improvements. Choose one that removes an obstacle you can describe in a sentence. Then write down what you would expect a customer to do differently if the change works.']
]
