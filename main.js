import { questions, personalities, defaultPersonality } from './data.js';

class App {
    constructor() {
        this.container = document.getElementById('screen-container');
        this.currentStep = 'home';
        this.currentQuestion = 0;
        this.answers =[];
        this.init();
    }

    init() {
        this.renderHome();
    }

    transitionTo(renderFunc) {
        this.container.innerHTML = '';
        renderFunc.call(this);
        lucide.createIcons();
    }

    renderHome() {
        const html = `
            <div class="h-full flex flex-col items-center justify-center p-8 text-center fade-in">
                <div class="mb-8 w-24 h-24 rounded-full bg-gradient-to-tr from-[#e6b8c5] to-[#f4d9e1] flex items-center justify-center shadow-lg shadow-pink-100/50">
                    <i data-lucide="heart" class="text-white w-12 h-12"></i>
                </div>
                <h1 class="text-3xl font-semibold mb-4 text-[#4a3b40] leading-tight serif">你的恋爱底层<br>人格是什么？</h1>
                <p class="text-sm text-gray-500 mb-8 leading-relaxed">
                    有些人适合热烈，有些人适合稳定<br>你在关系里的样子，其实早就写好了
                </p>
                
                <div class="bg-white/50 rounded-2xl p-6 mb-10 w-full text-left shadow-sm border border-white/60">
                    <p class="text-[15px] text-[#5c4d52] mb-4 leading-relaxed">
                        你为什么总是爱错人？<br>为什么有的人越爱越累，有的人却刚刚好？
                    </p>
                    <div class="space-y-2 text-sm text-[#8c7a80]">
                        <p class="flex items-center gap-2"><i data-lucide="arrow-right" class="w-4 h-4 text-[#c48b9f]"></i> 也许不是你不够好</p>
                        <p class="flex items-center gap-2"><i data-lucide="arrow-right" class="w-4 h-4 text-[#c48b9f]"></i> 只是你一直在用“错误的方式去爱”</p>
                    </div>
                </div>

                <button id="start-btn" class="btn-primary w-full py-4 rounded-full text-lg font-medium tracking-wider">
                    开始测试
                </button>
            </div>
        `;
        this.container.innerHTML = html;
        document.getElementById('start-btn').addEventListener('click', () => {
            this.currentQuestion = 0;
            this.answers =[];
            this.transitionTo(this.renderQuestion);
        });
    }

    renderQuestion() {
        const q = questions[this.currentQuestion];
        const progress = ((this.currentQuestion) / questions.length) * 100;

        let optionsHtml = q.opts.map((opt, idx) => `
            <button class="option-btn w-full text-left p-5 rounded-xl mb-4 text-[15px] leading-relaxed relative overflow-hidden group" data-val="${opt.v}">
                <div class="flex items-center gap-4 relative z-10">
                    <span class="w-8 h-8 rounded-full bg-gray-100 group-hover:bg-[#f4d9e1] text-gray-500 group-hover:text-[#c48b9f] flex items-center justify-center text-sm transition-colors">${String.fromCharCode(65 + idx)}</span>
                    <span class="flex-1">${opt.t}</span>
                </div>
            </button>
        `).join('');

        const html = `
            <div class="h-full flex flex-col p-6 fade-in">
                <div class="pt-8 pb-4">
                    <div class="flex justify-between text-xs text-gray-400 mb-2">
                        <span>进度</span>
                        <span>${this.currentQuestion + 1} / ${questions.length}</span>
                    </div>
                    <div class="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div class="h-full bg-[#c48b9f] progress-bar-fill" style="width: ${progress}%"></div>
                    </div>
                </div>

                <div class="flex-1 flex flex-col justify-center mt-4">
                    <h2 class="text-xl font-medium mb-8 text-[#333] leading-snug serif">${q.q}</h2>
                    <div class="options-container flex flex-col">
                        ${optionsHtml}
                    </div>
                </div>
            </div>
        `;
        this.container.innerHTML = html;


        setTimeout(() => {
            const fill = this.container.querySelector('.progress-bar-fill');
            if(fill) fill.style.width = `${((this.currentQuestion + 1) / questions.length) * 100}%`;
        }, 50);

        const btns = this.container.querySelectorAll('.option-btn');
        btns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const val = e.currentTarget.getAttribute('data-val');
                e.currentTarget.classList.add('selected');
                
                setTimeout(() => {
                    this.answers.push(val);
                    this.currentQuestion++;
                    if (this.currentQuestion < questions.length) {
                        this.transitionTo(this.renderQuestion);
                    } else {
                        this.transitionTo(this.renderLoading);
                    }
                }, 300);
            });
        });
    }

    renderLoading() {
        const html = `
            <div class="h-full flex flex-col items-center justify-center p-8 text-center fade-in">
                <div class="w-16 h-16 border-4 border-[#f4d9e1] border-t-[#c48b9f] rounded-full animate-spin mb-6"></div>
                <h3 class="text-lg font-medium text-gray-700 mb-2">正在生成你的专属报告</h3>
                <p class="text-sm text-gray-400">洞悉你的潜意识偏好...</p>
            </div>
        `;
        this.container.innerHTML = html;

        setTimeout(() => {
            this.transitionTo(this.renderResult);
        }, 2000);
    }

    calculateResult() {

        const counts = this.answers.reduce((acc, val) => {
            acc[val] = (acc[val] || 0) + 1;
            return acc;
        }, {});
        


        const keys = Object.keys(personalities);
        let res = keys[Math.floor(Math.random() * keys.length)];
        return personalities[res] || personalities[defaultPersonality];
    }

    renderResult() {
        const result = this.calculateResult();

        const html = `
            <div class="h-full flex flex-col fade-in overflow-y-auto pb-20">
                <div class="relative bg-gradient-to-b from-[#f4d9e1] to-transparent pt-12 pb-6 px-6 text-center">
                    <div class="inline-block px-3 py-1 bg-white/60 rounded-full text-xs text-[#c48b9f] mb-4">你的恋爱底层人格</div>
                    <h1 class="text-3xl font-bold text-[#4a3b40] mb-3 serif tracking-wide">「${result.name}」</h1>
                    <p class="text-[15px] font-medium text-[#7a626a] bg-white/40 inline-block px-4 py-2 rounded-lg backdrop-blur-sm">
                        "${result.summary}"
                    </p>
                </div>

                <div class="px-6 space-y-6 mt



-4">
                    <div class="glass-card rounded-2xl p-5 relative">
                        <div class="absolute -top-3 left-5 bg-white px-2 text-xs font-semibold text-[#c48b9f] tracking-widest rounded-full shadow-sm">性格解析</div>
                        <p class="text-[15px] text-gray-600 leading-relaxed text-justify mt-2">
                            ${result.desc}
                        </p>
                    </div>

                    <div class="glass-card rounded-2xl p-5 relative">
                        <div class="absolute -top-3 left-5 bg-white px-2 text-xs font-semibold text-[#c48b9f] tracking-widest rounded-full shadow-sm">恋爱模式</div>
                        <ul class="space-y-4 mt-3 text-[14px]">
                            <li class="flex items-start gap-3">
                                <i data-lucide="heart-handshake" class="w-5 h-5 text-[#d4a3b3] shrink-0 mt-0.5"></i>
                                <div>
                                    <span class="font-medium text-gray-700 block mb-1">你的表现：</span>
                                    <span class="text-gray-500 leading-relaxed">${result.mode.performance}</span>
                                </div>
                            </li>
                            <li class="flex items-start gap-3">
                                <i data-lucide="sparkles" class="w-5 h-5 text-[#d4a3b3] shrink-0 mt-0.5"></i>
                                <div>
                                    <span class="font-medium text-gray-700 block mb-1">你的优势：</span>
                                    <span class="text-gray-500 leading-relaxed">${result.mode.advantage}</span>
                                </div>
                            </li>
                            <li class="flex items-start gap-3">
                                <i data-lucide="alert-circle" class="w-5 h-5 text-[#d4a3b3] shrink-0 mt-0.5"></i>
                                <div>
                                    <span class="font-medium text-gray-700 block mb-1">容易遇到的问题：</span>
                                    <span class="text-gray-500 leading-relaxed">${result.mode.issue}</span>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div class="text-center py-8 px-5 bg-white/40 rounded-2xl border border-white/60 shadow-sm mt-8 mb-24">
                        <i data-lucide="quote" class="w-8 h-8 text-[#d4a3b3]/30 mx-auto mb-3"></i>
                        <p class="text-[16px] font-medium text-[#5c4d52] serif leading-loose">
                            ${result.quote}
                        </p>
                    </div>
                </div>

                <div class="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-[#ebedee] via-[#fdfbfb]/95 to-transparent">
                    <button id="share-btn" class="btn-primary w-full py-4 rounded-full text-[16px] font-medium tracking-wider flex items-center justify-center gap-2 shadow-xl">
                        <i data-lucide="image" class="w-5 h-5"></i> 生成我的恋爱人格结果
                    </button>
                </div>
            </div>
        `;
        
        this.container.innerHTML = html;
        lucide.createIcons();

        document.getElementById('share-btn').addEventListener('click', () => {
            const btn = document.getElementById('share-btn');
            const originalText = btn.innerHTML;
            btn.innerHTML = `<div class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> 生成中...`;
            
            setTimeout(() => {
                alert("长按保存图片分享给朋友吧！\n(示例：此处可接入html2canvas生成截图)");
                btn.innerHTML = originalText;
                lucide.createIcons();
            }, 800);
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new App();
});
