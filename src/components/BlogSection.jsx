import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, MessageCircle, BookOpen, Clock, Tag, Share2 } from 'lucide-react';

const BlogSection = () => {
  const articles = [
    {
      icon: LineChart,
      title: "The Future of SEO in 2025: Beyond Keywords",
      date: "Dec 15, 2024",
      tag: "SEO Strategy",
      readTime: "4 min read",
      content: [
        "The digital landscape is shifting beneath our feet. As we approach 2025, the traditional SEO playbook of 'keyword stuffing' and 'backlink farming' is officially dead. Google's AI Overviews (SGE) and the rise of voice search have fundamentally changed how users find local businesses.",
        "To rank in this new era, you need to optimize for 'Experience, Expertise, Authoritativeness, and Trustworthiness' (E-E-A-T) more than ever. It's no longer just about matching a string of text; it's about answering the user's intent with genuine, helpful content. Local businesses must focus on building a robust local footprint—consistent NAP (Name, Address, Phone) data, high-quality local citations, and a steady stream of authentic reviews.",
        "Furthermore, voice search queries are becoming more conversational. Instead of typing 'best pizza Nashik', users are asking, 'Where can I get authentic wood-fired pizza near me open now?'. Your content needs to answer these specific, long-tail questions directly, mimicking natural human conversation patterns."
      ]
    },
    {
      icon: MessageCircle,
      title: "Instagram Algorithm Secrets: Engagement over Followers",
      date: "Dec 10, 2024",
      tag: "Social Media",
      readTime: "5 min read",
      content: [
        "Stop chasing follower counts. In 2024 and beyond, the vanity metric of 'followers' means less than ever before. The Instagram algorithm has pivoted heavily towards 'retention' and 'meaningful interaction'. This means a valid account with 1,000 engaged fans is far more valuable than an account with 100,000 ghosts.",
        "The currency of the realm is now 'Shares' and 'Saves'. When a user shares your Reel to their story or sends it to a friend via DM, it signals to the algorithm that your content has high value. Similarly, when someone saves a post, it indicates they want to return to it, boosting your 'retention score'.",
        "We recommend a strategy we call 'The Value Hook'. Every piece of content must solve a micro-problem for your audience within the first 3 seconds. Whether it's entertainment or education, if you don't hook them immediately, they scroll. And once they scroll, the algorithm deprioritizes your future content."
      ]
    },
    {
      icon: BookOpen,
      title: "Content That Converts: The Psychology of Sales",
      date: "Nov 28, 2024",
      tag: "Content Marketing",
      readTime: "6 min read",
      content: [
        "Beautiful content is useless if it doesn't drive action. At Vision Thread, we see too many brands posting 'aesthetic' photos that lack a psychological trigger. To convert a viewer into a customer, your content needs to follow a narrative arc.",
        "We use the 'PAS' framework: Problem, Agitate, Solution. First, identify a specific pain point your customer faces. Second, agitate that pain by explaining the consequences of ignoring it. Finally, present your product or service as the only logical solution.",
        "Crucially, you must lower the friction to buy. 'Link in bio' is often too much friction. Use DM automation keywords (e.g., 'Comment START and we'll send you the info') to start a direct conversation. Conversion happens in the DMs, not in the comment section. Treat every interaction as a potential lead, not just a statistic."
      ]
    }
  ];

  return (
    <section className="py-24 bg-background border-t border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-primary font-bold tracking-wider text-sm uppercase mb-3 block">Knowledge Hub</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Digital Marketing <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Insights</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Deep dives into the strategies that drive modern growth. Read our latest analysis below.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-24">
          {articles.map((article, i) => (
            <motion.article 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="relative pl-8 md:pl-0"
            >
              {/* Timeline Connector (Mobile hidden, Desktop visible) */}
              <div className="hidden md:block absolute left-[-45px] top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 to-transparent"></div>
              <div className="hidden md:flex absolute left-[-60px] top-0 w-8 h-8 rounded-full bg-white border border-primary/30 items-center justify-center text-primary z-10 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
              </div>

              <header className="mb-8">
                <div className="flex flex-wrap items-center gap-4 mb-4 text-sm">
                   <span className="text-primary font-bold px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                     {article.tag}
                   </span>
                   <div className="flex items-center gap-2 text-slate-500">
                     <Clock size={14} />
                     <span>{article.readTime}</span>
                   </div>
                   <div className="flex items-center gap-2 text-slate-500">
                     <Tag size={14} />
                     <span>{article.date}</span>
                   </div>
                </div>
                
                <h3 className="text-2xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
                  {article.title}
                </h3>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-white border border-border shadow-sm">
                   <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground shadow-sm">
                      <article.icon size={20} />
                   </div>
                   <div>
                      <p className="text-foreground text-sm font-bold">Vision Thread Strategy Team</p>
                      <p className="text-muted-foreground text-xs">Official Analysis</p>
                   </div>
                   <button className="ml-auto text-muted-foreground hover:text-primary transition-colors">
                      <Share2 size={18} />
                   </button>
                </div>
              </header>

              <div className="prose prose-lg max-w-none text-muted-foreground">
                {article.content.map((paragraph, idx) => (
                  <p key={idx} className="leading-relaxed mb-6">
                    {paragraph}
                  </p>
                ))}
              </div>

              {i !== articles.length - 1 && (
                <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mt-16 md:hidden"></div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
