import{_ as a,c as s,d as t,o as e}from"./app-ChTR8a6T.js";const i={};function l(p,n){return e(),s("div",null,[...n[0]||(n[0]=[t(`<h1 id="答题页布局逐行拆解" tabindex="-1"><a class="header-anchor" href="#答题页布局逐行拆解"><span>答题页布局逐行拆解</span></a></h1><p>这是 MathGameMini 小游戏里「答题页」的完整布局——一个带状态栏占位、顶部栏、题目区和计算器键盘的页面。把整个 XML 逐行注解一遍，前两篇讲的那些布局属性在这里全部能对上号。</p><blockquote><p>下面用 <code>//</code> 做行内教学注释，方便逐行对照；真实 XML 里的注释要写成 <code>&lt;!-- ... --&gt;</code>。</p></blockquote><h2 id="一、根布局与状态栏占位" tabindex="-1"><a class="header-anchor" href="#一、根布局与状态栏占位"><span>一、根布局与状态栏占位</span></a></h2><div class="language-xml line-numbers-mode" data-highlighter="prismjs" data-ext="xml" data-title="xml"><pre><code><span class="line">&lt;LinearLayout                                   // 页面根布局</span>
<span class="line">    xmlns:android=&quot;http://schemas.android.com/apk/res/android&quot;  // Android 命名空间</span>
<span class="line">    xmlns:tools=&quot;http://schemas.android.com/tools&quot;  // tools 命名空间，仅预览用</span>
<span class="line">    android:layout_width=&quot;match_parent&quot;          // 宽铺满</span>
<span class="line">    android:layout_height=&quot;match_parent&quot;         // 高铺满</span>
<span class="line">    android:background=&quot;@color/home_bg&quot;          // 背景浅灰</span>
<span class="line">    android:orientation=&quot;vertical&quot;&gt;              // 纵向排列</span>
<span class="line"></span>
<span class="line">    &lt;View                                       // 状态栏占位</span>
<span class="line">        android:id=&quot;@+id/top_space&quot;              // 控件 id</span>
<span class="line">        android:layout_width=&quot;match_parent&quot;      // 宽铺满</span>
<span class="line">        android:layout_height=&quot;0dp&quot;              // 高度由代码设置</span>
<span class="line">        android:background=&quot;@color/white&quot; /&gt;     // 白色</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p><code>top_space</code> 这个 <code>&lt;View&gt;</code> 高度写成 <code>0dp</code>，是因为状态栏高度要等代码运行时才知道，这里先占个位，后面用代码给它赋值。</p><h2 id="二、顶部栏" tabindex="-1"><a class="header-anchor" href="#二、顶部栏"><span>二、顶部栏</span></a></h2><div class="language-xml line-numbers-mode" data-highlighter="prismjs" data-ext="xml" data-title="xml"><pre><code><span class="line">    &lt;LinearLayout                                 // 顶部栏</span>
<span class="line">        android:layout_width=&quot;match_parent&quot;</span>
<span class="line">        android:layout_height=&quot;@dimen/dp_64&quot;      // 高 64dp</span>
<span class="line">        android:background=&quot;@color/white&quot;</span>
<span class="line">        android:gravity=&quot;center_vertical&quot;         // 内容垂直居中</span>
<span class="line">        android:orientation=&quot;horizontal&quot;          // 横向排列</span>
<span class="line">        android:paddingStart=&quot;@dimen/dp_8&quot;        // 左内边距 8dp</span>
<span class="line">        android:paddingEnd=&quot;@dimen/dp_16&quot;&gt;        // 右内边距 16dp</span>
<span class="line"></span>
<span class="line">        &lt;TextView                                 // 关闭按钮</span>
<span class="line">            android:id=&quot;@+id/tv_close&quot;</span>
<span class="line">            android:layout_width=&quot;@dimen/dp_48&quot;</span>
<span class="line">            android:layout_height=&quot;@dimen/dp_48&quot;</span>
<span class="line">            android:background=&quot;?attr/selectableItemBackground&quot;  // 点击水波纹</span>
<span class="line">            android:contentDescription=&quot;@string/close&quot;           // 无障碍描述</span>
<span class="line">            android:gravity=&quot;center&quot;</span>
<span class="line">            android:text=&quot;×&quot;</span>
<span class="line">            android:textColor=&quot;@color/text_dark&quot;</span>
<span class="line">            android:textSize=&quot;@dimen/sp_32&quot; /&gt;</span>
<span class="line"></span>
<span class="line">        &lt;TextView                                 // 进度</span>
<span class="line">            android:id=&quot;@+id/tv_progress&quot;</span>
<span class="line">            android:layout_width=&quot;0dp&quot;            // 宽由权重</span>
<span class="line">            android:layout_height=&quot;wrap_content&quot;</span>
<span class="line">            android:layout_weight=&quot;1&quot;             // 占剩余宽度</span>
<span class="line">            android:gravity=&quot;center&quot;</span>
<span class="line">            android:textColor=&quot;@color/text_dark&quot;</span>
<span class="line">            android:textSize=&quot;@dimen/sp_16&quot;</span>
<span class="line">            tools:text=&quot;第 1/5 题&quot; /&gt;              // 预览文字</span>
<span class="line"></span>
<span class="line">        &lt;TextView                                 // 红心</span>
<span class="line">            android:id=&quot;@+id/tv_heart&quot;</span>
<span class="line">            android:layout_width=&quot;wrap_content&quot;</span>
<span class="line">            android:layout_height=&quot;wrap_content&quot;</span>
<span class="line">            android:textColor=&quot;@color/heart_red&quot;</span>
<span class="line">            android:textSize=&quot;@dimen/sp_16&quot;</span>
<span class="line">            android:textStyle=&quot;bold&quot;</span>
<span class="line">            tools:text=&quot;❤ 5&quot; /&gt;                   // 预览文字</span>
<span class="line">    <span class="token tag"><span class="token tag"><span class="token punctuation">&lt;/</span>LinearLayout</span><span class="token punctuation">&gt;</span></span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>几个要点：</p><ul><li><code>?attr/selectableItemBackground</code> 是系统自带的&quot;点击水波纹&quot;背景，让按钮有按压反馈；</li><li>进度条那个 TextView 用 <code>0dp + weight=1</code> 撑满中间剩余空间，把关闭按钮和红心挤到两边；</li><li><code>tools:text</code> 只在 Android Studio 预览里显示，运行时被真实文字替换。</li></ul><h2 id="三、题目区域" tabindex="-1"><a class="header-anchor" href="#三、题目区域"><span>三、题目区域</span></a></h2><div class="language-xml line-numbers-mode" data-highlighter="prismjs" data-ext="xml" data-title="xml"><pre><code><span class="line">    &lt;View                                       // 分割线</span>
<span class="line">        android:layout_width=&quot;match_parent&quot;</span>
<span class="line">        android:layout_height=&quot;1dp&quot;              // 高 1dp</span>
<span class="line">        android:background=&quot;@color/divider&quot; /&gt;   // 灰色</span>
<span class="line"></span>
<span class="line">    &lt;LinearLayout                                 // 题目区域</span>
<span class="line">        android:layout_width=&quot;match_parent&quot;</span>
<span class="line">        android:layout_height=&quot;0dp&quot;              // 高由权重</span>
<span class="line">        android:layout_weight=&quot;1&quot;                // 占剩余高度</span>
<span class="line">        android:gravity=&quot;center&quot;                 // 内容居中</span>
<span class="line">        android:orientation=&quot;vertical&quot;&gt;</span>
<span class="line"></span>
<span class="line">        &lt;TextView                                 // 题目</span>
<span class="line">            android:id=&quot;@+id/tv_question&quot;</span>
<span class="line">            android:layout_width=&quot;wrap_content&quot;</span>
<span class="line">            android:layout_height=&quot;wrap_content&quot;</span>
<span class="line">            android:fontFamily=&quot;@font/font_num&quot;   // 数字字体</span>
<span class="line">            android:textColor=&quot;@color/text_dark&quot;</span>
<span class="line">            android:textSize=&quot;@dimen/sp_48&quot;</span>
<span class="line">            tools:text=&quot;3 + 1 = ?&quot; /&gt;</span>
<span class="line"></span>
<span class="line">        &lt;TextView                                 // 答案框</span>
<span class="line">            android:id=&quot;@+id/tv_answer&quot;</span>
<span class="line">            android:layout_width=&quot;wrap_content&quot;</span>
<span class="line">            android:layout_height=&quot;wrap_content&quot;</span>
<span class="line">            android:layout_marginTop=&quot;@dimen/dp_24&quot;   // 上边距 24dp</span>
<span class="line">            android:background=&quot;@drawable/bg_answer_box&quot;  // 白色圆角框</span>
<span class="line">            android:gravity=&quot;center&quot;</span>
<span class="line">            android:minWidth=&quot;@dimen/dp_120&quot;          // 最小宽度 120dp</span>
<span class="line">            android:paddingStart=&quot;@dimen/dp_24&quot;</span>
<span class="line">            android:paddingTop=&quot;@dimen/dp_8&quot;</span>
<span class="line">            android:paddingEnd=&quot;@dimen/dp_24&quot;</span>
<span class="line">            android:paddingBottom=&quot;@dimen/dp_8&quot;</span>
<span class="line">            android:textColor=&quot;@color/level_green&quot;</span>
<span class="line">            android:textSize=&quot;@dimen/sp_40&quot;</span>
<span class="line">            tools:text=&quot;8&quot; /&gt;</span>
<span class="line">    <span class="token tag"><span class="token tag"><span class="token punctuation">&lt;/</span>LinearLayout</span><span class="token punctuation">&gt;</span></span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>题目区用 <code>height=0dp + weight=1</code> 占掉中间剩余高度，这样无论屏幕多高，键盘都稳稳贴在最下面。</p><h2 id="四、键盘区" tabindex="-1"><a class="header-anchor" href="#四、键盘区"><span>四、键盘区</span></a></h2><p>键盘是 5 行 <code>LinearLayout</code>，每行 <code>horizontal</code>，里面按钮用 <code>0dp + weight=1</code> 三等分。</p><div class="language-xml line-numbers-mode" data-highlighter="prismjs" data-ext="xml" data-title="xml"><pre><code><span class="line">    &lt;LinearLayout                                 // 键盘容器</span>
<span class="line">        android:layout_width=&quot;match_parent&quot;</span>
<span class="line">        android:layout_height=&quot;wrap_content&quot;</span>
<span class="line">        android:orientation=&quot;vertical&quot;</span>
<span class="line">        android:paddingStart=&quot;@dimen/dp_8&quot;</span>
<span class="line">        android:paddingEnd=&quot;@dimen/dp_8&quot;</span>
<span class="line">        android:paddingBottom=&quot;@dimen/dp_8&quot;&gt;</span>
<span class="line"></span>
<span class="line">        &lt;LinearLayout                             // 第 1 行：提示 / 0 / 退格</span>
<span class="line">            android:layout_width=&quot;match_parent&quot;</span>
<span class="line">            android:layout_height=&quot;wrap_content&quot;</span>
<span class="line">            android:orientation=&quot;horizontal&quot;&gt;</span>
<span class="line"></span>
<span class="line">            &lt;ImageView                            // 提示按钮</span>
<span class="line">                android:id=&quot;@+id/iv_hint&quot;</span>
<span class="line">                android:layout_width=&quot;0dp&quot;</span>
<span class="line">                android:layout_height=&quot;64dp&quot;</span>
<span class="line">                android:layout_weight=&quot;1&quot;         // 三等分</span>
<span class="line">                android:layout_margin=&quot;6dp&quot;</span>
<span class="line">                android:background=&quot;@drawable/bg_key_button&quot;</span>
<span class="line">                android:contentDescription=&quot;@string/key_hint&quot;</span>
<span class="line">                android:padding=&quot;16dp&quot;</span>
<span class="line">                android:scaleType=&quot;centerInside&quot;  // 图标居中</span>
<span class="line">                app:srcCompat=&quot;@drawable/vector_ic_tips&quot; /&gt;</span>
<span class="line"></span>
<span class="line">            &lt;TextView                             // 数字 0</span>
<span class="line">                android:id=&quot;@+id/btn_0&quot;</span>
<span class="line">                style=&quot;@style/KeyButton&quot;          // 通用按钮样式</span>
<span class="line">                android:text=&quot;0&quot; /&gt;</span>
<span class="line"></span>
<span class="line">            &lt;ImageView                            // 退格按钮</span>
<span class="line">                android:id=&quot;@+id/iv_delete&quot;</span>
<span class="line">                android:layout_width=&quot;0dp&quot;</span>
<span class="line">                android:layout_height=&quot;64dp&quot;</span>
<span class="line">                android:layout_weight=&quot;1&quot;</span>
<span class="line">                android:layout_margin=&quot;6dp&quot;</span>
<span class="line">                android:background=&quot;@drawable/bg_key_button&quot;</span>
<span class="line">                android:contentDescription=&quot;@string/key_delete&quot;</span>
<span class="line">                android:padding=&quot;16dp&quot;</span>
<span class="line">                android:scaleType=&quot;centerInside&quot;</span>
<span class="line">                app:srcCompat=&quot;@drawable/vector_ic_delete&quot; /&gt;</span>
<span class="line">        <span class="token tag"><span class="token tag"><span class="token punctuation">&lt;/</span>LinearLayout</span><span class="token punctuation">&gt;</span></span></span>
<span class="line"></span>
<span class="line">        <span class="token tag"><span class="token tag"><span class="token punctuation">&lt;</span>LinearLayout</span><span class="token punctuation">&gt;</span></span>                            // 第 2 行：1 2 3</span>
<span class="line">            <span class="token tag"><span class="token tag"><span class="token punctuation">&lt;</span>TextView</span> <span class="token attr-name"><span class="token namespace">android:</span>id</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>@+id/btn_1<span class="token punctuation">&quot;</span></span> <span class="token attr-name">style</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>@style/KeyButton<span class="token punctuation">&quot;</span></span> <span class="token attr-name"><span class="token namespace">android:</span>text</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>1<span class="token punctuation">&quot;</span></span> <span class="token punctuation">/&gt;</span></span></span>
<span class="line">            <span class="token tag"><span class="token tag"><span class="token punctuation">&lt;</span>TextView</span> <span class="token attr-name"><span class="token namespace">android:</span>id</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>@+id/btn_2<span class="token punctuation">&quot;</span></span> <span class="token attr-name">style</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>@style/KeyButton<span class="token punctuation">&quot;</span></span> <span class="token attr-name"><span class="token namespace">android:</span>text</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>2<span class="token punctuation">&quot;</span></span> <span class="token punctuation">/&gt;</span></span></span>
<span class="line">            <span class="token tag"><span class="token tag"><span class="token punctuation">&lt;</span>TextView</span> <span class="token attr-name"><span class="token namespace">android:</span>id</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>@+id/btn_3<span class="token punctuation">&quot;</span></span> <span class="token attr-name">style</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>@style/KeyButton<span class="token punctuation">&quot;</span></span> <span class="token attr-name"><span class="token namespace">android:</span>text</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>3<span class="token punctuation">&quot;</span></span> <span class="token punctuation">/&gt;</span></span></span>
<span class="line">        <span class="token tag"><span class="token tag"><span class="token punctuation">&lt;/</span>LinearLayout</span><span class="token punctuation">&gt;</span></span></span>
<span class="line"></span>
<span class="line">        <span class="token tag"><span class="token tag"><span class="token punctuation">&lt;</span>LinearLayout</span><span class="token punctuation">&gt;</span></span>                            // 第 3 行：4 5 6</span>
<span class="line">            <span class="token tag"><span class="token tag"><span class="token punctuation">&lt;</span>TextView</span> <span class="token attr-name"><span class="token namespace">android:</span>id</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>@+id/btn_4<span class="token punctuation">&quot;</span></span> <span class="token attr-name">style</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>@style/KeyButton<span class="token punctuation">&quot;</span></span> <span class="token attr-name"><span class="token namespace">android:</span>text</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>4<span class="token punctuation">&quot;</span></span> <span class="token punctuation">/&gt;</span></span></span>
<span class="line">            <span class="token tag"><span class="token tag"><span class="token punctuation">&lt;</span>TextView</span> <span class="token attr-name"><span class="token namespace">android:</span>id</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>@+id/btn_5<span class="token punctuation">&quot;</span></span> <span class="token attr-name">style</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>@style/KeyButton<span class="token punctuation">&quot;</span></span> <span class="token attr-name"><span class="token namespace">android:</span>text</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>5<span class="token punctuation">&quot;</span></span> <span class="token punctuation">/&gt;</span></span></span>
<span class="line">            <span class="token tag"><span class="token tag"><span class="token punctuation">&lt;</span>TextView</span> <span class="token attr-name"><span class="token namespace">android:</span>id</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>@+id/btn_6<span class="token punctuation">&quot;</span></span> <span class="token attr-name">style</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>@style/KeyButton<span class="token punctuation">&quot;</span></span> <span class="token attr-name"><span class="token namespace">android:</span>text</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>6<span class="token punctuation">&quot;</span></span> <span class="token punctuation">/&gt;</span></span></span>
<span class="line">        <span class="token tag"><span class="token tag"><span class="token punctuation">&lt;/</span>LinearLayout</span><span class="token punctuation">&gt;</span></span></span>
<span class="line"></span>
<span class="line">        <span class="token tag"><span class="token tag"><span class="token punctuation">&lt;</span>LinearLayout</span><span class="token punctuation">&gt;</span></span>                            // 第 4 行：7 8 9</span>
<span class="line">            <span class="token tag"><span class="token tag"><span class="token punctuation">&lt;</span>TextView</span> <span class="token attr-name"><span class="token namespace">android:</span>id</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>@+id/btn_7<span class="token punctuation">&quot;</span></span> <span class="token attr-name">style</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>@style/KeyButton<span class="token punctuation">&quot;</span></span> <span class="token attr-name"><span class="token namespace">android:</span>text</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>7<span class="token punctuation">&quot;</span></span> <span class="token punctuation">/&gt;</span></span></span>
<span class="line">            <span class="token tag"><span class="token tag"><span class="token punctuation">&lt;</span>TextView</span> <span class="token attr-name"><span class="token namespace">android:</span>id</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>@+id/btn_8<span class="token punctuation">&quot;</span></span> <span class="token attr-name">style</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>@style/KeyButton<span class="token punctuation">&quot;</span></span> <span class="token attr-name"><span class="token namespace">android:</span>text</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>8<span class="token punctuation">&quot;</span></span> <span class="token punctuation">/&gt;</span></span></span>
<span class="line">            <span class="token tag"><span class="token tag"><span class="token punctuation">&lt;</span>TextView</span> <span class="token attr-name"><span class="token namespace">android:</span>id</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>@+id/btn_9<span class="token punctuation">&quot;</span></span> <span class="token attr-name">style</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>@style/KeyButton<span class="token punctuation">&quot;</span></span> <span class="token attr-name"><span class="token namespace">android:</span>text</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span>9<span class="token punctuation">&quot;</span></span> <span class="token punctuation">/&gt;</span></span></span>
<span class="line">        <span class="token tag"><span class="token tag"><span class="token punctuation">&lt;/</span>LinearLayout</span><span class="token punctuation">&gt;</span></span></span>
<span class="line"></span>
<span class="line">        &lt;LinearLayout                             // 第 5 行：跳过 / 检查</span>
<span class="line">            android:layout_width=&quot;match_parent&quot;</span>
<span class="line">            android:layout_height=&quot;wrap_content&quot;</span>
<span class="line">            android:layout_marginTop=&quot;6dp&quot;</span>
<span class="line">            android:orientation=&quot;horizontal&quot;&gt;</span>
<span class="line"></span>
<span class="line">            &lt;TextView                             // 跳过</span>
<span class="line">                android:id=&quot;@+id/btn_skip&quot;</span>
<span class="line">                android:layout_width=&quot;wrap_content&quot;</span>
<span class="line">                android:layout_height=&quot;@dimen/dp_60&quot;</span>
<span class="line">                android:layout_marginStart=&quot;6dp&quot;</span>
<span class="line">                android:layout_marginEnd=&quot;@dimen/dp_8&quot;</span>
<span class="line">                android:background=&quot;?attr/selectableItemBackground&quot;</span>
<span class="line">                android:gravity=&quot;center&quot;</span>
<span class="line">                android:minWidth=&quot;96dp&quot;</span>
<span class="line">                android:paddingStart=&quot;@dimen/dp_12&quot;</span>
<span class="line">                android:paddingEnd=&quot;@dimen/dp_12&quot;</span>
<span class="line">                android:text=&quot;@string/key_skip&quot;</span>
<span class="line">                android:textColor=&quot;@color/text_dark&quot;</span>
<span class="line">                android:textSize=&quot;@dimen/sp_20&quot;</span>
<span class="line">                android:textStyle=&quot;bold&quot; /&gt;</span>
<span class="line"></span>
<span class="line">            &lt;TextView                             // 检查</span>
<span class="line">                android:id=&quot;@+id/btn_check&quot;</span>
<span class="line">                android:layout_width=&quot;0dp&quot;</span>
<span class="line">                android:layout_height=&quot;@dimen/dp_60&quot;</span>
<span class="line">                android:layout_weight=&quot;1&quot;         // 占剩余宽度</span>
<span class="line">                android:layout_marginEnd=&quot;6dp&quot;</span>
<span class="line">                android:background=&quot;@drawable/bg_key_ok&quot;   // 绿色背景</span>
<span class="line">                android:gravity=&quot;center&quot;</span>
<span class="line">                android:text=&quot;@string/key_check&quot;</span>
<span class="line">                android:textColor=&quot;@color/white&quot;</span>
<span class="line">                android:textSize=&quot;@dimen/sp_20&quot;</span>
<span class="line">                android:textStyle=&quot;bold&quot; /&gt;</span>
<span class="line">        <span class="token tag"><span class="token tag"><span class="token punctuation">&lt;/</span>LinearLayout</span><span class="token punctuation">&gt;</span></span></span>
<span class="line">    <span class="token tag"><span class="token tag"><span class="token punctuation">&lt;/</span>LinearLayout</span><span class="token punctuation">&gt;</span></span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>数字 1~9 的按钮都抽成了 <code>@style/KeyButton</code>，避免每个按钮重复写一遍宽高、权重、背景——这就是&quot;样式复用&quot;的意义。</p><h2 id="五、底部导航栏占位" tabindex="-1"><a class="header-anchor" href="#五、底部导航栏占位"><span>五、底部导航栏占位</span></a></h2><div class="language-xml line-numbers-mode" data-highlighter="prismjs" data-ext="xml" data-title="xml"><pre><code><span class="line">    &lt;View                                       // 导航栏占位</span>
<span class="line">        android:id=&quot;@+id/bottom_space&quot;</span>
<span class="line">        android:layout_width=&quot;match_parent&quot;</span>
<span class="line">        android:layout_height=&quot;0dp&quot;              // 高度由代码设置</span>
<span class="line">        android:background=&quot;@color/white&quot; /&gt;</span>
<span class="line"><span class="token tag"><span class="token tag"><span class="token punctuation">&lt;/</span>LinearLayout</span><span class="token punctuation">&gt;</span></span>                                   // 根布局结束</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p><code>bottom_space</code> 和顶部的 <code>top_space</code> 是一对：顶部让出状态栏，底部让出导航栏，保证内容不会被系统栏挡住。</p><h2 id="六、小结" tabindex="-1"><a class="header-anchor" href="#六、小结"><span>六、小结</span></a></h2><p>这个页面几乎用到了前两篇的所有属性：<code>orientation</code> 决定排列方向、<code>0dp + weight</code> 做三等分和剩余空间、<code>gravity</code> 居中内容、<code>padding/margin</code> 控制间距、<code>scaleType</code> 缩放图标、<code>contentDescription</code> 做无障碍、<code>?attr/selectableItemBackground</code> 加水波纹。看懂这一页，再看别的布局 XML 基本就是同一套语法的排列组合。</p>`,22)])])}const d=a(i,[["render",l]]),c=JSON.parse('{"path":"/tutorials/android-dev/04-practice/01-datiyebujuzhuxingchaijie.html","title":"答题页布局逐行拆解","lang":"zh-CN","frontmatter":{"title":"答题页布局逐行拆解","description":"答题页布局逐行拆解：MathGameMini 根布局与计算器键盘 XML 注解","date":"2026-12-07T00:00:00.000Z","categories":["Android"],"tags":["Android","布局","XML","MathGameMini"],"author":"剑桥折刀","head":[["script",{"type":"application/ld+json"},"{\\"@context\\":\\"https://schema.org\\",\\"@type\\":\\"BlogPosting\\",\\"headline\\":\\"答题页布局逐行拆解\\",\\"url\\":\\"https://camknife.me/tutorials/android-dev/04-practice/01-%E7%AD%94%E9%A2%98%E9%A1%B5%E5%B8%83%E5%B1%80%E9%80%90%E8%A1%8C%E6%8B%86%E8%A7%A3.html\\",\\"datePublished\\":\\"2026-12-07T00:00:00.000Z\\",\\"author\\":{\\"@type\\":\\"Person\\",\\"name\\":\\"剑桥折刀\\"},\\"publisher\\":{\\"@type\\":\\"Person\\",\\"name\\":\\"剑桥折刀\\"},\\"inLanguage\\":\\"zh-CN\\"}"]]},"headers":[{"level":2,"title":"一、根布局与状态栏占位","slug":"一、根布局与状态栏占位","link":"#一、根布局与状态栏占位","children":[]},{"level":2,"title":"二、顶部栏","slug":"二、顶部栏","link":"#二、顶部栏","children":[]},{"level":2,"title":"三、题目区域","slug":"三、题目区域","link":"#三、题目区域","children":[]},{"level":2,"title":"四、键盘区","slug":"四、键盘区","link":"#四、键盘区","children":[]},{"level":2,"title":"五、底部导航栏占位","slug":"五、底部导航栏占位","link":"#五、底部导航栏占位","children":[]},{"level":2,"title":"六、小结","slug":"六、小结","link":"#六、小结","children":[]}],"git":{"createdTime":1796628508000,"updatedTime":1796697689000,"contributors":[{"name":"CambridgeFoldingKnife","email":"189966480+CambridgeFoldingKnife@users.noreply.github.com","commits":2}]},"filePathRelative":"tutorials/android-dev/04-practice/01-答题页布局逐行拆解.md"}');export{d as comp,c as data};
