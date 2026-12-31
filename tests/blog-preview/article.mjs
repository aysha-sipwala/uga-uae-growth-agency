import {posts,mainStory,questions,sections,worksheet} from './fixtures.mjs'
export function body(p,ui){
 const {picture,actions,kicker,art}=ui
 const heading=(id,t,n=2)=>`<h${n} id="${id}">${t}</h${n}>`
 const open=i=>heading(...sections[i])+`<p>${mainStory[i][1]}</p>`
 const figure=`<figure><a class="zoom" href="/images/industries/professional-services.webp" aria-label="Enlarge editorial photograph">${picture(posts[3])}</a><figcaption>Review one customer journey with the people responsible for delivering it. · UGA image library</figcaption></figure>`
 const main=`${open(0)}
 <p>Choose a question that someone can answer by looking at a page. <strong>Can I arrange a visit in my neighbourhood this week?</strong> is much more revealing than <em>Is our website effective?</em> It gives the exercise a clear ending.</p>
 <blockquote>What would someone need to know before they feel comfortable making the next move?</blockquote>
 <p>Write that question at the top of a sheet of paper. Below it, draw a line for each place the answer could change. Start with <a href="/blog/local-search/">the local search result</a>. Follow the same link a visitor would use, without relying on your knowledge of the site.</p>
 ${heading('language','Listen for the language of the customer',3)}
 <p>A business might call a visit a <s>technical assessment</s>. The customer might simply ask for <u>someone to check the unit</u>. Use the customer's language in the explanation and keep the precise technical term where it helps clarify scope. Google's SEO Starter Guide is a useful starting point for reviewing page titles and content.<sup><a id="cite1" href="#ref1">[1]</a></sup></p>
 <aside class="note"><strong>ⓘ &nbsp; Field note</strong>Try the same task with an English query and an Arabic query. Record the questions that change before translating the page.</aside>
 ${open(1)}
 <ol><li>Choose the action a customer needs to complete.</li><li>List the information needed immediately beforehand.<ul><li>What does the visit include?</li><li>Who will confirm the time?</li></ul></li><li>Follow the route back to the original search.</li></ol>
 ${heading('review','A practical journey review',3)}
 <p>The table below describes a fictional home maintenance enquiry. Replace each row with an observation from your own service.</p>
 <div class="scroll" tabindex="0" role="region" aria-label="Scrollable journey table"><table><caption>Service enquiry review</caption><thead><tr><th scope="col">Stage</th><th scope="col">Customer question</th><th scope="col">Evidence to check</th></tr></thead><tbody>${[['Search','Do you cover my area?','Location and service in the result'],['Service page','What is included?','Scope and exclusions beside the offer'],['Request','Can I pick a time?','Available dates and form labels'],['Follow-up','Is the visit confirmed?','A clear response from the team']].map(([a,b,c])=>`<tr><th scope="row">${a}</th><td>${b}</td><td>${c}</td></tr>`).join('')}</tbody></table></div>
 ${heading('signal','Choose a signal',4)}<p>Count completed requests and review them alongside the questions customers still ask. A visit to the page alone tells you little about whether a visitor was ready to book.</p>
 ${heading('baseline','Keep the comparison fair',5)}<p>Compare the same service, area and time window. Record unusual events, such as a change in opening hours.</p>
 ${heading('notation','A simple notation',6)}<p>Use Q<sub>1</sub> for the first unanswered question and Q<sub>2</sub> for the next. If both relate to timing, <mark>make availability visible earlier</mark>.</p>
 ${open(2)}
 <p>Consider two ways of handling the timing question. An immediate booking gives the visitor certainty. A request for a call gives the operator time to check access and travel distance. Each has a cost.</p>
 <div class="pros"><div><h3 id="direct">Direct booking</h3><ul><li>Immediate confirmation</li><li>Fewer steps for routine visits</li><li>Requires reliable live availability</li></ul></div><div><h3 id="callback">Callback request</h3><ul><li>Flexible for complex jobs</li><li>Leaves the visitor waiting for a reply</li></ul></div></div>
 <aside class="note gold"><strong>✦ &nbsp; Key insight</strong>Choose the action the team can reliably complete on a busy day.</aside>
 ${figure}
 <p>Check that each field has a clear label before the customer starts typing. The W3C guide to labelling controls gives practical examples.<sup><a id="cite2" href="#ref2">[2]</a></sup></p>
 <aside class="inline dark">${art(3)}<div>${kicker('From insight to action')}<h3>Where does your journey <em>lose momentum?</em></h3><p>Bring one service page to a conversation about the next step for your business.</p>${actions(p.revision.cta)}</div></aside>
 ${open(3)}
 <p>Give each handover a name. A small shared vocabulary helps the website team and the person who returns the call understand the difference between a <code>request</code> and a <code>confirmed_visit</code>.</p>
 <div class="snippet"><button hidden class="copy">Copy code</button><pre tabindex="0"><code>{
  "service": "maintenance",
  "stage": "request_received",
  "next_action": "confirm_available_time"
}</code></pre><span role="status"></span></div>
 <p class="alignCenter">Request received → Availability checked → Visit confirmed</p><p class="alignRight"><em>Example handover sequence</em></p>
 <aside class="note caution"><strong>⚠ &nbsp; Watch for this</strong>Do not promise a confirmed appointment when the next step is a manual check.</aside>
 <details class="video"><summary>▶ &nbsp; View the handover sequence · simulated video</summary><p>This local simulation shows the three stages above. No video player or external service has been loaded.</p></details>
 <hr>${open(4)}
 <p>Write the change as a prediction. If people can see the coverage area before they start a request, they should have fewer reasons to ask about it on the phone. Ask the person taking calls to note whether the question still comes up.</p>
 <p>Revisit the page together after a week. If the question has moved from location to price, the next task is already in front of you.</p>
 <a class="resource" download href="/worksheet.txt"><span aria-hidden="true">↓</span><span><strong>Journey review worksheet</strong>Record a question, a next action and an owner.<br>TXT · ${Buffer.byteLength(worksheet)} bytes</span></a>
 <aside class="take dark">${kicker('Key takeaways')}<ul><li>Follow one real task from search to response.</li><li>Make the first missing answer easy to find.</li><li>Check that the team can deliver the next step.</li></ul></aside>`
 const small=heading('question','A question to start with')+`<p>${p.desc||'Start with a single customer decision.'} Choose a recent enquiry and read the words the customer used. What information would have helped them make that decision sooner?</p>`+(p.short?'':heading('trial','Try a small change')+'<p>Walk through the task on a phone. Write down the first moment you need help and test one clearer explanation with a colleague.</p>'+heading('review','Review the result',3)+'<p>Compare notes before changing another part of the journey.</p>'+(p.h4?heading('record','Record the next question',4)+'<p>Keep a short list in the language customers use.</p>':''))
 const faq=p.noFAQ||p.short?'':heading('faq','Frequently asked questions')+questions.map(([q,a])=>`<details class="answer" ${p.expanded?'open':''}><summary>${q}</summary><p>${a}</p></details>`).join('')
 const refs=p.noSources||p.short?'':heading('sources','Sources and further reading')+`<ol class="refs"><li id="ref1">Google Search Central · <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide">SEO Starter Guide ↗</a> ${p.id===1?'<a href="#cite1" aria-label="Return to first citation">↩</a>':''}</li><li id="ref2">W3C · <a href="https://www.w3.org/WAI/tutorials/forms/labels/">Labeling Controls ↗</a> ${p.id===1?'<a href="#cite2" aria-label="Return to second citation">↩</a>':''}</li></ol>`
 return (p.id===1?main:small)+faq+refs
}
