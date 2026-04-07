import{_ as n,o as a,c as p,ae as e}from"./chunks/framework.Czhw_PXq.js";const l="/webhooks.png",o="/create_wh.png",i="/end_wh.png",k=JSON.parse('{"title":"WebHooks的使用介绍","description":"","frontmatter":{},"headers":[],"relativePath":"web/webhooks.md","filePath":"web/webhooks.md"}'),t={name:"web/webhooks.md"};function c(r,s,u,h,d,g){return a(),p("div",null,[...s[0]||(s[0]=[e('<h1 id="webhooks的使用介绍" tabindex="-1">WebHooks的使用介绍 <a class="header-anchor" href="#webhooks的使用介绍" aria-label="Permalink to &quot;WebHooks的使用介绍&quot;">​</a></h1><blockquote><p>基于webhooks和widows服务器的前端自动更新工具 基于gitee的wehooks实现自动化操作，等于gitee给一个接口发送Post请求，然后在函数内部执行一些操作，比如拉去代码、发送消息等。</p></blockquote><img src="'+l+'"><h2 id="关键词" tabindex="-1">关键词 <a class="header-anchor" href="#关键词" aria-label="Permalink to &quot;关键词&quot;">​</a></h2><p>webhooks 7777 node</p><h2 id="步骤" tabindex="-1">步骤 <a class="header-anchor" href="#步骤" aria-label="Permalink to &quot;步骤&quot;">​</a></h2><ol><li><p>获取webhooks的配置信息，勾选push事件触发</p><ul><li>在gitee上获取配置信息，包含一个url和密钥。 <img src="'+o+`"></li></ul></li><li><p>基于nodejs写一个API接口</p><ul><li>引入需要使用到的包：http、gitee-webhook-handler、child_process</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>var http = require(&quot;http&quot;)</span></span>
<span class="line"><span>var child_process = require(&quot;child_process&quot;)</span></span>
<span class="line"><span>var createHandler = require(&quot;gitee-webhook-handler&quot;)</span></span></code></pre></div><ul><li>配置密钥和请求URL</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>// 这里的/webhook对应上面url中的/webhook secret为上面配置的</span></span>
<span class="line"><span>var handler = createHandler({</span></span>
<span class="line"><span>    path: &quot;/webhookUrl&quot;,</span></span>
<span class="line"><span>    secret: &quot;1234&quot;</span></span>
<span class="line"><span>});</span></span></code></pre></div><ul><li>使用nodejs的http服务实现一个简易的post请求，默认是7777端口</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>http.createServer(function (req, res) {</span></span>
<span class="line"><span>    handler(req, res, function (err) {</span></span>
<span class="line"><span>        res.statusCode = 404;</span></span>
<span class="line"><span>        res.end(&quot;no such location&quot;);</span></span>
<span class="line"><span>    });</span></span>
<span class="line"><span>}).listen(7777);</span></span></code></pre></div><ul><li>监听git push事件</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span> //  监听的是Push事件</span></span>
<span class="line"><span> handler.on(&quot;Push Hook&quot;, function (event) {</span></span>
<span class="line"><span>     console.log(&#39;发生 push 事件了&#39;)</span></span>
<span class="line"><span>     console.log(event.payload.repository.name, event.payload.ref);</span></span>
<span class="line"><span>     console.log(new Date())</span></span>
<span class="line"><span>     startPullCode()</span></span>
<span class="line"><span> });</span></span></code></pre></div></li><li><p>实现自动更新代码</p><ul><li><p>基于windows服务器，我写了2个bat脚本，如果是linux服务器，则写对应的sh脚本</p></li><li><p>获取代码，需要服务器配置好git环境</p></li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>    @echo off</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    cd C:\\zhouwen\\zdzw</span></span>
<span class="line"><span>    git pull origin master</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    @echo off</span></span>
<span class="line"><span>    echo pull code success</span></span></code></pre></div><ul><li>复制dist文件至nginx</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>    @echo off</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    echo del start </span></span>
<span class="line"><span>    del /f /s /q &quot;C:\\zhouwen\\nginx\\html\\*.*&quot;</span></span>
<span class="line"><span>    rd /s /q &quot;C:\\zhouwen\\nginx\\html\\assets&quot;</span></span>
<span class="line"><span>    echo del success</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    echo copy start</span></span>
<span class="line"><span>    xcopy /e/y/r  C:\\zhouwen\\zdzw\\dist &quot;C:\\zhouwen\\nginx\\html&quot;</span></span>
<span class="line"><span>    echo copy success</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    @echo off</span></span>
<span class="line"><span>    echo update code success</span></span></code></pre></div><ul><li>使用child_process.execFile执行逻辑脚本</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>//执行获取代码脚本</span></span>
<span class="line"><span>function startPullCode() {</span></span>
<span class="line"><span>        child_process.execFile(</span></span>
<span class="line"><span>        &quot;pullcode.bat&quot;, </span></span>
<span class="line"><span>        null, </span></span>
<span class="line"><span>        { cwd: &#39;C:/zhouwen/webhooks&#39;},</span></span>
<span class="line"><span>        function (error, stdout, stderr) {</span></span>
<span class="line"><span>            if (error !== null) {</span></span>
<span class="line"><span>                console.log(&quot;exec error&quot; + error)</span></span>
<span class="line"><span>            }else{ </span></span>
<span class="line"><span>                console.log(&quot;拉取代码 成功 &quot;)</span></span>
<span class="line"><span>                console.log(new Date())</span></span>
<span class="line"><span>                setTimeout(function(){</span></span>
<span class="line"><span>                    startDeploy()</span></span>
<span class="line"><span>                }, 10000)</span></span>
<span class="line"><span>            }</span></span>
<span class="line"><span>        })</span></span>
<span class="line"><span>}</span></span></code></pre></div><blockquote><p>拉去代码需要时间，所以做10s延迟执行第二个部署脚本</p></blockquote><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>//部署代码</span></span>
<span class="line"><span>function startDeploy() {</span></span>
<span class="line"><span>    child_process.execFile(</span></span>
<span class="line"><span>    &quot;deploy.bat&quot;,</span></span>
<span class="line"><span>    null,</span></span>
<span class="line"><span>    { cwd: &#39;C:/zhouwen/webhooks&#39; },</span></span>
<span class="line"><span>    function (error, stdout, stderr) {</span></span>
<span class="line"><span>        if (error !== null) {</span></span>
<span class="line"><span>            console.log(&quot;exec error&quot; + error)</span></span>
<span class="line"><span>        }else{ </span></span>
<span class="line"><span>            console.log(&quot;复制代码到 nginx 成功&quot;)</span></span>
<span class="line"><span>            console.log(new Date())</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>    })</span></span>
<span class="line"><span>}</span></span></code></pre></div></li><li><p>部署到服务器上，当有代码git push到仓库时，便会执行对应的脚本了。 <img src="`+i+'"></p></li></ol><h2 id="至此-这套简易版的前端自动化部署也就完成了。" tabindex="-1">至此，这套简易版的前端自动化部署也就完成了。 <a class="header-anchor" href="#至此-这套简易版的前端自动化部署也就完成了。" aria-label="Permalink to &quot;至此，这套简易版的前端自动化部署也就完成了。&quot;">​</a></h2>',8)])])}const q=n(t,[["render",c]]);export{k as __pageData,q as default};
