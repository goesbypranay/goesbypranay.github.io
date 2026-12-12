import React from 'react';
import { createRoot } from 'react-dom/client';
import { SiteLayout } from './site-layout.jsx';

function Journey() {
  return (
    <SiteLayout page="journey">
      <article className="journey wrap" aria-labelledby="journey-heading">
        <header className="journey-header">
          <p className="eyebrow">About my journey</p>
          <h1 id="journey-heading">How I got into building websites</h1>
        </header>
        <div className="journey-story">
          <p>
            When I was a kid, my parents had a Samsung Z1. One thing about that phone bothered me
            for ages. Why didn’t it have the Play Store? The Tizen Store had a limited selection,
            and I couldn’t find a setting that would let me install apps I’d downloaded from the
            internet.
          </p>
          <p>
            I’d already managed to lock two keypad phones by messing with their PIN settings, so I
            was nervous about trying anything on this one. But I kept poking around in the settings
            and looking on YouTube to see whether anyone else had figured it out. Eventually, I
            found a workaround involving a custom launcher and got the apps I wanted onto the
            phone. I’d wanted to do that for over a year. Seeing it finally work was such a relief.
          </p>
          <p>
            By the time I had a phone of my own, I’d explored pretty much every setting I could get
            to. Then I saw a video about coding and started thinking about the phone differently.
            Somebody had written the software behind all those menus and buttons I’d spent years
            exploring. I wanted to know how they did it. I also wanted a computer, which was going
            to take some figuring out of its own.
          </p>
          <p>
            That’s how I ended up searching for “how to make money online.” I spent about two
            years doing surveys before accepting that I wasn’t going to earn enough that way. I
            tried a little email marketing, affiliate marketing, and Facebook ads. Then I found
            blogging. I was fitting all of this around exams, and it took about a year before I
            felt like I understood enough about blogging to do something with it.
          </p>
          <p>
            Eventually, I bought a domain and published seven posts on a finance blog called
            Financial Fire. Some of the posts were about things I barely understood myself. I
            submitted the site to AdSense and got an email saying it needed work. It was approved
            later, but the ads brought in very little, and I eventually stopped writing for it.
          </p>
          <p>
            I was also publishing videos from my phone. Between 5 February and 4 March 2025,{' '}
            <a href="/#relaxing-page">Relaxing Page</a> recorded 20 million views on Facebook,
                        almost all from Reels. My <a href="/#coconut-youtube">YouTube channel</a> passed 3,000
            subscribers, and some of my <a href="/#instagram-reels">Instagram Reels</a> reached
            hundreds of thousands of views. I edited. A YouTube channel I ran passed 3,000 subscribers. I edited
            third-party clips, handled the uploads, and learned how much a title or thumbnail
            could change what people clicked. Seeing almost no estimated earnings on Facebook
            after all those views made me think harder about how platforms pay.
          </p>
          <p>
            Later in 2025, I lost access to the Facebook and YouTube accounts after trying to
            sell them. The AdSense account for the blog was eventually deactivated.
          </p>
          <p>
            Around the middle of 2025, I built a website with Lovable to try again with AdSense.
            I showed it to a guy I’d met in an online group. He asked how I’d made it, and I joked
            that I wouldn’t tell him. I did, of course. Later, when someone he knew needed a
            website, he asked if I could build it.
          </p>
          <p className="journey-turning-point">I agreed even though I still didn’t have a computer.</p>
          <p>
            A childhood friend lent me his laptop for 14 days. His parents were against lending it
            out, so for those two weeks he had to find reasons to be out of the house and hope
            nobody asked where the laptop was. I made an early version for the client, and my
            collaborator handled the final WordPress build. My friend lent me the laptop several
            more times that year. In those stretches I learned how domains, hosting, code, and the
            things I already knew from blogging fit together. Those were some of the fastest
            months of learning I can remember.
          </p>
          <p>
            The client later offered to buy me a computer. He originally suggested a laptop, but
            I put together a list of desktop parts because I could get more performance for the
            money. The parts arrived in November 2025. I’d planned to use my TV as a monitor,
            then found out it didn’t support HDMI. Once the monitor arrived in early December,
            I finally had a computer I could sit down at whenever I wanted.
          </p>
          <p>
            Around April 2026, I started a separate Facebook page called{' '}
              <a href="/#asmr-world">ASMR World</a>. Its dashboard showed one million views
            over 28 days.
          </p>
          <p>
            I was also taking on client projects when they came up and making sense of everything
            I’d learned in a rush. In August, I started studying HTML, CSS, and JavaScript
            seriously. I’d already shipped websites with the help of AI.
            Now I wanted to be able to sit down with a blank JavaScript file and write the logic
            for a whole page myself. I still go down the occasional rabbit hole. One recent one
            started with wondering what an image file looks like when you open it and read the
            actual bytes.
          </p>
          <p>
            Books came into my life by a similarly roundabout route. It started with reels, then
            anime, then manga and manhua, and eventually light novels. Once I realised I could
            happily spend hours reading a novel, I wondered why I kept giving up on nonfiction.
            In a novel, I could follow the story the author had laid out. With nonfiction, I had
            to stop and work out how the ideas in one paragraph connected to what I’d read three
            pages earlier. I’d been reading straight through even when I’d lost the thread.
          </p>
          <p>
            I got about halfway through <cite>How to Read a Book</cite> before trying again.
            Partway through a book on psychology and well-being, I caught myself doing
            something new. I could read a long paragraph, put its main idea into my own words,
            and see how it connected to another idea in the book. Now I’m reading economics, and
            I keep coming back to one thought. A lot of what looks like a political argument
            makes more sense once I ask who has something to gain or lose from the decision.
          </p>
          <p>
            I still get the same feeling I did with that Samsung when something I’ve been turning
            over in my head finally makes sense. Sometimes it’s a website doing what I wanted it
            to do. Sometimes it’s a paragraph I go back and read twice.
          </p>
        </div>
      </article>
    </SiteLayout>
  );
}

createRoot(document.getElementById('root')).render(<Journey />);
