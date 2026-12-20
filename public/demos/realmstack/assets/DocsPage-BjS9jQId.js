import{c as rt,g as Fi,j as P,r as ue,ag as zi,ah as Bi}from"./index-GGwbZPzy.js";const Hi=rt("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);const Vi=rt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);const Gi=rt("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);function Wi(e,n){const t={};return(e[e.length-1]===""?[...e,""]:e).join((t.padRight?" ":"")+","+(t.padLeft===!1?"":" ")).trim()}const Ki=/^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,Yi=/^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,$i={};function Rt(e,n){return($i.jsx?Yi:Ki).test(e)}const Xi=/[ \t\n\f\r]/g;function Qi(e){return typeof e=="object"?e.type==="text"?Ot(e.value):!1:Ot(e)}function Ot(e){return e.replace(Xi,"")===""}class $e{constructor(n,t,r){this.normal=t,this.property=n,r&&(this.space=r)}}$e.prototype.normal={};$e.prototype.property={};$e.prototype.space=void 0;function xr(e,n){const t={},r={};for(const a of e)Object.assign(t,a.property),Object.assign(r,a.normal);return new $e(t,r,n)}function Fn(e){return e.toLowerCase()}class te{constructor(n,t){this.attribute=t,this.property=n}}te.prototype.attribute="";te.prototype.booleanish=!1;te.prototype.boolean=!1;te.prototype.commaOrSpaceSeparated=!1;te.prototype.commaSeparated=!1;te.prototype.defined=!1;te.prototype.mustUseProperty=!1;te.prototype.number=!1;te.prototype.overloadedBoolean=!1;te.prototype.property="";te.prototype.spaceSeparated=!1;te.prototype.space=void 0;let Ji=0;const D=Ie(),K=Ie(),zn=Ie(),E=Ie(),B=Ie(),Ee=Ie(),ie=Ie();function Ie(){return 2**++Ji}const Bn=Object.freeze(Object.defineProperty({__proto__:null,boolean:D,booleanish:K,commaOrSpaceSeparated:ie,commaSeparated:Ee,number:E,overloadedBoolean:zn,spaceSeparated:B},Symbol.toStringTag,{value:"Module"})),An=Object.keys(Bn);class it extends te{constructor(n,t,r,a){let o=-1;if(super(n,t),Dt(this,"space",a),typeof r=="number")for(;++o<An.length;){const i=An[o];Dt(this,An[o],(r&Bn[i])===Bn[i])}}}it.prototype.defined=!0;function Dt(e,n,t){t&&(e[n]=t)}function Ne(e){const n={},t={};for(const[r,a]of Object.entries(e.properties)){const o=new it(r,e.transform(e.attributes||{},r),a,e.space);e.mustUseProperty&&e.mustUseProperty.includes(r)&&(o.mustUseProperty=!0),n[r]=o,t[Fn(r)]=r,t[Fn(o.attribute)]=r}return new $e(n,t,e.space)}const Tr=Ne({properties:{ariaActiveDescendant:null,ariaAtomic:K,ariaAutoComplete:null,ariaBusy:K,ariaChecked:K,ariaColCount:E,ariaColIndex:E,ariaColSpan:E,ariaControls:B,ariaCurrent:null,ariaDescribedBy:B,ariaDetails:null,ariaDisabled:K,ariaDropEffect:B,ariaErrorMessage:null,ariaExpanded:K,ariaFlowTo:B,ariaGrabbed:K,ariaHasPopup:null,ariaHidden:K,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:B,ariaLevel:E,ariaLive:null,ariaModal:K,ariaMultiLine:K,ariaMultiSelectable:K,ariaOrientation:null,ariaOwns:B,ariaPlaceholder:null,ariaPosInSet:E,ariaPressed:K,ariaReadOnly:K,ariaRelevant:null,ariaRequired:K,ariaRoleDescription:B,ariaRowCount:E,ariaRowIndex:E,ariaRowSpan:E,ariaSelected:K,ariaSetSize:E,ariaSort:null,ariaValueMax:E,ariaValueMin:E,ariaValueNow:E,ariaValueText:null,role:null},transform(e,n){return n==="role"?n:"aria-"+n.slice(4).toLowerCase()}});function Ar(e,n){return n in e?e[n]:n}function Er(e,n){return Ar(e,n.toLowerCase())}const Zi=Ne({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:Ee,acceptCharset:B,accessKey:B,action:null,allow:null,allowFullScreen:D,allowPaymentRequest:D,allowUserMedia:D,alpha:D,alt:null,as:null,async:D,autoCapitalize:null,autoComplete:B,autoFocus:D,autoPlay:D,blocking:B,capture:null,charSet:null,checked:D,cite:null,className:B,closedBy:null,colorSpace:null,cols:E,colSpan:E,command:null,commandFor:null,content:null,contentEditable:K,controls:D,controlsList:B,coords:E|Ee,crossOrigin:null,data:null,dateTime:null,decoding:null,default:D,defer:D,dir:null,dirName:null,disabled:D,download:zn,draggable:K,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:D,formTarget:null,headers:B,height:E,hidden:zn,high:E,href:null,hrefLang:null,htmlFor:B,httpEquiv:B,id:null,imageSizes:null,imageSrcSet:null,inert:D,inputMode:null,integrity:null,is:null,isMap:D,itemId:null,itemProp:B,itemRef:B,itemScope:D,itemType:B,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:D,low:E,manifest:null,max:null,maxLength:E,media:null,method:null,min:null,minLength:E,multiple:D,muted:D,name:null,nonce:null,noModule:D,noValidate:D,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:D,optimum:E,pattern:null,ping:B,placeholder:null,playsInline:D,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:D,referrerPolicy:null,rel:B,required:D,reversed:D,rows:E,rowSpan:E,sandbox:B,scope:null,scoped:D,seamless:D,selected:D,shadowRootClonable:D,shadowRootCustomElementRegistry:D,shadowRootDelegatesFocus:D,shadowRootMode:null,shadowRootSerializable:D,shape:null,size:E,sizes:null,slot:null,span:E,spellCheck:K,src:null,srcDoc:null,srcLang:null,srcSet:null,start:E,step:null,style:null,tabIndex:E,target:null,title:null,translate:null,type:null,typeMustMatch:D,useMap:null,value:K,width:E,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:B,axis:null,background:null,bgColor:null,border:E,borderColor:null,bottomMargin:E,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:D,declare:D,event:null,face:null,frame:null,frameBorder:null,hSpace:E,leftMargin:E,link:null,longDesc:null,lowSrc:null,marginHeight:E,marginWidth:E,noResize:D,noHref:D,noShade:D,noWrap:D,object:null,profile:null,prompt:null,rev:null,rightMargin:E,rules:null,scheme:null,scrolling:K,standby:null,summary:null,text:null,topMargin:E,valueType:null,version:null,vAlign:null,vLink:null,vSpace:E,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:D,disablePictureInPicture:D,disableRemotePlayback:D,exportParts:Ee,part:B,prefix:null,property:null,results:E,security:null,unselectable:null},space:"html",transform:Er}),ea=Ne({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:ie,accentHeight:E,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:E,amplitude:E,arabicForm:null,ascent:E,attributeName:null,attributeType:null,azimuth:E,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:E,by:null,calcMode:null,capHeight:E,className:B,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:E,diffuseConstant:E,direction:null,display:null,dur:null,divisor:E,dominantBaseline:null,download:D,dx:null,dy:null,edgeMode:null,editable:null,elevation:E,enableBackground:null,end:null,event:null,exponent:E,externalResourcesRequired:null,fill:null,fillOpacity:E,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:Ee,g2:Ee,glyphName:Ee,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:E,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:E,horizOriginX:E,horizOriginY:E,id:null,ideographic:E,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:E,k:E,k1:E,k2:E,k3:E,k4:E,kernelMatrix:ie,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:E,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:E,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:E,overlineThickness:E,paintOrder:null,panose1:null,path:null,pathLength:E,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:B,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:E,pointsAtY:E,pointsAtZ:E,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:ie,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:ie,rev:ie,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:ie,requiredFeatures:ie,requiredFonts:ie,requiredFormats:ie,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:E,specularExponent:E,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:E,strikethroughThickness:E,string:null,stroke:null,strokeDashArray:ie,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:E,strokeOpacity:E,strokeWidth:null,style:null,surfaceScale:E,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:ie,tabIndex:E,tableValues:null,target:null,targetX:E,targetY:E,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:ie,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:E,underlineThickness:E,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:E,values:null,vAlphabetic:E,vMathematical:E,vectorEffect:null,vHanging:E,vIdeographic:E,version:null,vertAdvY:E,vertOriginX:E,vertOriginY:E,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:E,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:Ar}),Sr=Ne({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,n){return"xlink:"+n.slice(5).toLowerCase()}}),Ir=Ne({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:Er}),_r=Ne({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,n){return"xml:"+n.slice(3).toLowerCase()}}),na={classId:"classID",dataType:"datatype",itemId:"itemID",strokeDashArray:"strokeDasharray",strokeDashOffset:"strokeDashoffset",strokeLineCap:"strokeLinecap",strokeLineJoin:"strokeLinejoin",strokeMiterLimit:"strokeMiterlimit",typeOf:"typeof",xLinkActuate:"xlinkActuate",xLinkArcRole:"xlinkArcrole",xLinkHref:"xlinkHref",xLinkRole:"xlinkRole",xLinkShow:"xlinkShow",xLinkTitle:"xlinkTitle",xLinkType:"xlinkType",xmlnsXLink:"xmlnsXlink"},ta=/[A-Z]/g,Lt=/-[a-z]/g,ra=/^data[-\w.:]+$/i;function ia(e,n){const t=Fn(n);let r=n,a=te;if(t in e.normal)return e.property[e.normal[t]];if(t.length>4&&t.slice(0,4)==="data"&&ra.test(n)){if(n.charAt(4)==="-"){const o=n.slice(5).replace(Lt,oa);r="data"+o.charAt(0).toUpperCase()+o.slice(1)}else{const o=n.slice(4);if(!Lt.test(o)){let i=o.replace(ta,aa);i.charAt(0)!=="-"&&(i="-"+i),n="data"+i}}a=it}return new a(r,n)}function aa(e){return"-"+e.toLowerCase()}function oa(e){return e.charAt(1).toUpperCase()}const sa=xr([Tr,Zi,Sr,Ir,_r],"html"),at=xr([Tr,ea,Sr,Ir,_r],"svg");function la(e){return e.join(" ").trim()}var Nt=/\/\*(?:[^*]|\*(?!\/))*\*\//g,ua=/\n/g,ca=/^\s*/,da=/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,ha=/^:\s*/,pa=/^((?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|url\((?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|[^)]*)\)|[^};])+)/,ma=/^[;\s]*/,fa=`
`,qt="/",Mt="*",ze="",ya="comment",ga="declaration";function ba(e,n){if(typeof e!="string")throw new TypeError("First argument must be a string");if(!e)return[];n=n||{};var t=1,r=1;function a(m){var g=m.match(ua);g&&(t+=g.length);var T=m.lastIndexOf(fa);r=~T?m.length-T:r+m.length}function o(){var m={line:t,column:r};return function(g){return g.position=new i(m),l(),g}}function i(m){this.start=m,this.end={line:t,column:r},this.source=n.source}i.prototype.content=e;function s(m){var g=new Error(n.source+":"+t+":"+r+": "+m);if(g.reason=m,g.filename=n.source,g.line=t,g.column=r,g.source=e,!n.silent)throw g}function u(m){var g=m.exec(e);if(g){var T=g[0];return a(T),e=e.slice(T.length),g}}function l(){u(ca)}function c(m){for(var g;g=d();)m.push(g);return m}function d(){var m=o();if(!(qt!=e.charAt(0)||Mt!=e.charAt(1))){for(var g=2;ze!=e.charAt(g)&&(Mt!=e.charAt(g)||qt!=e.charAt(g+1));)++g;if(g+=2,ze===e.charAt(g-1))return s("End of comment missing");var T=e.slice(2,g-2);return r+=2,a(T),e=e.slice(g),r+=2,m({type:ya,comment:T})}}function p(){var m=o(),g=u(da);if(g){if(d(),!u(ha))return s("property missing ':'");var T=u(pa),b=m({type:ga,property:g[0].replace(Nt,ze).trim(),value:T?T[0].replace(Nt,ze).trim():ze});return u(ma),b}}function h(){var m=[];c(m);for(var g;g=p();)m.push(g),c(m);return m}return l(),h()}function ka(e,n){let t=null;if(!e||typeof e!="string")return t;const r=ba(e),a=typeof n=="function";return r.forEach(o=>{if(o.type!=="declaration")return;const{property:i,value:s}=o;a?n(i,s,o):s&&(t=t??{},t[i]=s)}),t}const Pr=Cr("end"),ot=Cr("start");function Cr(e){return n;function n(t){const r=t&&t.position&&t.position[e]||{};if(typeof r.line=="number"&&r.line>0&&typeof r.column=="number"&&r.column>0)return{line:r.line,column:r.column,offset:typeof r.offset=="number"&&r.offset>-1?r.offset:void 0}}}function va(e){const n=ot(e),t=Pr(e);if(n&&t)return{start:n,end:t}}function Ve(e){return!e||typeof e!="object"?"":"position"in e||"type"in e?jt(e.position):"start"in e||"end"in e?jt(e):"line"in e||"column"in e?Hn(e):""}function Hn(e){return Ut(e&&e.line)+":"+Ut(e&&e.column)}function jt(e){return Hn(e&&e.start)+"-"+Hn(e&&e.end)}function Ut(e){return e&&typeof e=="number"?e:1}class pn extends Error{constructor(n,t,r){super(),typeof t=="string"&&(r=t,t=void 0);let a="",o={},i=!1;if(t&&("line"in t&&"column"in t?o={place:t}:"start"in t&&"end"in t?o={place:t}:"type"in t?o={ancestors:[t],place:t.position}:o={...t}),typeof n=="string"?a=n:!o.cause&&n&&(i=!0,a=n.message,o.cause=n),!o.ruleId&&!o.source&&typeof r=="string"){const u=r.indexOf(":");u===-1?o.ruleId=r:(o.source=r.slice(0,u),o.ruleId=r.slice(u+1))}if(!o.place&&o.ancestors){const u=o.ancestors[o.ancestors.length-1];u&&(o.place=u.position)}const s=o.place&&"start"in o.place?o.place.start:o.place;this.ancestors=o.ancestors||void 0,this.cause=o.cause||void 0,this.column=s?s.column:void 0,this.fatal=void 0,this.file="",this.message=a,this.line=s?s.line:void 0,this.name=Ve(o.place)||"1:1",this.place=o.place||void 0,this.reason=this.message,this.ruleId=o.ruleId||void 0,this.source=o.source||void 0,this.stack=i&&o.cause&&typeof o.cause.stack=="string"?o.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}}Object.defineProperties(pn.prototype,{file:{configurable:!0,enumerable:!0,value:"",writable:!0},name:{configurable:!0,enumerable:!0,value:"",writable:!0},reason:{configurable:!0,enumerable:!0,value:"",writable:!0},message:{configurable:!0,enumerable:!0,value:"",writable:!0},stack:{configurable:!0,enumerable:!0,value:"",writable:!0},column:{configurable:!0,enumerable:!0,writable:!0},line:{configurable:!0,enumerable:!0,writable:!0},ancestors:{configurable:!0,enumerable:!0,writable:!0},cause:{configurable:!0,enumerable:!0,writable:!0},fatal:{configurable:!0,enumerable:!0,writable:!0},place:{configurable:!0,enumerable:!0,writable:!0},ruleId:{configurable:!0,enumerable:!0,writable:!0},source:{configurable:!0,enumerable:!0,writable:!0}});const st={}.hasOwnProperty,wa=new Map,xa=/[A-Z]/g,Ta=/-([a-z])/g,Aa=new Set(["table","tbody","thead","tfoot","tr"]),Ea=new Set(["td","th"]),Rr="https://github.com/syntax-tree/hast-util-to-jsx-runtime";function Sa(e,n){if(!n||n.Fragment===void 0)throw new TypeError("Expected `Fragment` in options");const t=n.filePath||void 0;let r;if(n.development){if(typeof n.jsxDEV!="function")throw new TypeError("Expected `jsxDEV` in options when `development: true`");r=La(t,n.jsxDEV)}else{if(typeof n.jsx!="function")throw new TypeError("Expected `jsx` in production options");if(typeof n.jsxs!="function")throw new TypeError("Expected `jsxs` in production options");r=Da(t,n.jsx,n.jsxs)}const a={Fragment:n.Fragment,ancestors:[],components:n.components||{},create:r,elementAttributeNameCase:n.elementAttributeNameCase||"react",evaluater:n.createEvaluater?n.createEvaluater():void 0,filePath:t,ignoreInvalidStyle:n.ignoreInvalidStyle||!1,passKeys:n.passKeys!==!1,passNode:n.passNode||!1,schema:n.space==="svg"?at:sa,stylePropertyNameCase:n.stylePropertyNameCase||"dom",tableCellAlignToStyle:n.tableCellAlignToStyle!==!1},o=Or(a,e,void 0);return o&&typeof o!="string"?o:a.create(e,a.Fragment,{children:o||void 0},void 0)}function Or(e,n,t){if(n.type==="element")return Ia(e,n,t);if(n.type==="mdxFlowExpression"||n.type==="mdxTextExpression")return _a(e,n);if(n.type==="mdxJsxFlowElement"||n.type==="mdxJsxTextElement")return Ca(e,n,t);if(n.type==="mdxjsEsm")return Pa(e,n);if(n.type==="root")return Ra(e,n,t);if(n.type==="text")return Oa(e,n)}function Ia(e,n,t){const r=e.schema;let a=r;n.tagName.toLowerCase()==="svg"&&r.space==="html"&&(a=at,e.schema=a),e.ancestors.push(n);const o=Lr(e,n.tagName,!1),i=Na(e,n);let s=ut(e,n);return Aa.has(n.tagName)&&(s=s.filter(function(u){return typeof u=="string"?!Qi(u):!0})),Dr(e,i,o,n),lt(i,s),e.ancestors.pop(),e.schema=r,e.create(n,o,i,t)}function _a(e,n){if(n.data&&n.data.estree&&e.evaluater){const r=n.data.estree.body[0];return r.type,e.evaluater.evaluateExpression(r.expression)}Ye(e,n.position)}function Pa(e,n){if(n.data&&n.data.estree&&e.evaluater)return e.evaluater.evaluateProgram(n.data.estree);Ye(e,n.position)}function Ca(e,n,t){const r=e.schema;let a=r;n.name==="svg"&&r.space==="html"&&(a=at,e.schema=a),e.ancestors.push(n);const o=n.name===null?e.Fragment:Lr(e,n.name,!0),i=qa(e,n),s=ut(e,n);return Dr(e,i,o,n),lt(i,s),e.ancestors.pop(),e.schema=r,e.create(n,o,i,t)}function Ra(e,n,t){const r={};return lt(r,ut(e,n)),e.create(n,e.Fragment,r,t)}function Oa(e,n){return n.value}function Dr(e,n,t,r){typeof t!="string"&&t!==e.Fragment&&e.passNode&&(n.node=r)}function lt(e,n){if(n.length>0){const t=n.length>1?n:n[0];t&&(e.children=t)}}function Da(e,n,t){return r;function r(a,o,i,s){const l=Array.isArray(i.children)?t:n;return s?l(o,i,s):l(o,i)}}function La(e,n){return t;function t(r,a,o,i){const s=Array.isArray(o.children),u=ot(r);return n(a,o,i,s,{columnNumber:u?u.column-1:void 0,fileName:e,lineNumber:u?u.line:void 0},void 0)}}function Na(e,n){const t={};let r,a;for(a in n.properties)if(a!=="children"&&st.call(n.properties,a)){const o=Ma(e,a,n.properties[a]);if(o){const[i,s]=o;e.tableCellAlignToStyle&&i==="align"&&typeof s=="string"&&Ea.has(n.tagName)?r=s:t[i]=s}}if(r){const o=t.style||(t.style={});o[e.stylePropertyNameCase==="css"?"text-align":"textAlign"]=r}return t}function qa(e,n){const t={};for(const r of n.attributes)if(r.type==="mdxJsxExpressionAttribute")if(r.data&&r.data.estree&&e.evaluater){const o=r.data.estree.body[0];o.type;const i=o.expression;i.type;const s=i.properties[0];s.type,Object.assign(t,e.evaluater.evaluateExpression(s.argument))}else Ye(e,n.position);else{const{name:a}=r;let o;if(r.value&&typeof r.value=="object")if(r.value.data&&r.value.data.estree&&e.evaluater){const s=r.value.data.estree.body[0];s.type,o=e.evaluater.evaluateExpression(s.expression)}else Ye(e,n.position);else o=r.value===null?!0:r.value;t[a]=o}return t}function ut(e,n){const t=[];let r=-1;const a=e.passKeys?new Map:wa;for(;++r<n.children.length;){const o=n.children[r];let i;if(e.passKeys){const u=o.type==="element"?o.tagName:o.type==="mdxJsxFlowElement"||o.type==="mdxJsxTextElement"?o.name:void 0;if(u){const l=a.get(u)||0;i=u+"-"+l,a.set(u,l+1)}}const s=Or(e,o,i);s!==void 0&&t.push(s)}return t}function Ma(e,n,t){if(t==null||typeof t=="number"&&Number.isNaN(t))return;const r=ia(e.schema,n);return Array.isArray(t)&&(t=r.commaSeparated?Wi(t):la(t)),r.property==="style"?["style",typeof t=="object"?e.stylePropertyNameCase==="dom"?t:Ua(t):ja(e,String(t))]:[e.elementAttributeNameCase==="react"&&r.space?na[r.property]||r.property:r.attribute,t]}function ja(e,n){const t={};try{ka(n,function(r,a){if(r&&a){let o=r;o.slice(0,2)!=="--"&&(o=o.toLowerCase(),e.stylePropertyNameCase==="dom"&&(o.slice(0,4)==="-ms-"&&(o=o.slice(1)),o=o.replace(Ta,Ba))),t[o]=a}})}catch(r){if(e.ignoreInvalidStyle)return{};const a=r,o=new pn("Cannot parse `style` attribute",{ancestors:e.ancestors,cause:a,ruleId:"style",source:"hast-util-to-jsx-runtime"});throw o.file=e.filePath||void 0,o.url=Rr+"#cannot-parse-style-attribute",o}return t}function Lr(e,n,t){let r;if(!t)r={type:"Literal",value:n};else if(n.includes(".")){const a=n.split(".");let o=-1,i;for(;++o<a.length;){const s=Rt(a[o])?{type:"Identifier",name:a[o]}:{type:"Literal",value:a[o]};i=i?{type:"MemberExpression",object:i,property:s,computed:!!(o&&s.type==="Literal"),optional:!1}:s}r=i}else r=Rt(n)&&!/^[a-z]/.test(n)?{type:"Identifier",name:n}:{type:"Literal",value:n};if(r.type==="Literal"){const a=r.value;return st.call(e.components,a)?e.components[a]:a}if(e.evaluater)return e.evaluater.evaluateExpression(r);Ye(e)}function Ye(e,n){const t=new pn("Cannot handle MDX estrees without `createEvaluater`",{ancestors:e.ancestors,place:n,ruleId:"mdx-estree",source:"hast-util-to-jsx-runtime"});throw t.file=e.filePath||void 0,t.url=Rr+"#cannot-handle-mdx-estrees-without-createevaluater",t}function Ua(e){const n={};let t;for(t in e)st.call(e,t)&&(n[Fa(t)]=e[t]);return n}function Fa(e){if(e.slice(0,2)==="--")return e;let n=e.replace(xa,za);return n.slice(0,3)==="ms-"&&(n="-"+n),n}function za(e){return"-"+e.toLowerCase()}function Ba(e,n){return n.toUpperCase()}const En={action:["form"],cite:["blockquote","del","ins","q"],data:["object"],formAction:["button","input"],href:["a","area","base","link"],icon:["menuitem"],itemId:null,manifest:["html"],ping:["a","area"],poster:["video"],src:["audio","embed","iframe","img","input","script","source","track","video"]},Ha={};function mn(e,n){const t=Ha,r=typeof t.includeImageAlt=="boolean"?t.includeImageAlt:!0,a=typeof t.includeHtml=="boolean"?t.includeHtml:!0;return Nr(e,r,a)}function Nr(e,n,t){if(Va(e)){if("value"in e)return e.type==="html"&&!t?"":e.value;if(n&&"alt"in e&&e.alt)return e.alt;if("children"in e)return Ft(e.children,n,t)}return Array.isArray(e)?Ft(e,n,t):""}function Ft(e,n,t){const r=[];let a=-1;for(;++a<e.length;)r[a]=Nr(e[a],n,t);return r.join("")}function Va(e){return!!(e&&typeof e=="object")}const zt=document.createElement("i");function ct(e){const n="&"+e+";";zt.innerHTML=n;const t=zt.textContent;return t.charCodeAt(t.length-1)===59&&e!=="semi"||t===n?!1:t}function ce(e,n,t,r){const a=e.length;let o=0,i;if(n<0?n=-n>a?0:a+n:n=n>a?a:n,t=t>0?t:0,r.length<1e4)i=Array.from(r),i.unshift(n,t),e.splice(...i);else for(t&&e.splice(n,t);o<r.length;)i=r.slice(o,o+1e4),i.unshift(n,0),e.splice(...i),o+=1e4,n+=1e4}function ae(e,n){return e.length>0?(ce(e,e.length,0,n),e):n}const Bt={}.hasOwnProperty;function qr(e){const n={};let t=-1;for(;++t<e.length;)Ga(n,e[t]);return n}function Ga(e,n){let t;for(t in n){const a=(Bt.call(e,t)?e[t]:void 0)||(e[t]={}),o=n[t];let i;if(o)for(i in o){Bt.call(a,i)||(a[i]=[]);const s=o[i];Wa(a[i],Array.isArray(s)?s:s?[s]:[])}}}function Wa(e,n){let t=-1;const r=[];for(;++t<n.length;)(n[t].add==="after"?e:r).push(n[t]);ce(e,0,0,r)}function Mr(e,n){const t=Number.parseInt(e,n);return t<9||t===11||t>13&&t<32||t>126&&t<160||t>55295&&t<57344||t>64975&&t<65008||(t&65535)===65535||(t&65535)===65534||t>1114111?"�":String.fromCodePoint(t)}function de(e){return e.replace(/[\t\n\r ]+/g," ").replace(/^ | $/g,"").toLowerCase().toUpperCase()}const X=xe(/[A-Za-z]/),Q=xe(/[\dA-Za-z]/),Ka=xe(/[#-'*+\--9=?A-Z^-~]/);function sn(e){return e!==null&&(e<32||e===127)}const Vn=xe(/\d/),Ya=xe(/[\dA-Fa-f]/),jr=xe(/[!-/:-@[-`{-~]/);function C(e){return e!==null&&e<-2}function H(e){return e!==null&&(e<0||e===32)}function M(e){return e===-2||e===-1||e===32}const Xe=xe(new RegExp("\\p{P}|\\p{S}","u")),Se=xe(/\s/);function xe(e){return n;function n(t){return t!==null&&t>-1&&e.test(String.fromCharCode(t))}}function qe(e){const n=[];let t=-1,r=0,a=0;for(;++t<e.length;){const o=e.charCodeAt(t);let i="";if(o===37&&Q(e.charCodeAt(t+1))&&Q(e.charCodeAt(t+2)))a=2;else if(o<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o))||(i=String.fromCharCode(o));else if(o>55295&&o<57344){const s=e.charCodeAt(t+1);o<56320&&s>56319&&s<57344?(i=String.fromCharCode(o,s),a=1):i="�"}else i=String.fromCharCode(o);i&&(n.push(e.slice(r,t),encodeURIComponent(i)),r=t+a+1,i=""),a&&(t+=a,a=0)}return n.join("")+e.slice(r)}function F(e,n,t,r){const a=r?r-1:1/0;let o=0;return i;function i(u){return M(u)?(e.enter(t),s(u)):n(u)}function s(u){return M(u)&&o++<a?(e.consume(u),s):(e.exit(t),n(u))}}function Ur(e,n,t,r,a,o){let i=0;return s;function s(c){return M(c)?(e.enter(r),u(c)):l(c)}function u(c){return M(c)&&i<o?(e.consume(c),i++,u):(e.exit(r),l(c))}function l(c){return i>=a?n(c):t(c)}}const $a={tokenize:Xa};function Xa(e){const n=e.attempt(this.parser.constructs.contentInitial,r,a);let t;return n;function r(s){if(s===null){e.consume(s);return}return e.enter("lineEnding"),e.consume(s),e.exit("lineEnding"),F(e,n,"linePrefix")}function a(s){return e.enter("paragraph"),o(s)}function o(s){const u=e.enter("chunkText",{contentType:"text",previous:t});return t&&(t.next=u),t=u,i(s)}function i(s){if(s===null){e.exit("chunkText"),e.exit("paragraph"),e.consume(s);return}return C(s)?(e.consume(s),e.exit("chunkText"),o):(e.consume(s),i)}}let ln=class{constructor(){this.index=new Map,this.map=[]}add(n,t,r){Ht(this,n,t,r,!1)}addBefore(n,t,r){Ht(this,n,t,r,!0)}consume(n){if(this.map.sort(function(o,i){return o[0]-i[0]}),this.map.length===0)return;let t=this.map.length;const r=[];for(;t>0;)t-=1,r.push(n.slice(this.map[t][0]+this.map[t][1]),this.map[t][2]),n.length=this.map[t][0];r.push(n.slice()),n.length=0;let a=r.pop();for(;a;){for(const o of a)n.push(o);a=r.pop()}this.map.length=0,this.index.clear()}};function Ht(e,n,t,r,a){if(t===0&&r.length===0)return;const o=e.index.get(n);if(o){o[1]+=t,a?(r.push(...o[2]),o[2]=r):o[2].push(...r);return}const i=[n,t,r];e.map.push(i),e.index.set(n,i)}const Qa={tokenize:Ja},Vt={tokenize:Za};function Ja(e){const n=this,t=[];let r=0,a,o,i;return s;function s(k){if(r<t.length){const _=t[r];return n.containerState=_[1],e.attempt(_[0].continuation,u,l)(k)}return l(k)}function u(k){if(r++,n.containerState._closeFlow){n.containerState._closeFlow=void 0,a&&A();const _=n.events.length;let N=_,x;for(;N--;)if(n.events[N][0]==="exit"&&n.events[N][1].type==="chunkFlow"){x=n.events[N][1].end;break}b(r);let O=_;for(;O<n.events.length;)n.events[O][1].end={...x},O++;const j=new ln;return j.add(N+1,0,n.events.slice(_)),j.add(_,O-_,[]),j.consume(n.events),l(k)}return s(k)}function l(k){if(r===t.length){if(!a)return p(k);if(a.currentConstruct&&a.currentConstruct.concrete)return m(k);n.interrupt=!!(a.currentConstruct&&!a._gfmTableDynamicInterruptHack)}return n.containerState={},e.check(Vt,c,d)(k)}function c(k){return a&&A(),b(r),p(k)}function d(k){return n.parser.lazy[n.now().line]=r!==t.length,i=n.now().offset,m(k)}function p(k){return n.containerState={},e.attempt(Vt,h,m)(k)}function h(k){return r++,t.push([n.currentConstruct,n.containerState]),p(k)}function m(k){if(k===null){a&&A(),b(0),e.consume(k);return}return a=a||n.parser.flow(n.now()),e.enter("chunkFlow",{_tokenizer:a,contentType:"flow",previous:o}),g(k)}function g(k){if(k===null){T(e.exit("chunkFlow"),!0),b(0),e.consume(k);return}return C(k)?(e.consume(k),T(e.exit("chunkFlow")),r=0,n.interrupt=void 0,s):(e.consume(k),g)}function T(k,_){const N=n.sliceStream(k);if(_&&N.push(null),k.previous=o,o&&(o.next=k),o=k,a.defineSkip(k.start),a.write(N),n.parser.lazy[k.start.line]){let x=a.events.length;for(;x--;)if(a.events[x][1].start.offset<i&&(!a.events[x][1].end||a.events[x][1].end.offset>i))return;const O=n.events.length;let j=O,W,v;for(;j--;)if(n.events[j][0]==="exit"&&n.events[j][1].type==="chunkFlow"){if(W){v=n.events[j][1].end;break}W=!0}for(b(r),x=O;x<n.events.length;)n.events[x][1].end={...v},x++;const I=new ln;I.add(j+1,0,n.events.slice(O)),I.add(O,x-O,[]),I.consume(n.events)}}function b(k){let _=t.length;for(;_-- >k;){const N=t[_];n.containerState=N[1],N[0].exit.call(n,e)}t.length=k}function A(){a.write([null]),o=void 0,a=void 0,n.containerState._closeFlow=void 0}}function Za(e,n,t){return F(e,e.attempt(this.parser.constructs.document,n,t),"linePrefix",this.parser.constructs.disable.null.includes("codeIndented")?void 0:4)}function we(e){if(e===null||H(e)||Se(e))return 1;if(Xe(e))return 2}function fn(e,n,t){const r=[];let a=-1;for(;++a<e.length;){const o=e[a].resolveAll;o&&!r.includes(o)&&(n=o(n,t),r.push(o))}return n}const Gn={name:"attention",resolveAll:eo,tokenize:no};function eo(e,n){let t=-1,r;for(;++t<e.length;)if(e[t][0]==="enter"&&e[t][1].type==="attentionSequence"&&e[t][1]._close){let a=t;for(;a--;)if(e[a][0]==="exit"&&e[a][1].type==="attentionSequence"&&e[a][1]._open&&n.sliceSerialize(e[a][1]).charCodeAt(0)===n.sliceSerialize(e[t][1]).charCodeAt(0)){if((e[a][1]._close||e[t][1]._open)&&(e[t][1].end.offset-e[t][1].start.offset)%3&&!((e[a][1].end.offset-e[a][1].start.offset+e[t][1].end.offset-e[t][1].start.offset)%3))continue;const o=e[a][1].end.offset-e[a][1].start.offset>1&&e[t][1].end.offset-e[t][1].start.offset>1?2:1,i={...e[a][1].end},s={...e[t][1].start};Gt(i,-o),Gt(s,o);const u={type:o>1?"strongSequence":"emphasisSequence",start:i,end:{...e[a][1].end}},l={type:o>1?"strongSequence":"emphasisSequence",start:{...e[t][1].start},end:s},c={type:o>1?"strongText":"emphasisText",start:{...e[a][1].end},end:{...e[t][1].start}},d={type:o>1?"strong":"emphasis",start:{...u.start},end:{...l.end}};e[a][1].end={...u.start},e[t][1].start={...l.end},r=[],e[a][1].end.offset-e[a][1].start.offset&&(r=ae(r,[["enter",e[a][1],n],["exit",e[a][1],n]])),r=ae(r,[["enter",d,n],["enter",u,n],["exit",u,n],["enter",c,n]]),r=ae(r,fn(n.parser.constructs.insideSpan.null,e.slice(a+1,t),n)),r=ae(r,[["exit",c,n],["enter",l,n],["exit",l,n],["exit",d,n]]);let p=0;e[t][1].end.offset-e[t][1].start.offset&&(p=2,r=ae(r,[["enter",e[t][1],n],["exit",e[t][1],n]])),ce(e,a-1,t-a+3,r),t=a+r.length-p-2;break}}for(t=-1;++t<e.length;)e[t][1].type==="attentionSequence"&&(e[t][1].type="data");return e}function no(e,n){const t=this.parser.constructs.attentionMarkers.null,r=this.previous,a=we(r);let o;return i;function i(u){return o=u,e.enter("attentionSequence"),s(u)}function s(u){if(u===o)return e.consume(u),s;const l=e.exit("attentionSequence"),c=we(u),d=!c||c===2&&a||t.includes(u)&&u!==42&&u!==95,p=!a||a===2&&c||t.includes(r)&&r!==42&&r!==95;return l._open=!!(o===42?d:d&&(a||!p)),l._close=!!(o===42?p:p&&(c||!d)),n(u)}}function Gt(e,n){e.column+=n,e.offset+=n,e._bufferIndex+=n}const to={name:"autolink",tokenize:ro};function ro(e,n,t){let r=0;return a;function a(h){return e.enter("autolink"),e.enter("autolinkMarker"),e.consume(h),e.exit("autolinkMarker"),e.enter("autolinkProtocol"),o}function o(h){return X(h)?(e.consume(h),i):h===64?t(h):l(h)}function i(h){return h===43||h===45||h===46||Q(h)?(r=1,s(h)):l(h)}function s(h){return h===58?(e.consume(h),r=0,u):(h===43||h===45||h===46||Q(h))&&r++<32?(e.consume(h),s):(r=0,l(h))}function u(h){return h===62?(e.exit("autolinkProtocol"),e.enter("autolinkMarker"),e.consume(h),e.exit("autolinkMarker"),e.exit("autolink"),n):h===null||h===32||h===60||sn(h)?t(h):(e.consume(h),u)}function l(h){return h===64?(e.consume(h),c):Ka(h)?(e.consume(h),l):t(h)}function c(h){return Q(h)?d(h):t(h)}function d(h){return h===46?(e.consume(h),r=0,c):h===62?(e.exit("autolinkProtocol").type="autolinkEmail",e.enter("autolinkMarker"),e.consume(h),e.exit("autolinkMarker"),e.exit("autolink"),n):p(h)}function p(h){if((h===45||Q(h))&&r++<63){const m=h===45?p:d;return e.consume(h),m}return t(h)}}const Qe={partial:!0,tokenize:io};function io(e,n,t){return r;function r(o){return M(o)?F(e,a,"linePrefix")(o):a(o)}function a(o){return o===null||C(o)?n(o):t(o)}}const Fr={continuation:{tokenize:oo},exit:so,name:"blockQuote",tokenize:ao};function ao(e,n,t){const r=this;return a;function a(i){if(i===62){const s=r.containerState;return s.open||(e.enter("blockQuote",{_container:!0}),s.open=!0),e.enter("blockQuotePrefix"),e.enter("blockQuoteMarker"),e.consume(i),e.exit("blockQuoteMarker"),o}return t(i)}function o(i){return M(i)?(e.enter("blockQuotePrefixWhitespace"),e.consume(i),e.exit("blockQuotePrefixWhitespace"),e.exit("blockQuotePrefix"),n):(e.exit("blockQuotePrefix"),n(i))}}function oo(e,n,t){const r=this;return a;function a(i){return M(i)?F(e,o,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(i):o(i)}function o(i){return e.attempt(Fr,n,t)(i)}}function so(e){e.exit("blockQuote")}const zr={name:"characterEscape",tokenize:lo};function lo(e,n,t){return r;function r(o){return e.enter("characterEscape"),e.enter("escapeMarker"),e.consume(o),e.exit("escapeMarker"),a}function a(o){return jr(o)?(e.enter("characterEscapeValue"),e.consume(o),e.exit("characterEscapeValue"),e.exit("characterEscape"),n):t(o)}}const Br={name:"characterReference",tokenize:uo};function uo(e,n,t){const r=this;let a=0,o,i;return s;function s(d){return e.enter("characterReference"),e.enter("characterReferenceMarker"),e.consume(d),e.exit("characterReferenceMarker"),u}function u(d){return d===35?(e.enter("characterReferenceMarkerNumeric"),e.consume(d),e.exit("characterReferenceMarkerNumeric"),l):(e.enter("characterReferenceValue"),o=31,i=Q,c(d))}function l(d){return d===88||d===120?(e.enter("characterReferenceMarkerHexadecimal"),e.consume(d),e.exit("characterReferenceMarkerHexadecimal"),e.enter("characterReferenceValue"),o=6,i=Ya,c):(e.enter("characterReferenceValue"),o=7,i=Vn,c(d))}function c(d){if(d===59&&a){const p=e.exit("characterReferenceValue");return i===Q&&!ct(r.sliceSerialize(p))?t(d):(e.enter("characterReferenceMarker"),e.consume(d),e.exit("characterReferenceMarker"),e.exit("characterReference"),n)}return i(d)&&a++<o?(e.consume(d),c):t(d)}}const Wn={partial:!0,tokenize:co};function co(e,n,t){const r=this;return a;function a(i){return i===null?t(i):(e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),o)}function o(i){return r.parser.lazy[r.now().line]?t(i):n(i)}}const Wt={concrete:!0,name:"codeFenced",tokenize:ho};function ho(e,n,t){const r=this,a={partial:!0,tokenize:N};let o=0,i=0,s;return u;function u(x){return l(x)}function l(x){const O=r.events[r.events.length-1];return o=O&&O[1].type==="linePrefix"?O[2].sliceSerialize(O[1],!0).length:0,s=x,e.enter("codeFenced"),e.enter("codeFencedFence"),e.enter("codeFencedFenceSequence"),c(x)}function c(x){return x===s?(i++,e.consume(x),c):i<3?t(x):(e.exit("codeFencedFenceSequence"),M(x)?F(e,d,"whitespace")(x):d(x))}function d(x){return x===null||C(x)?(e.exit("codeFencedFence"),r.interrupt?n(x):e.check(Wn,g,_)(x)):(e.enter("codeFencedFenceInfo"),e.enter("chunkString",{contentType:"string"}),p(x))}function p(x){return x===null||C(x)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),d(x)):M(x)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),F(e,h,"whitespace")(x)):x===96&&x===s?t(x):(e.consume(x),p)}function h(x){return x===null||C(x)?d(x):(e.enter("codeFencedFenceMeta"),e.enter("chunkString",{contentType:"string"}),m(x))}function m(x){return x===null||C(x)?(e.exit("chunkString"),e.exit("codeFencedFenceMeta"),d(x)):x===96&&x===s?t(x):(e.consume(x),m)}function g(x){return e.attempt(a,_,T)(x)}function T(x){return e.enter("lineEnding"),e.consume(x),e.exit("lineEnding"),b}function b(x){return o>0&&M(x)?F(e,A,"linePrefix",o+1)(x):A(x)}function A(x){return x===null||C(x)?e.check(Wn,g,_)(x):(e.enter("codeFlowValue"),k(x))}function k(x){return x===null||C(x)?(e.exit("codeFlowValue"),A(x)):(e.consume(x),k)}function _(x){return e.exit("codeFenced"),n(x)}function N(x,O,j){let W=0;return v;function v(U){return x.enter("lineEnding"),x.consume(U),x.exit("lineEnding"),I}function I(U){return x.enter("codeFencedFence"),M(U)?F(x,R,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(U):R(U)}function R(U){return U===s?(x.enter("codeFencedFenceSequence"),z(U)):j(U)}function z(U){return U===s?(W++,x.consume(U),z):W>=i?(x.exit("codeFencedFenceSequence"),M(U)?F(x,G,"whitespace")(U):G(U)):j(U)}function G(U){return U===null||C(U)?(x.exit("codeFencedFence"),O(U)):j(U)}}}const Sn={name:"codeIndented",tokenize:mo},po={partial:!0,tokenize:fo};function mo(e,n,t){return r;function r(s){return e.enter("codeIndented"),Ur(e,a,t,"linePrefix",4,4)(s)}function a(s){return s===null?i(s):C(s)?e.attempt(po,a,i)(s):(e.enter("codeFlowValue"),o(s))}function o(s){return s===null||C(s)?(e.exit("codeFlowValue"),a(s)):(e.consume(s),o)}function i(s){return e.exit("codeIndented"),n(s)}}function fo(e,n,t){const r=this;return a;function a(i){return r.parser.lazy[r.now().line]?t(i):C(i)?(e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),a):Ur(e,n,o,"linePrefix",4,4)(i)}function o(i){return C(i)?a(i):t(i)}}const yo={name:"codeText",previous:bo,resolve:go,tokenize:ko};function go(e){let n=e.length-4,t=3,r,a;if((e[t][1].type==="lineEnding"||e[t][1].type==="space")&&(e[n][1].type==="lineEnding"||e[n][1].type==="space")){for(r=t;++r<n;)if(e[r][1].type==="codeTextData"){e[t][1].type="codeTextPadding",e[n][1].type="codeTextPadding",t+=2,n-=2;break}}for(r=t-1,n++;++r<=n;)a===void 0?r!==n&&e[r][1].type!=="lineEnding"&&(a=r):(r===n||e[r][1].type==="lineEnding")&&(e[a][1].type="codeTextData",r!==a+2&&(e[a][1].end=e[r-1][1].end,e.splice(a+2,r-a-2),n-=r-a-2,r=a+2),a=void 0);return e}function bo(e){return e!==96||this.events[this.events.length-1][1].type==="characterEscape"}function ko(e,n,t){let r=0,a,o;return i;function i(d){return e.enter("codeText"),e.enter("codeTextSequence"),s(d)}function s(d){return d===96?(e.consume(d),r++,s):(e.exit("codeTextSequence"),u(d))}function u(d){return d===null?t(d):d===32?(e.enter("space"),e.consume(d),e.exit("space"),u):d===96?(o=e.enter("codeTextSequence"),a=0,c(d)):C(d)?(e.enter("lineEnding"),e.consume(d),e.exit("lineEnding"),u):(e.enter("codeTextData"),l(d))}function l(d){return d===null||d===32||d===96||C(d)?(e.exit("codeTextData"),u(d)):(e.consume(d),l)}function c(d){return d===96?(e.consume(d),a++,c):a===r?(e.exit("codeTextSequence"),e.exit("codeText"),n(d)):(o.type="codeTextData",l(d))}}class vo{constructor(n){this.left=n?[...n]:[],this.right=[]}get(n){if(n<0||n>=this.left.length+this.right.length)throw new RangeError("Cannot access index `"+n+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return n<this.left.length?this.left[n]:this.right[this.right.length-n+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(n,t){const r=t??Number.POSITIVE_INFINITY;return r<this.left.length?this.left.slice(n,r):n>this.left.length?this.right.slice(this.right.length-r+this.left.length,this.right.length-n+this.left.length).reverse():this.left.slice(n).concat(this.right.slice(this.right.length-r+this.left.length).reverse())}splice(n,t,r){const a=t||0;this.setCursor(Math.trunc(n));const o=this.right.splice(this.right.length-a,Number.POSITIVE_INFINITY);return r&&Be(this.left,r),o.reverse()}pop(){return this.setCursor(Number.POSITIVE_INFINITY),this.left.pop()}push(n){this.setCursor(Number.POSITIVE_INFINITY),this.left.push(n)}pushMany(n){this.setCursor(Number.POSITIVE_INFINITY),Be(this.left,n)}unshift(n){this.setCursor(0),this.right.push(n)}unshiftMany(n){this.setCursor(0),Be(this.right,n.reverse())}setCursor(n){if(!(n===this.left.length||n>this.left.length&&this.right.length===0||n<0&&this.left.length===0))if(n<this.left.length){const t=this.left.splice(n,Number.POSITIVE_INFINITY);Be(this.right,t.reverse())}else{const t=this.right.splice(this.left.length+this.right.length-n,Number.POSITIVE_INFINITY);Be(this.left,t.reverse())}}}function Be(e,n){let t=0;if(n.length<1e4)e.push(...n);else for(;t<n.length;)e.push(...n.slice(t,t+1e4)),t+=1e4}function Hr(e){const n={};let t=-1,r,a,o,i,s,u,l;const c=new vo(e);for(;++t<c.length;){for(;t in n;)t=n[t];if(r=c.get(t),t&&r[1].type==="chunkFlow"&&c.get(t-1)[1].type==="listItemPrefix"&&(u=r[1]._tokenizer.events,o=0,o<u.length&&u[o][1].type==="lineEndingBlank"&&(o+=2),o<u.length&&u[o][1].type==="content"))for(;++o<u.length&&u[o][1].type!=="content";)u[o][1].type==="chunkText"&&(u[o][1]._isInFirstContentOfListItem=!0,o++);if(r[0]==="enter")r[1].contentType&&(Object.assign(n,wo(c,t)),t=n[t],l=!0);else if(r[1]._container){for(o=t,a=void 0;o--;)if(i=c.get(o),i[1].type==="lineEnding"||i[1].type==="lineEndingBlank")i[0]==="enter"&&(a&&(c.get(a)[1].type="lineEndingBlank"),i[1].type="lineEnding",a=o);else if(!(i[1].type==="linePrefix"||i[1].type==="listItemIndent"))break;a&&(r[1].end={...c.get(a)[1].start},s=c.slice(a,t),s.unshift(r),c.splice(a,t-a+1,s))}}return ce(e,0,Number.POSITIVE_INFINITY,c.slice(0)),!l}function wo(e,n){const t=e.get(n)[1],r=e.get(n)[2];let a=n-1;const o=[];let i=t._tokenizer;i||(i=r.parser[t.contentType](t.start),t._contentTypeTextTrailing&&(i._contentTypeTextTrailing=!0));const s=i.events,u=[],l={};let c,d,p=-1,h=t,m=0,g=0;const T=[g];for(;h;){for(;e.get(++a)[1]!==h;);o.push(a),h._tokenizer||(c=r.sliceStream(h),h.next||c.push(null),d&&i.defineSkip(h.start),h._isInFirstContentOfListItem&&(i._gfmTasklistFirstContentOfListItem=!0),i.write(c),h._isInFirstContentOfListItem&&(i._gfmTasklistFirstContentOfListItem=void 0)),d=h,h=h.next}for(h=t;++p<s.length;)s[p][0]==="exit"&&s[p-1][0]==="enter"&&s[p][1].type===s[p-1][1].type&&s[p][1].start.line!==s[p][1].end.line&&(g=p+1,T.push(g),h._tokenizer=void 0,h.previous=void 0,h=h.next);for(i.events=[],h?(h._tokenizer=void 0,h.previous=void 0):T.pop(),p=T.length;p--;){const b=s.slice(T[p],T[p+1]),A=o.pop();u.push([A,A+b.length-1]),e.splice(A,2,b)}for(u.reverse(),p=-1;++p<u.length;)l[m+u[p][0]]=m+u[p][1],m+=u[p][1]-u[p][0]-1;return l}const xo={resolve:Ao,tokenize:Eo},To={partial:!0,tokenize:So};function Ao(e){return Hr(e),e}function Eo(e,n){let t;return r;function r(s){return e.enter("content"),t=e.enter("chunkContent",{contentType:"content"}),a(s)}function a(s){return s===null?o(s):C(s)?e.check(To,i,o)(s):(e.consume(s),a)}function o(s){return e.exit("chunkContent"),e.exit("content"),n(s)}function i(s){return e.consume(s),e.exit("chunkContent"),t.next=e.enter("chunkContent",{contentType:"content",previous:t}),t=t.next,a}}function So(e,n,t){const r=this;return a;function a(i){return e.exit("chunkContent"),e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),F(e,o,"linePrefix")}function o(i){if(i===null||C(i))return t(i);const s=r.events[r.events.length-1];return!r.parser.constructs.disable.null.includes("codeIndented")&&s&&s[1].type==="linePrefix"&&s[2].sliceSerialize(s[1],!0).length>=4?n(i):e.interrupt(r.parser.constructs.flow,t,n)(i)}}function Vr(e,n,t,r,a,o,i,s,u){const l=u||Number.POSITIVE_INFINITY;let c=0;return d;function d(b){return b===60?(e.enter(r),e.enter(a),e.enter(o),e.consume(b),e.exit(o),p):b===null||b===32||b===41||sn(b)?t(b):(e.enter(r),e.enter(i),e.enter(s),e.enter("chunkString",{contentType:"string"}),g(b))}function p(b){return b===62?(e.enter(o),e.consume(b),e.exit(o),e.exit(a),e.exit(r),n):(e.enter(s),e.enter("chunkString",{contentType:"string"}),h(b))}function h(b){return b===62?(e.exit("chunkString"),e.exit(s),p(b)):b===null||b===60||C(b)?t(b):(e.consume(b),b===92?m:h)}function m(b){return b===60||b===62||b===92?(e.consume(b),h):h(b)}function g(b){return!c&&(b===null||b===41||H(b))?(e.exit("chunkString"),e.exit(s),e.exit(i),e.exit(r),n(b)):c<l&&b===40?(e.consume(b),c++,g):b===41?(e.consume(b),c--,g):b===null||b===32||b===40||sn(b)?t(b):(e.consume(b),b===92?T:g)}function T(b){return b===40||b===41||b===92?(e.consume(b),g):g(b)}}function Gr(e,n,t,r,a,o){const i=this;let s=0,u;return l;function l(h){return e.enter(r),e.enter(a),e.consume(h),e.exit(a),e.enter(o),c}function c(h){return s>999||h===null||h===91||h===93&&!u||h===94&&!s&&"_hiddenFootnoteSupport"in i.parser.constructs?t(h):h===93?(e.exit(o),e.enter(a),e.consume(h),e.exit(a),e.exit(r),n):C(h)?(e.enter("lineEnding"),e.consume(h),e.exit("lineEnding"),c):(e.enter("chunkString",{contentType:"string"}),d(h))}function d(h){return h===null||h===91||h===93||C(h)||s++>999?(e.exit("chunkString"),c(h)):(e.consume(h),u||(u=!M(h)),h===92?p:d)}function p(h){return h===91||h===92||h===93?(e.consume(h),s++,d):d(h)}}function Wr(e,n,t,r,a,o){let i;return s;function s(p){return p===34||p===39||p===40?(e.enter(r),e.enter(a),e.consume(p),e.exit(a),i=p===40?41:p,u):t(p)}function u(p){return p===i?(e.enter(a),e.consume(p),e.exit(a),e.exit(r),n):(e.enter(o),l(p))}function l(p){return p===i?(e.exit(o),u(i)):p===null?t(p):C(p)?(e.enter("lineEnding"),e.consume(p),e.exit("lineEnding"),F(e,l,"linePrefix")):(e.enter("chunkString",{contentType:"string"}),c(p))}function c(p){return p===i||p===null||C(p)?(e.exit("chunkString"),l(p)):(e.consume(p),p===92?d:c)}function d(p){return p===i||p===92?(e.consume(p),c):c(p)}}function Ge(e,n){let t;return r;function r(a){return C(a)?(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),t=!0,r):M(a)?F(e,r,t?"linePrefix":"lineSuffix")(a):n(a)}}const Io={name:"definition",tokenize:Po},_o={partial:!0,tokenize:Co};function Po(e,n,t){const r=this;let a;return o;function o(h){return e.enter("definition"),i(h)}function i(h){return Gr.call(r,e,s,t,"definitionLabel","definitionLabelMarker","definitionLabelString")(h)}function s(h){return a=de(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)),h===58?(e.enter("definitionMarker"),e.consume(h),e.exit("definitionMarker"),u):t(h)}function u(h){return H(h)?Ge(e,l)(h):l(h)}function l(h){return Vr(e,c,t,"definitionDestination","definitionDestinationLiteral","definitionDestinationLiteralMarker","definitionDestinationRaw","definitionDestinationString")(h)}function c(h){return e.attempt(_o,d,d)(h)}function d(h){return M(h)?F(e,p,"whitespace")(h):p(h)}function p(h){return h===null||C(h)?(e.exit("definition"),r.parser.defined.push(a),n(h)):t(h)}}function Co(e,n,t){return r;function r(s){return H(s)?Ge(e,a)(s):t(s)}function a(s){return Wr(e,o,t,"definitionTitle","definitionTitleMarker","definitionTitleString")(s)}function o(s){return M(s)?F(e,i,"whitespace")(s):i(s)}function i(s){return s===null||C(s)?n(s):t(s)}}const Ro={name:"hardBreakEscape",tokenize:Oo};function Oo(e,n,t){return r;function r(o){return e.enter("hardBreakEscape"),e.consume(o),a}function a(o){return C(o)?(e.exit("hardBreakEscape"),n(o)):t(o)}}const Do={name:"headingAtx",resolve:Lo,tokenize:No};function Lo(e,n){let t=e.length-2,r=3;if(e[r][1].type==="whitespace"&&(r+=2),t-2>r&&e[t][1].type==="whitespace"&&(t-=2),e[t][1].type==="atxHeadingSequence"&&(r===t-1||t-4>r&&e[t-2][1].type==="whitespace")&&(t-=r+1===t?2:4),t>r){const a={type:"atxHeadingText",start:e[r][1].start,end:e[t][1].end},o={type:"chunkText",start:e[r][1].start,end:e[t][1].end,contentType:"text"};ce(e,r,t-r+1,[["enter",a,n],["enter",o,n],["exit",o,n],["exit",a,n]])}return e}function No(e,n,t){let r=0;return a;function a(c){return e.enter("atxHeading"),o(c)}function o(c){return e.enter("atxHeadingSequence"),i(c)}function i(c){return c===35&&r++<6?(e.consume(c),i):c===null||H(c)?(e.exit("atxHeadingSequence"),s(c)):t(c)}function s(c){return c===35?(e.enter("atxHeadingSequence"),u(c)):c===null||C(c)?(e.exit("atxHeading"),n(c)):M(c)?F(e,s,"whitespace")(c):(e.enter("atxHeadingText"),l(c))}function u(c){return c===35?(e.consume(c),u):(e.exit("atxHeadingSequence"),s(c))}function l(c){return c===null||c===35||H(c)?(e.exit("atxHeadingText"),s(c)):(e.consume(c),l)}}const Kr=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],Kn=["pre","script","style","textarea"],qo={concrete:!0,name:"htmlFlow",resolveTo:jo,tokenize:Uo},Mo={partial:!0,tokenize:Fo};function jo(e){let n=e.length;for(;n--&&!(e[n][0]==="enter"&&e[n][1].type==="htmlFlow"););return n>1&&e[n-2][1].type==="linePrefix"&&(e[n][1].start=e[n-2][1].start,e[n+1][1].start=e[n-2][1].start,e.splice(n-2,2)),e}function Uo(e,n,t){const r=this;let a,o,i,s,u;return l;function l(y){return c(y)}function c(y){return e.enter("htmlFlow"),e.enter("htmlFlowData"),e.consume(y),d}function d(y){return y===33?(e.consume(y),p):y===47?(e.consume(y),o=!0,g):y===63?(e.consume(y),a=3,r.interrupt?n:f):X(y)?(e.consume(y),i=String.fromCharCode(y),T):t(y)}function p(y){return y===45?(e.consume(y),a=2,h):y===91?(e.consume(y),a=5,s=0,m):X(y)?(e.consume(y),a=4,r.interrupt?n:f):t(y)}function h(y){return y===45?(e.consume(y),r.interrupt?n:f):t(y)}function m(y){const le="CDATA[";return y===le.charCodeAt(s++)?(e.consume(y),s===le.length?r.interrupt?n:R:m):t(y)}function g(y){return X(y)?(e.consume(y),i=String.fromCharCode(y),T):t(y)}function T(y){if(y===null||y===47||y===62||H(y)){const le=y===47,_e=i.toLowerCase();return!le&&!o&&Kn.includes(_e)?(a=1,r.interrupt?n(y):R(y)):Kr.includes(i.toLowerCase())?(a=6,le?(e.consume(y),b):r.interrupt?n(y):R(y)):(a=7,r.interrupt&&!r.parser.lazy[r.now().line]?t(y):o?A(y):k(y))}return y===45||Q(y)?(e.consume(y),i+=String.fromCharCode(y),T):t(y)}function b(y){return y===62?(e.consume(y),r.interrupt?n:R):t(y)}function A(y){return M(y)?(e.consume(y),A):v(y)}function k(y){return y===47?(e.consume(y),v):y===58||y===95||X(y)?(e.consume(y),_):M(y)?(e.consume(y),k):v(y)}function _(y){return y===45||y===46||y===58||y===95||Q(y)?(e.consume(y),_):N(y)}function N(y){return y===61?(e.consume(y),x):M(y)?(e.consume(y),N):k(y)}function x(y){return y===null||y===60||y===61||y===62||y===96?t(y):y===34||y===39?(e.consume(y),u=y,O):M(y)?(e.consume(y),x):j(y)}function O(y){return y===u?(e.consume(y),u=null,W):y===null||C(y)?t(y):(e.consume(y),O)}function j(y){return y===null||y===34||y===39||y===47||y===60||y===61||y===62||y===96||H(y)?N(y):(e.consume(y),j)}function W(y){return y===47||y===62||M(y)?k(y):t(y)}function v(y){return y===62?(e.consume(y),I):t(y)}function I(y){return y===null||C(y)?R(y):M(y)?(e.consume(y),I):t(y)}function R(y){return y===45&&a===2?(e.consume(y),J):y===60&&a===1?(e.consume(y),$):y===62&&a===4?(e.consume(y),se):y===63&&a===3?(e.consume(y),f):y===93&&a===5?(e.consume(y),fe):C(y)&&(a===6||a===7)?(e.exit("htmlFlowData"),e.check(Mo,ye,z)(y)):y===null||C(y)?(e.exit("htmlFlowData"),z(y)):(e.consume(y),R)}function z(y){return e.check(Wn,G,ye)(y)}function G(y){return e.enter("lineEnding"),e.consume(y),e.exit("lineEnding"),U}function U(y){return y===null||C(y)?z(y):(e.enter("htmlFlowData"),R(y))}function J(y){return y===45?(e.consume(y),f):R(y)}function $(y){return y===47?(e.consume(y),i="",oe):R(y)}function oe(y){if(y===62){const le=i.toLowerCase();return Kn.includes(le)?(e.consume(y),se):R(y)}return X(y)&&i.length<8?(e.consume(y),i+=String.fromCharCode(y),oe):R(y)}function fe(y){return y===93?(e.consume(y),f):R(y)}function f(y){return y===62?(e.consume(y),se):y===45&&a===2?(e.consume(y),f):R(y)}function se(y){return y===null||C(y)?(e.exit("htmlFlowData"),ye(y)):(e.consume(y),se)}function ye(y){return e.exit("htmlFlow"),n(y)}}function Fo(e,n,t){return r;function r(a){return e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),e.attempt(Qe,n,t)}}const zo={name:"htmlText",tokenize:Bo};function Bo(e,n,t){const r=this;let a,o,i;return s;function s(f){return e.enter("htmlText"),e.enter("htmlTextData"),e.consume(f),u}function u(f){return f===33?(e.consume(f),l):f===47?(e.consume(f),N):f===63?(e.consume(f),k):X(f)?(e.consume(f),j):t(f)}function l(f){return f===45?(e.consume(f),c):f===91?(e.consume(f),o=0,m):X(f)?(e.consume(f),A):t(f)}function c(f){return f===45?(e.consume(f),h):t(f)}function d(f){return f===null?t(f):f===45?(e.consume(f),p):C(f)?(i=d,$(f)):(e.consume(f),d)}function p(f){return f===45?(e.consume(f),h):d(f)}function h(f){return f===62?J(f):f===45?p(f):d(f)}function m(f){const se="CDATA[";return f===se.charCodeAt(o++)?(e.consume(f),o===se.length?g:m):t(f)}function g(f){return f===null?t(f):f===93?(e.consume(f),T):C(f)?(i=g,$(f)):(e.consume(f),g)}function T(f){return f===93?(e.consume(f),b):g(f)}function b(f){return f===62?J(f):f===93?(e.consume(f),b):g(f)}function A(f){return f===null||f===62?J(f):C(f)?(i=A,$(f)):(e.consume(f),A)}function k(f){return f===null?t(f):f===63?(e.consume(f),_):C(f)?(i=k,$(f)):(e.consume(f),k)}function _(f){return f===62?J(f):k(f)}function N(f){return X(f)?(e.consume(f),x):t(f)}function x(f){return f===45||Q(f)?(e.consume(f),x):O(f)}function O(f){return C(f)?(i=O,$(f)):M(f)?(e.consume(f),O):J(f)}function j(f){return f===45||Q(f)?(e.consume(f),j):f===47||f===62||H(f)?W(f):t(f)}function W(f){return f===47?(e.consume(f),J):f===58||f===95||X(f)?(e.consume(f),v):C(f)?(i=W,$(f)):M(f)?(e.consume(f),W):J(f)}function v(f){return f===45||f===46||f===58||f===95||Q(f)?(e.consume(f),v):I(f)}function I(f){return f===61?(e.consume(f),R):C(f)?(i=I,$(f)):M(f)?(e.consume(f),I):W(f)}function R(f){return f===null||f===60||f===61||f===62||f===96?t(f):f===34||f===39?(e.consume(f),a=f,z):C(f)?(i=R,$(f)):M(f)?(e.consume(f),R):(e.consume(f),G)}function z(f){return f===a?(e.consume(f),a=void 0,U):f===null?t(f):C(f)?(i=z,$(f)):(e.consume(f),z)}function G(f){return f===null||f===34||f===39||f===60||f===61||f===96?t(f):f===47||f===62||H(f)?W(f):(e.consume(f),G)}function U(f){return f===47||f===62||H(f)?W(f):t(f)}function J(f){return f===62?(e.consume(f),e.exit("htmlTextData"),e.exit("htmlText"),n):t(f)}function $(f){return e.exit("htmlTextData"),e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),oe}function oe(f){return M(f)?F(e,fe,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(f):fe(f)}function fe(f){return e.enter("htmlTextData"),i(f)}}const dt={name:"labelEnd",resolveAll:Wo,resolveTo:Ko,tokenize:Yo},Ho={tokenize:$o},Vo={tokenize:Xo},Go={tokenize:Qo};function Wo(e){let n=-1;const t=[];for(;++n<e.length;){const r=e[n][1];if(t.push(e[n]),r.type==="labelImage"||r.type==="labelLink"||r.type==="labelEnd"){const a=r.type==="labelImage"?4:2;r.type="data",n+=a}}return e.length!==t.length&&ce(e,0,e.length,t),e}function Ko(e,n){let t=e.length,r=0,a,o,i;for(;t--;){const c=e[t][1];if(a){if(c.type==="link"||c.type==="labelLink"&&c._inactive)break;e[t][0]==="enter"&&c.type==="labelLink"&&(c._inactive=!0)}else if(o){if(e[t][0]==="enter"&&(c.type==="labelImage"||c.type==="labelLink")&&!c._balanced&&(a=t,c.type!=="labelLink")){r=2;break}}else c.type==="labelEnd"&&(o=t)}const s={type:e[a][1].type==="labelLink"?"link":"image",start:{...e[a][1].start},end:{...e[e.length-1][1].end}},u={type:"label",start:{...e[a][1].start},end:{...e[o][1].end}},l={type:"labelText",start:{...e[a+r+2][1].end},end:{...e[o-2][1].start}};return i=[["enter",s,n],["enter",u,n]],i=ae(i,e.slice(a+1,a+r+3)),i=ae(i,[["enter",l,n]]),i=ae(i,fn(n.parser.constructs.insideSpan.null,e.slice(a+r+4,o-3),n)),i=ae(i,[["exit",l,n],e[o-2],e[o-1],["exit",u,n]]),i=ae(i,e.slice(o+1)),i=ae(i,[["exit",s,n]]),ce(e,a,e.length,i),e}function Yo(e,n,t){const r=this,a=r._labelStarts;let o,i;if(a){for(;a.length>0&&a[a.length-1]._balanced;)a.pop();o=a[a.length-1]}return s;function s(p){return o?o._inactive?d(p):(i=r.parser.defined.includes(de(r.sliceSerialize({start:o.end,end:r.now()}))),e.enter("labelEnd"),e.enter("labelMarker"),e.consume(p),e.exit("labelMarker"),e.exit("labelEnd"),u):t(p)}function u(p){return p===40?e.attempt(Ho,c,i?c:d)(p):p===91?e.attempt(Vo,c,i?l:d)(p):i?c(p):d(p)}function l(p){return e.attempt(Go,c,d)(p)}function c(p){return a.pop(),n(p)}function d(p){return o._balanced=!0,t(p)}}function $o(e,n,t){return r;function r(d){return e.enter("resource"),e.enter("resourceMarker"),e.consume(d),e.exit("resourceMarker"),a}function a(d){return H(d)?Ge(e,o)(d):o(d)}function o(d){return d===41?c(d):Vr(e,i,s,"resourceDestination","resourceDestinationLiteral","resourceDestinationLiteralMarker","resourceDestinationRaw","resourceDestinationString",32)(d)}function i(d){return H(d)?Ge(e,u)(d):c(d)}function s(d){return t(d)}function u(d){return d===34||d===39||d===40?Wr(e,l,t,"resourceTitle","resourceTitleMarker","resourceTitleString")(d):c(d)}function l(d){return H(d)?Ge(e,c)(d):c(d)}function c(d){return d===41?(e.enter("resourceMarker"),e.consume(d),e.exit("resourceMarker"),e.exit("resource"),n):t(d)}}function Xo(e,n,t){const r=this;return a;function a(s){return Gr.call(r,e,o,i,"reference","referenceMarker","referenceString")(s)}function o(s){return r.parser.defined.includes(de(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)))?n(s):t(s)}function i(s){return t(s)}}function Qo(e,n,t){return r;function r(o){return e.enter("reference"),e.enter("referenceMarker"),e.consume(o),e.exit("referenceMarker"),a}function a(o){return o===93?(e.enter("referenceMarker"),e.consume(o),e.exit("referenceMarker"),e.exit("reference"),n):t(o)}}const Jo={name:"labelStartImage",resolveAll:dt.resolveAll,tokenize:Zo};function Zo(e,n,t){const r=this;let a;return o;function o(u){return e.enter("labelImage"),e.enter("labelImageMarker"),e.consume(u),e.exit("labelImageMarker"),i}function i(u){return u===91?(e.enter("labelMarker"),e.consume(u),e.exit("labelMarker"),a=e.exit("labelImage"),s):t(u)}function s(u){return u===94&&"_hiddenFootnoteSupport"in r.parser.constructs?t(u):(r._labelStarts=r._labelStarts||[],r._labelStarts.push(a),n(u))}}const es={name:"labelStartLink",resolveAll:dt.resolveAll,tokenize:ns};function ns(e,n,t){const r=this;let a;return o;function o(s){return e.enter("labelLink"),e.enter("labelMarker"),e.consume(s),e.exit("labelMarker"),a=e.exit("labelLink"),i}function i(s){return s===94&&"_hiddenFootnoteSupport"in r.parser.constructs?t(s):(r._labelStarts=r._labelStarts||[],r._labelStarts.push(a),n(s))}}const In={name:"lineEnding",tokenize:ts};function ts(e,n){return t;function t(r){return e.enter("lineEnding"),e.consume(r),e.exit("lineEnding"),F(e,n,"linePrefix")}}const on={name:"thematicBreak",tokenize:rs};function rs(e,n,t){let r=0,a;return o;function o(l){return e.enter("thematicBreak"),i(l)}function i(l){return a=l,s(l)}function s(l){return l===a?(e.enter("thematicBreakSequence"),u(l)):r>=3&&(l===null||C(l))?(e.exit("thematicBreak"),n(l)):t(l)}function u(l){return l===a?(e.consume(l),r++,u):(e.exit("thematicBreakSequence"),M(l)?F(e,s,"whitespace")(l):s(l))}}const ne={continuation:{tokenize:ss},exit:us,name:"list",tokenize:os},is={partial:!0,tokenize:cs},as={partial:!0,tokenize:ls};function os(e,n,t){const r=this,a=r.events[r.events.length-1];let o=a&&a[1].type==="linePrefix"?a[2].sliceSerialize(a[1],!0).length:0,i=0;return s;function s(h){const m=r.containerState.type||(h===42||h===43||h===45?"listUnordered":"listOrdered");if(m==="listUnordered"?!r.containerState.marker||h===r.containerState.marker:Vn(h)){if(r.containerState.type||(r.containerState.type=m,e.enter(m,{_container:!0})),m==="listUnordered")return e.enter("listItemPrefix"),h===42||h===45?e.check(on,t,l)(h):l(h);if(!r.interrupt||h===49)return e.enter("listItemPrefix"),e.enter("listItemValue"),u(h)}return t(h)}function u(h){return Vn(h)&&++i<10?(e.consume(h),u):(!r.interrupt||i<2)&&(r.containerState.marker?h===r.containerState.marker:h===41||h===46)?(e.exit("listItemValue"),l(h)):t(h)}function l(h){return e.enter("listItemMarker"),e.consume(h),e.exit("listItemMarker"),r.containerState.marker=r.containerState.marker||h,e.check(Qe,r.interrupt?t:c,e.attempt(is,p,d))}function c(h){return r.containerState.initialBlankLine=!0,o++,p(h)}function d(h){return M(h)?(e.enter("listItemPrefixWhitespace"),e.consume(h),e.exit("listItemPrefixWhitespace"),p):t(h)}function p(h){return r.containerState.size=o+r.sliceSerialize(e.exit("listItemPrefix"),!0).length,n(h)}}function ss(e,n,t){const r=this;return r.containerState._closeFlow=void 0,e.check(Qe,a,o);function a(s){return r.containerState.furtherBlankLines=r.containerState.furtherBlankLines||r.containerState.initialBlankLine,F(e,n,"listItemIndent",r.containerState.size+1)(s)}function o(s){return r.containerState.furtherBlankLines||!M(s)?(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,i(s)):(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,e.attempt(as,n,i)(s))}function i(s){return r.containerState._closeFlow=!0,r.interrupt=void 0,F(e,e.attempt(ne,n,t),"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(s)}}function ls(e,n,t){const r=this;return F(e,a,"listItemIndent",r.containerState.size+1);function a(o){const i=r.events[r.events.length-1];return i&&i[1].type==="listItemIndent"&&i[2].sliceSerialize(i[1],!0).length===r.containerState.size?n(o):t(o)}}function us(e){e.exit(this.containerState.type)}function cs(e,n,t){const r=this;return F(e,a,"listItemPrefixWhitespace",r.parser.constructs.disable.null.includes("codeIndented")?void 0:5);function a(o){const i=r.events[r.events.length-1];return!M(o)&&i&&i[1].type==="listItemPrefixWhitespace"?n(o):t(o)}}const Kt={name:"setextUnderline",resolveTo:ds,tokenize:hs};function ds(e,n){const t=new ln;let r=e.length,a,o,i;for(;r--;)if(e[r][0]==="enter"){if(e[r][1].type==="content"){a=r;break}e[r][1].type==="paragraph"&&(o=r)}else e[r][1].type==="content"&&t.add(r,1,[]),!i&&e[r][1].type==="definition"&&(i=r);const s={type:"setextHeading",start:{...e[a][1].start},end:{...e[e.length-1][1].end}};return e[o][1].type="setextHeadingText",i?(t.add(o,0,[["enter",s,n]]),t.add(i+1,0,[["exit",e[a][1],n]]),e[a][1].end={...e[i][1].end}):e[a][1]=s,t.add(e.length,0,[["exit",s,n]]),t.consume(e),e}function hs(e,n,t){const r=this;let a;return o;function o(l){let c=r.events.length,d;for(;c--;)if(r.events[c][1].type!=="lineEnding"&&r.events[c][1].type!=="linePrefix"&&r.events[c][1].type!=="content"){d=r.events[c][1].type==="paragraph";break}return!r.parser.lazy[r.now().line]&&(r.interrupt||d)?(e.enter("setextHeadingLine"),a=l,i(l)):t(l)}function i(l){return e.enter("setextHeadingLineSequence"),s(l)}function s(l){return l===a?(e.consume(l),s):(e.exit("setextHeadingLineSequence"),M(l)?F(e,u,"lineSuffix")(l):u(l))}function u(l){return l===null||C(l)?(e.exit("setextHeadingLine"),n(l)):t(l)}}const ps={tokenize:ms};function ms(e){const n=this,t=e.attempt(Qe,r,e.attempt(this.parser.constructs.flowInitial,a,F(e,e.attempt(this.parser.constructs.flow,a,e.attempt(xo,a)),"linePrefix")));return t;function r(o){if(o===null){e.consume(o);return}return e.enter("lineEndingBlank"),e.consume(o),e.exit("lineEndingBlank"),n.currentConstruct=void 0,t}function a(o){if(o===null){e.consume(o);return}return e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),n.currentConstruct=void 0,t}}const fs={resolveAll:$r()},ys=Yr("string"),gs=Yr("text");function Yr(e){return{resolveAll:$r(e==="text"?bs:void 0),tokenize:n};function n(t){const r=this,a=this.parser.constructs[e],o=t.attempt(a,i,s);return i;function i(c){return l(c)?o(c):s(c)}function s(c){if(c===null){t.consume(c);return}return t.enter("data"),t.consume(c),u}function u(c){return l(c)?(t.exit("data"),o(c)):(t.consume(c),u)}function l(c){if(c===null)return!0;const d=a[c];let p=-1;if(d)for(;++p<d.length;){const h=d[p];if(!h.previous||h.previous.call(r,r.previous))return!0}return!1}}}function $r(e){return n;function n(t,r){let a=-1,o;for(;++a<=t.length;)o===void 0?t[a]&&t[a][1].type==="data"&&(o=a,a++):(!t[a]||t[a][1].type!=="data")&&(a!==o+2&&(t[o][1].end=t[a-1][1].end,t.splice(o+2,a-o-2),a=o+2),o=void 0);return e?e(t,r):t}}function bs(e,n){const t=new ln;let r=0;for(;++r<=e.length;)if((r===e.length||e[r][1].type==="lineEnding")&&e[r-1][1].type==="data"){const a=e[r-1][1],o=n.sliceStream(a);let i=o.length,s=-1,u=0,l;for(;i--;){const c=o[i];if(typeof c=="string"){for(s=c.length;c.charCodeAt(s-1)===32;)u++,s--;if(s)break;s=-1}else if(c===-2)l=!0,u++;else if(c!==-1){i++;break}}if(n._contentTypeTextTrailing&&r===e.length&&(u=0),u){const c={type:r===e.length||l||u<2?"lineSuffix":"hardBreakTrailing",start:{_bufferIndex:i?s:a.start._bufferIndex+s,_index:a.start._index+i,line:a.end.line,column:a.end.column-u,offset:a.end.offset-u},end:{...a.end}};a.end={...c.start},a.start.offset===a.end.offset?Object.assign(a,c):t.add(r,0,[["enter",c,n],["exit",c,n]])}r++}return t.consume(e),e}const ks={42:ne,43:ne,45:ne,48:ne,49:ne,50:ne,51:ne,52:ne,53:ne,54:ne,55:ne,56:ne,57:ne,62:Fr},vs={91:Io},ws={[-2]:Sn,[-1]:Sn,32:Sn},xs={35:Do,42:on,45:[Kt,on],60:qo,61:Kt,95:on,96:Wt,126:Wt},Ts={38:Br,92:zr},As={[-5]:In,[-4]:In,[-3]:In,33:Jo,38:Br,42:Gn,60:[to,zo],91:es,92:[Ro,zr],93:dt,95:Gn,96:yo},Es={null:[Gn,fs]},Ss={null:[42,95]},Is={null:[]},_s=Object.freeze(Object.defineProperty({__proto__:null,attentionMarkers:Ss,contentInitial:vs,disable:Is,document:ks,flow:xs,flowInitial:ws,insideSpan:Es,string:Ts,text:As},Symbol.toStringTag,{value:"Module"}));function Ps(e,n,t){let r={_bufferIndex:-1,_index:0,line:t&&t.line||1,column:t&&t.column||1,offset:t&&t.offset||0};const a={},o=[];let i=[],s=[];const u={attempt:O(N),check:O(x),consume:A,enter:k,exit:_,interrupt:O(x,{interrupt:!0})},l={code:null,containerState:{},defineSkip:g,events:[],now:m,parser:e,previous:null,sliceSerialize:p,sliceStream:h,write:d};let c=n.tokenize.call(l,u);return n.resolveAll&&o.push(n),l;function d(I){return i=ae(i,I),T(),i[i.length-1]!==null?[]:(j(n,0),l.events=fn(o,l.events,l),l.events)}function p(I,R){return Rs(h(I),R)}function h(I){return Cs(i,I)}function m(){const{_bufferIndex:I,_index:R,line:z,column:G,offset:U}=r;return{_bufferIndex:I,_index:R,line:z,column:G,offset:U}}function g(I){a[I.line]=I.column,v()}function T(){for(;r._index<i.length;){const I=i[r._index];if(typeof I=="string"){const R=r._index;for(r._bufferIndex<0&&(r._bufferIndex=0);r._index===R&&r._bufferIndex<I.length;)b(I.charCodeAt(r._bufferIndex))}else b(I)}}function b(I){c=c(I)}function A(I){C(I)?(r.line++,r.column=1,r.offset+=I===-3?2:1,v()):I!==-1&&(r.column++,r.offset++),r._bufferIndex<0?r._index++:(r._bufferIndex++,r._bufferIndex===i[r._index].length&&(r._bufferIndex=-1,r._index++)),l.previous=I}function k(I,R){const z=R||{};return z.type=I,z.start=m(),l.events.push(["enter",z,l]),s.push(z),z}function _(I){const R=s.pop();return R.end=m(),l.events.push(["exit",R,l]),R}function N(I,R){j(I,R.from)}function x(I,R){R.restore()}function O(I,R){return z;function z(G,U,J){let $,oe,fe,f;return Array.isArray(G)?ye(G):"tokenize"in G?ye([G]):se(G);function se(Y){return Me;function Me(ke){const Pe=ke!==null&&Y[ke],Ce=ke!==null&&Y.null,xn=[...Array.isArray(Pe)?Pe:Pe?[Pe]:[],...Array.isArray(Ce)?Ce:Ce?[Ce]:[]];return ye(xn)(ke)}}function ye(Y){return $=Y,oe=0,Y.length===0?J:y(Y[oe])}function y(Y){return Me;function Me(ke){return f=W(),fe=Y,Y.partial||(l.currentConstruct=Y),Y.name&&l.parser.constructs.disable.null.includes(Y.name)?_e():Y.tokenize.call(R?Object.assign(Object.create(l),R):l,u,le,_e)(ke)}}function le(Y){return I(fe,f),U}function _e(Y){return f.restore(),++oe<$.length?y($[oe]):J}}}function j(I,R){I.resolveAll&&!o.includes(I)&&o.push(I),I.resolve&&ce(l.events,R,l.events.length-R,I.resolve(l.events.slice(R),l)),I.resolveTo&&(l.events=I.resolveTo(l.events,l))}function W(){const I=m(),R=l.previous,z=l.currentConstruct,G=l.events.length,U=Array.from(s);return{from:G,restore:J};function J(){r=I,l.previous=R,l.currentConstruct=z,l.events.length=G,s=U,v()}}function v(){r.line in a&&r.column<2&&(r.column=a[r.line],r.offset+=a[r.line]-1)}}function Cs(e,n){const t=n.start._index,r=n.start._bufferIndex,a=n.end._index,o=n.end._bufferIndex;let i;if(t===a)i=[e[t].slice(r,o)];else{if(i=e.slice(t,a),r>-1){const s=i[0];typeof s=="string"?i[0]=s.slice(r):i.shift()}o>0&&i.push(e[a].slice(0,o))}return i}function Rs(e,n){let t=-1;const r=[];let a;for(;++t<e.length;){const o=e[t];let i;if(typeof o=="string")i=o;else switch(o){case-5:{i="\r";break}case-4:{i=`
`;break}case-3:{i=`\r
`;break}case-2:{i=n?" ":"	";break}case-1:{if(!n&&a)continue;i=" ";break}default:i=String.fromCharCode(o)}a=o===-2,r.push(i)}return r.join("")}function Os(e){const r={constructs:qr([_s,...(e||{}).extensions||[]]),content:a($a),defined:[],document:a(Qa),flow:a(ps),lazy:{},string:a(ys),text:a(gs)};return r;function a(o){return i;function i(s){return Ps(r,o,s)}}}function Ds(e){for(;!Hr(e););return e}const Yt=/[\0\t\n\r]/g;function Ls(){let e=1,n="",t=!0,r;return a;function a(o,i,s){o=n+(typeof o=="string"?o.toString():new TextDecoder(i||void 0).decode(o));const u=[];let l=0;for(n="",t&&(o.charCodeAt(0)===65279&&l++,t=void 0);l<o.length;){Yt.lastIndex=l;const c=Yt.exec(o),d=c&&c.index!==void 0?c.index:o.length,p=o.charCodeAt(d);if(!c){n=o.slice(l);break}if(p===10&&l===d&&r)u.push(-3),r=void 0;else switch(r&&(u.push(-5),r=void 0),l<d&&(u.push(o.slice(l,d)),e+=d-l),p){case 0:{u.push(65533),e++;break}case 9:{const h=Math.ceil(e/4)*4;for(u.push(-2);e++<h;)u.push(-1);break}case 10:{u.push(-4),e=1;break}default:r=!0,e=1}l=d+1}return s&&(r&&u.push(-5),n&&u.push(n),u.push(null)),u}}const Ns=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function qs(e){return e.replace(Ns,Ms)}function Ms(e,n,t){if(n)return n;if(t.charCodeAt(0)===35){const a=t.charCodeAt(1),o=a===120||a===88;return Mr(t.slice(o?2:1),o?16:10)}return ct(t)||e}const Xr={}.hasOwnProperty;function js(e,n,t){return n&&typeof n=="object"&&(t=n,n=void 0),Us(t)(Ds(Os(t).document().write(Ls()(e,n,!0))))}function Us(e){const n={afterExit:[],beforeEnter:[],transforms:[],canContainEols:["emphasis","fragment","heading","paragraph","strong"],enter:{autolink:i(_t),autolinkProtocol:v,autolinkEmail:v,atxHeading:i(Et),blockQuote:i(xn),characterEscape:v,characterReference:v,codeFenced:i(At),codeFencedFenceInfo:s,codeFencedFenceMeta:s,codeIndented:i(At,s),codeText:i(Ri,s),codeTextData:v,data:v,codeFlowValue:v,definition:i(Oi),definitionDestinationString:s,definitionLabelString:s,definitionTitleString:s,emphasis:i(Di),hardBreakEscape:i(St),hardBreakTrailing:i(St),htmlFlow:i(It,s),htmlFlowData:v,htmlText:i(It,s),htmlTextData:v,image:i(Li),label:s,link:i(_t),listItem:i(Ni),listItemValue:h,listOrdered:i(Pt,p),listUnordered:i(Pt),paragraph:i(qi),reference:le,referenceString:s,resourceDestinationString:s,resourceTitleString:s,setextHeading:i(Et),strong:i(Mi),thematicBreak:i(Ui)},exit:{atxHeading:l(),atxHeadingSequence:x,autolink:l(),autolinkEmail:Ce,autolinkProtocol:Pe,blockQuote:l(),characterEscapeValue:I,characterReferenceMarkerHexadecimal:Y,characterReferenceMarkerNumeric:Y,characterReferenceValue:Me,characterReference:ke,codeFenced:l(b),codeFencedFence:T,codeFencedFenceInfo:m,codeFencedFenceMeta:g,codeFlowValue:I,codeIndented:l(A),codeText:l(J),codeTextData:I,data:I,definition:l(),definitionDestinationString:N,definitionLabelString:k,definitionTitleString:_,emphasis:l(),hardBreakEscape:l(z),hardBreakTrailing:l(z),htmlFlow:l(G),htmlFlowData:I,htmlText:l(U),htmlTextData:I,image:l(oe),label:f,labelText:fe,lineEnding:R,link:l($),listItem:l(),listOrdered:l(),listUnordered:l(),paragraph:l(),referenceString:_e,resourceDestinationString:se,resourceTitleString:ye,resource:y,setextHeading:l(W),setextHeadingLineSequence:j,setextHeadingText:O,strong:l(),thematicBreak:l()}};Qr(n,(e||{}).mdastExtensions||[]);const t={};return r;function r(w){let S={type:"root",children:[],position:void 0};const L={stack:[S],tokenStack:[],config:n,enter:u,exit:c,buffer:s,resume:d,data:t},q=[],Z=[];let V=-1;for(;++V<w.length;)if(Z.push(w[V]),w[V][1].type==="listOrdered"||w[V][1].type==="listUnordered")if(w[V][0]==="enter")q.push(Z.length-1);else{const ee=q.pop();o(Z,ee)}for(w=Z,V=-1;++V<w.length;){const ee=n[w[V][0]];w[V][0]==="enter"&&n.beforeEnter.length>0&&a(n.beforeEnter,{...L,sliceSerialize:w[V][2].sliceSerialize},w[V][1]),Xr.call(ee,w[V][1].type)&&ee[w[V][1].type].call({...L,sliceSerialize:w[V][2].sliceSerialize},w[V][1]),w[V][0]==="exit"&&n.afterExit.length>0&&a(n.afterExit,{...L,sliceSerialize:w[V][2].sliceSerialize},w[V][1])}if(L.tokenStack.length>0){const ee=L.tokenStack[L.tokenStack.length-1];(ee[1]||$t).call(L,void 0,ee[0])}for(S.position={start:ve(w.length>0?w[0][1].start:{line:1,column:1,offset:0}),end:ve(w.length>0?w[w.length-2][1].end:{line:1,column:1,offset:0})},V=-1;++V<n.transforms.length;)S=n.transforms[V](S)||S;return S}function a(w,S,L){let q=-1;for(;++q<w.length;)w[q].call(S,L)}function o(w,S){const L=w.length-1;let q=S-1,Z=-1,V=!1,ee,he,je,Ue;const Fe=[];for(;++q<=L;){const re=w[q];switch(re[1].type){case"listUnordered":case"listOrdered":case"blockQuote":{re[0]==="enter"?Z++:Z--,Ue=void 0;break}case"lineEndingBlank":{re[0]==="enter"&&(ee&&!Ue&&!Z&&!je&&(je=q),Ue=void 0);break}case"linePrefix":case"listItemValue":case"listItemMarker":case"listItemPrefix":case"listItemPrefixWhitespace":break;default:Ue=void 0}if(!Z&&re[0]==="enter"&&re[1].type==="listItemPrefix"||Z===-1&&re[0]==="exit"&&(re[1].type==="listUnordered"||re[1].type==="listOrdered")){if(ee){let Re=q;for(he=void 0;Re--;){const ge=w[Re];if(ge[1].type==="lineEnding"||ge[1].type==="lineEndingBlank"){if(ge[0]==="exit")continue;he&&(w[he][1].type="lineEndingBlank",V=!0),ge[1].type="lineEnding",he=Re}else if(!(ge[1].type==="linePrefix"||ge[1].type==="blockQuotePrefix"||ge[1].type==="blockQuotePrefixWhitespace"||ge[1].type==="blockQuoteMarker"||ge[1].type==="listItemIndent"))break}je&&(!he||je<he)&&(ee._spread=!0),ee.end=Object.assign({},he?w[he][1].start:re[1].end),Fe.push({at:he||q,event:["exit",ee,re[2]]})}if(re[1].type==="listItemPrefix"){const Re={type:"listItem",_spread:!1,start:Object.assign({},re[1].start),end:void 0};ee=Re,Fe.push({at:q,event:["enter",Re,re[2]]}),je=void 0,Ue=!0}}}const Ct=w.splice(S);let Tn=0;for(q=-1;++q<Ct.length;){for(;Tn<Fe.length&&Fe[Tn].at===S+q;)w.push(Fe[Tn++].event);w.push(Ct[q])}w[S][1]._spread=V}function i(w,S){return L;function L(q){u.call(this,w(q),q),S&&S.call(this,q)}}function s(){this.stack.push({type:"fragment",children:[]})}function u(w,S,L){this.stack[this.stack.length-1].children.push(w),this.stack.push(w),this.tokenStack.push([S,L||void 0]),w.position={start:ve(S.start),end:void 0}}function l(w){return S;function S(L){w&&w.call(this,L),c.call(this,L)}}function c(w,S){const L=this.stack.pop(),q=this.tokenStack.pop();if(!q)throw new Error("Cannot close `"+w.type+"` ("+Ve({start:w.start,end:w.end})+"): it’s not open");q[0].type!==w.type&&(S?S.call(this,w,q[0]):(q[1]||$t).call(this,w,q[0])),L.position.end=ve(w.end)}function d(){return mn(this.stack.pop())}function p(){this.data.expectingFirstListItemValue=!0}function h(w){if(this.data.expectingFirstListItemValue){const S=this.stack[this.stack.length-2];S.start=Number.parseInt(this.sliceSerialize(w),10),this.data.expectingFirstListItemValue=void 0}}function m(){const w=this.resume(),S=this.stack[this.stack.length-1];S.lang=w}function g(){const w=this.resume(),S=this.stack[this.stack.length-1];S.meta=w}function T(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=!0)}function b(){const w=this.resume(),S=this.stack[this.stack.length-1];S.value=w.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,""),this.data.flowCodeInside=void 0}function A(){const w=this.resume(),S=this.stack[this.stack.length-1];S.value=w.replace(/(\r?\n|\r)$/g,"")}function k(w){const S=this.resume(),L=this.stack[this.stack.length-1];L.label=S,L.identifier=de(this.sliceSerialize(w)).toLowerCase()}function _(){const w=this.resume(),S=this.stack[this.stack.length-1];S.title=w}function N(){const w=this.resume(),S=this.stack[this.stack.length-1];S.url=w}function x(w){const S=this.stack[this.stack.length-1];if(!S.depth){const L=this.sliceSerialize(w).length;S.depth=L}}function O(){this.data.setextHeadingSlurpLineEnding=!0}function j(w){const S=this.stack[this.stack.length-1];S.depth=this.sliceSerialize(w).codePointAt(0)===61?1:2}function W(){this.data.setextHeadingSlurpLineEnding=void 0}function v(w){const L=this.stack[this.stack.length-1].children;let q=L[L.length-1];(!q||q.type!=="text")&&(q=ji(),q.position={start:ve(w.start),end:void 0},L.push(q)),this.stack.push(q)}function I(w){const S=this.stack.pop();S.value+=this.sliceSerialize(w),S.position.end=ve(w.end)}function R(w){const S=this.stack[this.stack.length-1];if(this.data.atHardBreak){const L=S.children[S.children.length-1];L.position.end=ve(w.end),this.data.atHardBreak=void 0;return}!this.data.setextHeadingSlurpLineEnding&&n.canContainEols.includes(S.type)&&(v.call(this,w),I.call(this,w))}function z(){this.data.atHardBreak=!0}function G(){const w=this.resume(),S=this.stack[this.stack.length-1];S.value=w}function U(){const w=this.resume(),S=this.stack[this.stack.length-1];S.value=w}function J(){const w=this.resume(),S=this.stack[this.stack.length-1];S.value=w}function $(){const w=this.stack[this.stack.length-1];if(this.data.inReference){const S=this.data.referenceType||"shortcut";w.type+="Reference",w.referenceType=S,delete w.url,delete w.title}else delete w.identifier,delete w.label;this.data.referenceType=void 0}function oe(){const w=this.stack[this.stack.length-1];if(this.data.inReference){const S=this.data.referenceType||"shortcut";w.type+="Reference",w.referenceType=S,delete w.url,delete w.title}else delete w.identifier,delete w.label;this.data.referenceType=void 0}function fe(w){const S=this.sliceSerialize(w),L=this.stack[this.stack.length-2];L.label=qs(S),L.identifier=de(S).toLowerCase()}function f(){const w=this.stack[this.stack.length-1],S=this.resume(),L=this.stack[this.stack.length-1];if(this.data.inReference=!0,L.type==="link"){const q=w.children;L.children=q}else L.alt=S}function se(){const w=this.resume(),S=this.stack[this.stack.length-1];S.url=w}function ye(){const w=this.resume(),S=this.stack[this.stack.length-1];S.title=w}function y(){this.data.inReference=void 0}function le(){this.data.referenceType="collapsed"}function _e(w){const S=this.resume(),L=this.stack[this.stack.length-1];L.label=S,L.identifier=de(this.sliceSerialize(w)).toLowerCase(),this.data.referenceType="full"}function Y(w){this.data.characterReferenceType=w.type}function Me(w){const S=this.sliceSerialize(w),L=this.data.characterReferenceType;let q;L?(q=Mr(S,L==="characterReferenceMarkerNumeric"?10:16),this.data.characterReferenceType=void 0):q=ct(S);const Z=this.stack[this.stack.length-1];Z.value+=q}function ke(w){const S=this.stack.pop();S.position.end=ve(w.end)}function Pe(w){I.call(this,w);const S=this.stack[this.stack.length-1];S.url=this.sliceSerialize(w)}function Ce(w){I.call(this,w);const S=this.stack[this.stack.length-1];S.url="mailto:"+this.sliceSerialize(w)}function xn(){return{type:"blockquote",children:[],position:void 0}}function At(){return{type:"code",lang:null,meta:null,value:"",position:void 0}}function Ri(){return{type:"inlineCode",value:"",position:void 0}}function Oi(){return{type:"definition",identifier:"",label:null,title:null,url:"",position:void 0}}function Di(){return{type:"emphasis",children:[],position:void 0}}function Et(){return{type:"heading",depth:0,children:[],position:void 0}}function St(){return{type:"break",position:void 0}}function It(){return{type:"html",value:"",position:void 0}}function Li(){return{type:"image",title:null,url:"",alt:null,position:void 0}}function _t(){return{type:"link",title:null,url:"",children:[],position:void 0}}function Pt(w){return{type:"list",ordered:w.type==="listOrdered",start:null,spread:w._spread,children:[],position:void 0}}function Ni(w){return{type:"listItem",spread:w._spread,checked:null,children:[],position:void 0}}function qi(){return{type:"paragraph",children:[],position:void 0}}function Mi(){return{type:"strong",children:[],position:void 0}}function ji(){return{type:"text",value:"",position:void 0}}function Ui(){return{type:"thematicBreak",position:void 0}}}function ve(e){return{line:e.line,column:e.column,offset:e.offset}}function Qr(e,n){let t=-1;for(;++t<n.length;){const r=n[t];Array.isArray(r)?Qr(e,r):Fs(e,r)}}function Fs(e,n){let t;for(t in n)if(Xr.call(n,t))switch(t){case"canContainEols":{const r=n[t];r&&e[t].push(...r);break}case"transforms":{const r=n[t];r&&e[t].push(...r);break}case"afterExit":case"beforeEnter":{const r=n[t];r&&e[t].push(r);break}case"enter":case"exit":{const r=n[t];r&&Object.assign(e[t],r);break}}}function $t(e,n){throw e?new Error("Cannot close `"+e.type+"` ("+Ve({start:e.start,end:e.end})+"): a different token (`"+n.type+"`, "+Ve({start:n.start,end:n.end})+") is open"):new Error("Cannot close document, a token (`"+n.type+"`, "+Ve({start:n.start,end:n.end})+") is still open")}function zs(e){const n=this;n.parser=t;function t(r){return js(r,{...n.data("settings"),...e,extensions:n.data("micromarkExtensions")||[],mdastExtensions:n.data("fromMarkdownExtensions")||[]})}}function Bs(e,n){const t={type:"element",tagName:"blockquote",properties:{},children:e.wrap(e.all(n),!0)};return e.patch(n,t),e.applyData(n,t)}function Hs(e,n){const t={type:"element",tagName:"br",properties:{},children:[]};return e.patch(n,t),[e.applyData(n,t),{type:"text",value:`
`}]}function Vs(e,n){const t=n.value?n.value+`
`:"",r={},a=n.lang?n.lang.split(/\s+/):[];a.length>0&&(r.className=["language-"+a[0]]);let o={type:"element",tagName:"code",properties:r,children:[{type:"text",value:t}]};return n.meta&&(o.data={meta:n.meta}),e.patch(n,o),o=e.applyData(n,o),o={type:"element",tagName:"pre",properties:{},children:[o]},e.patch(n,o),o}function Gs(e,n){const t={type:"element",tagName:"del",properties:{},children:e.all(n)};return e.patch(n,t),e.applyData(n,t)}function Ws(e,n){const t={type:"element",tagName:"em",properties:{},children:e.all(n)};return e.patch(n,t),e.applyData(n,t)}function Ks(e,n){const t=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",r=String(n.identifier).toUpperCase(),a=qe(r.toLowerCase()),o=e.footnoteOrder.indexOf(r);let i,s=e.footnoteCounts.get(r);s===void 0?(s=0,e.footnoteOrder.push(r),i=e.footnoteOrder.length):i=o+1,s+=1,e.footnoteCounts.set(r,s);const u={type:"element",tagName:"a",properties:{href:"#"+t+"fn-"+a,id:t+"fnref-"+a+(s>1?"-"+s:""),dataFootnoteRef:!0,ariaDescribedBy:["footnote-label"]},children:[{type:"text",value:String(i)}]};e.patch(n,u);const l={type:"element",tagName:"sup",properties:{},children:[u]};return e.patch(n,l),e.applyData(n,l)}function Ys(e,n){const t={type:"element",tagName:"h"+n.depth,properties:{},children:e.all(n)};return e.patch(n,t),e.applyData(n,t)}function $s(e,n){if(e.options.allowDangerousHtml){const t={type:"raw",value:n.value};return e.patch(n,t),e.applyData(n,t)}}function Jr(e,n){const t=n.referenceType;let r="]";if(t==="collapsed"?r+="[]":t==="full"&&(r+="["+(n.label||n.identifier)+"]"),n.type==="imageReference")return[{type:"text",value:"!["+n.alt+r}];const a=e.all(n),o=a[0];o&&o.type==="text"?o.value="["+o.value:a.unshift({type:"text",value:"["});const i=a[a.length-1];return i&&i.type==="text"?i.value+=r:a.push({type:"text",value:r}),a}function Xs(e,n){const t=String(n.identifier).toUpperCase(),r=e.definitionById.get(t);if(!r)return Jr(e,n);const a={src:qe(r.url||"")};n.alt!==null&&n.alt!==void 0&&(a.alt=n.alt),r.title!==null&&r.title!==void 0&&(a.title=r.title);const o={type:"element",tagName:"img",properties:a,children:[]};return e.patch(n,o),e.applyData(n,o)}function Qs(e,n){const t={src:qe(n.url)};n.alt!==null&&n.alt!==void 0&&(t.alt=n.alt),n.title!==null&&n.title!==void 0&&(t.title=n.title);const r={type:"element",tagName:"img",properties:t,children:[]};return e.patch(n,r),e.applyData(n,r)}function Js(e,n){const t={type:"text",value:n.value.replace(/\r?\n|\r/g," ")};e.patch(n,t);const r={type:"element",tagName:"code",properties:{},children:[t]};return e.patch(n,r),e.applyData(n,r)}function Zs(e,n){const t=String(n.identifier).toUpperCase(),r=e.definitionById.get(t);if(!r)return Jr(e,n);const a={href:qe(r.url||"")};r.title!==null&&r.title!==void 0&&(a.title=r.title);const o={type:"element",tagName:"a",properties:a,children:e.all(n)};return e.patch(n,o),e.applyData(n,o)}function el(e,n){const t={href:qe(n.url)};n.title!==null&&n.title!==void 0&&(t.title=n.title);const r={type:"element",tagName:"a",properties:t,children:e.all(n)};return e.patch(n,r),e.applyData(n,r)}function nl(e,n,t){const r=e.all(n),a=t?tl(t):Zr(n),o={},i=[];if(typeof n.checked=="boolean"){const c=r[0];let d;c&&c.type==="element"&&c.tagName==="p"?d=c:(d={type:"element",tagName:"p",properties:{},children:[]},r.unshift(d)),d.children.length>0&&d.children.unshift({type:"text",value:" "}),d.children.unshift({type:"element",tagName:"input",properties:{type:"checkbox",checked:n.checked,disabled:!0},children:[]}),o.className=["task-list-item"]}let s=-1;for(;++s<r.length;){const c=r[s];(a||s!==0||c.type!=="element"||c.tagName!=="p")&&i.push({type:"text",value:`
`}),c.type==="element"&&c.tagName==="p"&&!a?i.push(...c.children):i.push(c)}const u=r[r.length-1];u&&(a||u.type!=="element"||u.tagName!=="p")&&i.push({type:"text",value:`
`});const l={type:"element",tagName:"li",properties:o,children:i};return e.patch(n,l),e.applyData(n,l)}function tl(e){let n=!1;if(e.type==="list"){n=e.spread||!1;const{children:t}=e;let r=-1;for(;!n&&++r<t.length;)n=Zr(t[r])}return n}function Zr(e){const{spread:n}=e;return n??e.children.length>1}function rl(e,n){const t={},r=e.all(n);let a=-1;for(typeof n.start=="number"&&n.start!==1&&(t.start=n.start);++a<r.length;){const i=r[a];if(i.type==="element"&&i.tagName==="li"&&i.properties&&Array.isArray(i.properties.className)&&i.properties.className.includes("task-list-item")){t.className=["contains-task-list"];break}}const o={type:"element",tagName:n.ordered?"ol":"ul",properties:t,children:e.wrap(r,!0)};return e.patch(n,o),e.applyData(n,o)}function il(e,n){const t={type:"element",tagName:"p",properties:{},children:e.all(n)};return e.patch(n,t),e.applyData(n,t)}function al(e,n){const t={type:"root",children:e.wrap(e.all(n))};return e.patch(n,t),e.applyData(n,t)}function ol(e,n){const t={type:"element",tagName:"strong",properties:{},children:e.all(n)};return e.patch(n,t),e.applyData(n,t)}function sl(e,n){const t=e.all(n),r=t.shift(),a=[];if(r){const i={type:"element",tagName:"thead",properties:{},children:e.wrap([r],!0)};e.patch(n.children[0],i),a.push(i)}if(t.length>0){const i={type:"element",tagName:"tbody",properties:{},children:e.wrap(t,!0)},s=ot(n.children[1]),u=Pr(n.children[n.children.length-1]);s&&u&&(i.position={start:s,end:u}),a.push(i)}const o={type:"element",tagName:"table",properties:{},children:e.wrap(a,!0)};return e.patch(n,o),e.applyData(n,o)}function ll(e,n,t){const r=t?t.children:void 0,o=(r?r.indexOf(n):1)===0?"th":"td",i=t&&t.type==="table"?t.align:void 0,s=i?i.length:n.children.length;let u=-1;const l=[];for(;++u<s;){const d=n.children[u],p={},h=i?i[u]:void 0;h&&(p.align=h);let m={type:"element",tagName:o,properties:p,children:[]};d&&(m.children=e.all(d),e.patch(d,m),m=e.applyData(d,m)),l.push(m)}const c={type:"element",tagName:"tr",properties:{},children:e.wrap(l,!0)};return e.patch(n,c),e.applyData(n,c)}function ul(e,n){const t={type:"element",tagName:"td",properties:{},children:e.all(n)};return e.patch(n,t),e.applyData(n,t)}const Xt=9,Qt=32;function cl(e){const n=String(e),t=/\r?\n|\r/g;let r=t.exec(n),a=0;const o=[];for(;r;)o.push(Jt(n.slice(a,r.index),a>0,!0),r[0]),a=r.index+r[0].length,r=t.exec(n);return o.push(Jt(n.slice(a),a>0,!1)),o.join("")}function Jt(e,n,t){let r=0,a=e.length;if(n){let o=e.codePointAt(r);for(;o===Xt||o===Qt;)r++,o=e.codePointAt(r)}if(t){let o=e.codePointAt(a-1);for(;o===Xt||o===Qt;)a--,o=e.codePointAt(a-1)}return a>r?e.slice(r,a):""}function dl(e,n){const t={type:"text",value:cl(String(n.value))};return e.patch(n,t),e.applyData(n,t)}function hl(e,n){const t={type:"element",tagName:"hr",properties:{},children:[]};return e.patch(n,t),e.applyData(n,t)}const pl={blockquote:Bs,break:Hs,code:Vs,delete:Gs,emphasis:Ws,footnoteReference:Ks,heading:Ys,html:$s,imageReference:Xs,image:Qs,inlineCode:Js,linkReference:Zs,link:el,listItem:nl,list:rl,paragraph:il,root:al,strong:ol,table:sl,tableCell:ul,tableRow:ll,text:dl,thematicBreak:hl,toml:Ze,yaml:Ze,definition:Ze,footnoteDefinition:Ze};function Ze(){}const ei=-1,yn=0,We=1,un=2,ht=3,pt=4,mt=5,ft=6,ni=7,ti=8,{defineProperty:ml}=Object,ri=typeof self=="object"?self:globalThis,Zt=(e,n)=>{switch(e){case"Function":case"SharedWorker":case"Worker":case"eval":case"setInterval":case"setTimeout":throw new TypeError("unable to deserialize "+e)}return new ri[e](n)},fl=(e,n)=>{const t=(a,o)=>(e.set(o,a),a),r=a=>{if(e.has(a))return e.get(a);const[o,i]=n[a];switch(o){case yn:case ei:return t(i,a);case We:{const s=t([],a);for(const u of i)s.push(r(u));return s}case un:{const s=t({},a);for(const[u,l]of i){const c=r(u),d=r(l);c==="__proto__"?ml(s,c,{value:d,configurable:!0,enumerable:!0,writable:!0}):s[c]=d}return s}case ht:return t(new Date(i),a);case pt:{const{source:s,flags:u}=i;return t(new RegExp(s,u),a)}case mt:{const s=t(new Map,a);for(const[u,l]of i)s.set(r(u),r(l));return s}case ft:{const s=t(new Set,a);for(const u of i)s.add(r(u));return s}case ni:{const{name:s,message:u}=i;return t(typeof ri[s]=="function"?Zt(s,u):new Error(u),a)}case ti:return t(BigInt(i),a);case"BigInt":return t(Object(BigInt(i)),a);case"ArrayBuffer":return t(new Uint8Array(i).buffer,i);case"DataView":{const{buffer:s}=new Uint8Array(i);return t(new DataView(s),i)}case"-0":return-0}return t(Zt(o,i),a)};return r},er=e=>fl(new Map,e)(0),Ae="",{toString:yl}={},{keys:gl,is:bl}=Object,He=e=>{const n=typeof e;if(n!=="object"||!e)return[yn,n];const t=yl.call(e).slice(8,-1);switch(t){case"Array":return[We,Ae];case"Object":return[un,Ae];case"Date":return[ht,Ae];case"RegExp":return[pt,Ae];case"Map":return[mt,Ae];case"Set":return[ft,Ae];case"DataView":return[We,t]}return t.includes("Array")?[We,t]:e instanceof Error?[ni,e.name||"Error"]:[un,t]},en=([e,n])=>e===yn&&(n==="function"||n==="symbol"),kl=(e,n,t,r)=>{const a=(i,s)=>{const u=r.push(i)-1;return t.set(s,u),u},o=i=>{if(t.has(i))return t.get(i);let[s,u]=He(i);switch(s){case yn:{let c=i;switch(u){case"bigint":s=ti,c=i.toString();break;case"number":if(!i&&bl(i,-0))return r.push(["-0"])-1;break;case"function":case"symbol":if(e)throw new TypeError("unable to serialize "+u);c=null;break;case"undefined":return a([ei],i)}return a([s,c],i)}case We:{if(u){let p=i;return u==="DataView"?p=new Uint8Array(i.buffer):u==="ArrayBuffer"&&(p=new Uint8Array(i)),a([u,[...p]],i)}const c=[],d=a([s,c],i);for(const p of i)c.push(o(p));return d}case un:{if(u)switch(u){case"BigInt":return a([u,i.toString()],i);case"Boolean":case"Number":case"String":return a([u,i.valueOf()],i)}if(n&&"toJSON"in i)return o(i.toJSON());const c=[],d=a([s,c],i);for(const p of gl(i))(e||!en(He(i[p])))&&c.push([o(p),o(i[p])]);return d}case ht:return a([s,isNaN(i.getTime())?Ae:i.toISOString()],i);case pt:{const{source:c,flags:d}=i;return a([s,{source:c,flags:d}],i)}case mt:{const c=[],d=a([s,c],i);for(const[p,h]of i)(e||!(en(He(p))||en(He(h))))&&c.push([o(p),o(h)]);return d}case ft:{const c=[],d=a([s,c],i);for(const p of i)(e||!en(He(p)))&&c.push(o(p));return d}}const{message:l}=i;return a([s,{name:u,message:l}],i)};return o},nr=(e,{json:n,lossy:t}={})=>{const r=[];return kl(!(n||t),!!n,new Map,r)(e),r},cn=typeof structuredClone=="function"?(e,n)=>n&&("json"in n||"lossy"in n)?er(nr(e,n)):structuredClone(e):(e,n)=>er(nr(e,n));function vl(e,n){const t=[{type:"text",value:"↩"}];return n>1&&t.push({type:"element",tagName:"sup",properties:{},children:[{type:"text",value:String(n)}]}),t}function wl(e,n){return"Back to reference "+(e+1)+(n>1?"-"+n:"")}function xl(e){const n=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",t=e.options.footnoteBackContent||vl,r=e.options.footnoteBackLabel||wl,a=e.options.footnoteLabel||"Footnotes",o=e.options.footnoteLabelTagName||"h2",i=e.options.footnoteLabelProperties||{className:["sr-only"]},s=[],u=[];let l=-1;for(;++l<e.footnoteOrder.length;){const c=e.footnoteById.get(e.footnoteOrder[l]);c&&(s[l]=e.all(c))}for(l=-1;++l<e.footnoteOrder.length;){const c=e.footnoteById.get(e.footnoteOrder[l]);if(!c)continue;const d=s[l],p=String(c.identifier).toUpperCase(),h=qe(p.toLowerCase());let m=0;const g=[],T=e.footnoteCounts.get(p);for(;T!==void 0&&++m<=T;){g.length>0&&g.push({type:"text",value:" "});let k=typeof t=="string"?t:t(l,m);typeof k=="string"&&(k={type:"text",value:k}),g.push({type:"element",tagName:"a",properties:{href:"#"+n+"fnref-"+h+(m>1?"-"+m:""),dataFootnoteBackref:"",ariaLabel:typeof r=="string"?r:r(l,m),className:["data-footnote-backref"]},children:Array.isArray(k)?k:[k]})}const b=d[d.length-1];if(b&&b.type==="element"&&b.tagName==="p"){const k=b.children[b.children.length-1];k&&k.type==="text"?k.value+=" ":b.children.push({type:"text",value:" "}),b.children.push(...g)}else d.push(...g);const A={type:"element",tagName:"li",properties:{id:n+"fn-"+h},children:e.wrap(d,!0)};e.patch(c,A),u.push(A)}if(u.length!==0)return{type:"element",tagName:"section",properties:{dataFootnotes:!0,className:["footnotes"]},children:[{type:"element",tagName:o,properties:{...cn(i),id:"footnote-label"},children:[{type:"text",value:a}]},{type:"text",value:`
`},{type:"element",tagName:"ol",properties:{},children:e.wrap(u,!0)},{type:"text",value:`
`}]}}const gn=(function(e){if(e==null)return Sl;if(typeof e=="function")return bn(e);if(typeof e=="object")return Array.isArray(e)?Tl(e):Al(e);if(typeof e=="string")return El(e);throw new Error("Expected function, string, or object as test")});function Tl(e){const n=[];let t=-1;for(;++t<e.length;)n[t]=gn(e[t]);return bn(r);function r(...a){let o=-1;for(;++o<n.length;)if(n[o].apply(this,a))return!0;return!1}}function Al(e){const n=e;return bn(t);function t(r){const a=r;let o;for(o in e)if(a[o]!==n[o])return!1;return!0}}function El(e){return bn(n);function n(t){return t&&t.type===e}}function bn(e){return n;function n(t,r,a){return!!(Il(t)&&e.call(this,t,typeof r=="number"?r:void 0,a||void 0))}}function Sl(){return!0}function Il(e){return e!==null&&typeof e=="object"&&"type"in e}const ii=[],_l=!0,Ke=!1,Yn="skip";function $n(e,n,t,r){if(!e||typeof e!="object")throw new Error("Unexpected value `"+e+"` for `tree`, expected node");let a=!0,o,i,s,u;if(typeof t=="function"||t&&typeof t=="object"?(o=n,i=t,r&&(a=!1)):(i=n,t&&(a=!1)),typeof i=="function")s=i;else if(i&&typeof i=="object"){if(!(i.enter===null||i.enter===void 0))if(typeof i.enter=="function")s=i.enter;else throw new Error("Unexpected value `"+i.enter+"` for `visitors.enter`, expected optional visitor");if(typeof i.exit=="function")u=i.exit;else throw new Error("Unexpected value `"+i.exit+"` for `visitors.exit`, expected visitor (pass a visitor directly if you only want an enter visitor)")}else throw new Error("Unexpected value `"+i+"` for `enter` or `visitors`, expected visitor or object with visitors");const l=gn(o),c=a?1:-1;d(e,void 0,[])();function d(p,h,m){const g=p&&typeof p=="object"?p:{};if(typeof g.type=="string"){const b=typeof g.tagName=="string"?g.tagName:typeof g.name=="string"?g.name:void 0;Object.defineProperty(T,"name",{value:"node ("+(p.type+(b?"<"+b+">":""))+")"})}return T;function T(){const b=!o||l(p,h,m[m.length-1]||void 0);let A=ii;if(s&&b&&(A=tr(s(p,m,h)),A[0]===Ke))return A;if("children"in p&&p.children){const k=p;if(k.children&&A[0]!==Yn){let _=(a?-1:k.children.length)+c;const N=[...m,k];for(;_>-1&&_<k.children.length;){const x=k.children[_],O=d(x,_,N)();if(O[0]===Ke)return O;_=typeof O[1]=="number"?O[1]:_+c}}}if(u&&b){const k=tr(u(p,m,h));if(k[0]===Yn)throw new Error("Unexpected value `"+k[0]+"` from `exit`, expected `CONTINUE`, `EXIT`, index, or nothing");if(k[0]===Ke||typeof k[1]=="number")return k}return A}}}function tr(e){return Array.isArray(e)?e:typeof e=="number"?[_l,e]:e==null?ii:[e]}function kn(e,n,t,r){let a,o,i;o=n,i=t,typeof o=="function"?$n(e,a,Xn(o),i):$n(e,a,Pl(o),i)}function Pl(e){return!e||typeof e!="object"?e:{enter:typeof e.enter=="function"?Xn(e.enter):e.enter,exit:typeof e.exit=="function"?Xn(e.exit):e.exit}}function Xn(e){return n;function n(t,r,a){return e(t,a,r[r.length-1])}}const Qn={}.hasOwnProperty,Cl={};function Rl(e,n){const t=n||Cl,r=new Map,a=new Map,o=new Map,i={...pl,...t.handlers},s={all:l,applyData:Dl,definitionById:r,footnoteById:a,footnoteCounts:o,footnoteOrder:[],handlers:i,one:u,options:t,patch:Ol,wrap:Nl};return kn(e,function(c){if(c.type==="definition"||c.type==="footnoteDefinition"){const d=String(c.identifier).toUpperCase();c.type==="definition"?r.has(d)||r.set(d,c):a.has(d)||a.set(d,c)}}),s;function u(c,d){const{type:p}=c,h=s.handlers[p];if(Qn.call(s.handlers,p)&&h)return h(s,c,d);if(s.options.passThrough&&s.options.passThrough.includes(p)){if("children"in c){const{children:g,...T}=c;return{...cn(T),children:s.all(c)}}return cn(c)}return(s.options.unknownHandler||Ll)(s,c,d)}function l(c){const d=[];if("children"in c){const p=c.children;let h=-1;for(;++h<p.length;){const m=s.one(p[h],c);if(m){if(h&&p[h-1].type==="break"&&(!Array.isArray(m)&&m.type==="text"&&(m.value=rr(m.value)),!Array.isArray(m)&&m.type==="element")){const g=m.children[0];g&&g.type==="text"&&(g.value=rr(g.value))}Array.isArray(m)?d.push(...m):d.push(m)}}}return d}}function Ol(e,n){e.position&&(n.position=va(e))}function Dl(e,n){let t=n;if(e&&e.data){const{hChildren:r,hName:a,hProperties:o}=e.data;if(typeof a=="string")if(t.type==="element")t.tagName=a;else{const i="children"in t?t.children:[t];t={type:"element",tagName:a,properties:{},children:i}}t.type==="element"&&o&&Object.assign(t.properties,cn(o)),"children"in t&&t.children&&r!==null&&r!==void 0&&(t.children=r)}return t}function Ll(e,n){const t=n.data||{},r="value"in n&&!(Qn.call(t,"hProperties")||Qn.call(t,"hChildren"))?{type:"text",value:n.value}:{type:"element",tagName:"div",properties:{},children:e.all(n)};return e.patch(n,r),e.applyData(n,r)}function Nl(e,n){const t=[];let r=-1;for(n&&t.push({type:"text",value:`
`});++r<e.length;)r&&t.push({type:"text",value:`
`}),t.push(e[r]);return n&&e.length>0&&t.push({type:"text",value:`
`}),t}function rr(e){let n=0,t=e.charCodeAt(n);for(;t===9||t===32;)n++,t=e.charCodeAt(n);return e.slice(n)}function ir(e,n){const t=Rl(e,n),r=t.one(e,void 0),a=xl(t),o=Array.isArray(r)?{type:"root",children:r}:r||{type:"root",children:[]};return a&&o.children.push({type:"text",value:`
`},a),o}function ql(e,n){return e&&"run"in e?async function(t,r){const a=ir(t,{file:r,...n});await e.run(a,r)}:function(t,r){return ir(t,{file:r,...e||n})}}function ar(e){if(e)throw e}var _n,or;function Ml(){if(or)return _n;or=1;var e=Object.prototype.hasOwnProperty,n=Object.prototype.toString,t=Object.defineProperty,r=Object.getOwnPropertyDescriptor,a=function(l){return typeof Array.isArray=="function"?Array.isArray(l):n.call(l)==="[object Array]"},o=function(l){if(!l||n.call(l)!=="[object Object]")return!1;var c=e.call(l,"constructor"),d=l.constructor&&l.constructor.prototype&&e.call(l.constructor.prototype,"isPrototypeOf");if(l.constructor&&!c&&!d)return!1;var p;for(p in l);return typeof p>"u"||e.call(l,p)},i=function(l,c){t&&c.name==="__proto__"?t(l,c.name,{enumerable:!0,configurable:!0,value:c.newValue,writable:!0}):l[c.name]=c.newValue},s=function(l,c){if(c==="__proto__")if(e.call(l,c)){if(r)return r(l,c).value}else return;return l[c]};return _n=function u(){var l,c,d,p,h,m,g=arguments[0],T=1,b=arguments.length,A=!1;for(typeof g=="boolean"&&(A=g,g=arguments[1]||{},T=2),(g==null||typeof g!="object"&&typeof g!="function")&&(g={});T<b;++T)if(l=arguments[T],l!=null)for(c in l)d=s(g,c),p=s(l,c),g!==p&&(A&&p&&(o(p)||(h=a(p)))?(h?(h=!1,m=d&&a(d)?d:[]):m=d&&o(d)?d:{},i(g,{name:c,newValue:u(A,m,p)})):typeof p<"u"&&i(g,{name:c,newValue:p}));return g},_n}var jl=Ml();const Pn=Fi(jl);function Jn(e){if(typeof e!="object"||e===null)return!1;const n=Object.getPrototypeOf(e);return(n===null||n===Object.prototype||Object.getPrototypeOf(n)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)}function Ul(){const e=[],n={run:t,use:r};return n;function t(...a){let o=-1;const i=a.pop();if(typeof i!="function")throw new TypeError("Expected function as last argument, not "+i);s(null,...a);function s(u,...l){const c=e[++o];let d=-1;if(u){i(u);return}for(;++d<a.length;)(l[d]===null||l[d]===void 0)&&(l[d]=a[d]);a=l,c?Fl(c,s)(...l):i(null,...l)}}function r(a){if(typeof a!="function")throw new TypeError("Expected `middelware` to be a function, not "+a);return e.push(a),n}}function Fl(e,n){let t;return r;function r(...i){const s=e.length>i.length;let u;s&&i.push(a);try{u=e.apply(this,i)}catch(l){const c=l;if(s&&t)throw c;return a(c)}s||(u&&u.then&&typeof u.then=="function"?u.then(o,a):u instanceof Error?a(u):o(u))}function a(i,...s){t||(t=!0,n(i,...s))}function o(i){a(null,i)}}const pe={basename:zl,dirname:Bl,extname:Hl,join:Vl,sep:"/"};function zl(e,n){if(n!==void 0&&typeof n!="string")throw new TypeError('"ext" argument must be a string');Je(e);let t=0,r=-1,a=e.length,o;if(n===void 0||n.length===0||n.length>e.length){for(;a--;)if(e.codePointAt(a)===47){if(o){t=a+1;break}}else r<0&&(o=!0,r=a+1);return r<0?"":e.slice(t,r)}if(n===e)return"";let i=-1,s=n.length-1;for(;a--;)if(e.codePointAt(a)===47){if(o){t=a+1;break}}else i<0&&(o=!0,i=a+1),s>-1&&(e.codePointAt(a)===n.codePointAt(s--)?s<0&&(r=a):(s=-1,r=i));return t===r?r=i:r<0&&(r=e.length),e.slice(t,r)}function Bl(e){if(Je(e),e.length===0)return".";let n=-1,t=e.length,r;for(;--t;)if(e.codePointAt(t)===47){if(r){n=t;break}}else r||(r=!0);return n<0?e.codePointAt(0)===47?"/":".":n===1&&e.codePointAt(0)===47?"//":e.slice(0,n)}function Hl(e){Je(e);let n=e.length,t=-1,r=0,a=-1,o=0,i;for(;n--;){const s=e.codePointAt(n);if(s===47){if(i){r=n+1;break}continue}t<0&&(i=!0,t=n+1),s===46?a<0?a=n:o!==1&&(o=1):a>-1&&(o=-1)}return a<0||t<0||o===0||o===1&&a===t-1&&a===r+1?"":e.slice(a,t)}function Vl(...e){let n=-1,t;for(;++n<e.length;)Je(e[n]),e[n]&&(t=t===void 0?e[n]:t+"/"+e[n]);return t===void 0?".":Gl(t)}function Gl(e){Je(e);const n=e.codePointAt(0)===47;let t=Wl(e,!n);return t.length===0&&!n&&(t="."),t.length>0&&e.codePointAt(e.length-1)===47&&(t+="/"),n?"/"+t:t}function Wl(e,n){let t="",r=0,a=-1,o=0,i=-1,s,u;for(;++i<=e.length;){if(i<e.length)s=e.codePointAt(i);else{if(s===47)break;s=47}if(s===47){if(!(a===i-1||o===1))if(a!==i-1&&o===2){if(t.length<2||r!==2||t.codePointAt(t.length-1)!==46||t.codePointAt(t.length-2)!==46){if(t.length>2){if(u=t.lastIndexOf("/"),u!==t.length-1){u<0?(t="",r=0):(t=t.slice(0,u),r=t.length-1-t.lastIndexOf("/")),a=i,o=0;continue}}else if(t.length>0){t="",r=0,a=i,o=0;continue}}n&&(t=t.length>0?t+"/..":"..",r=2)}else t.length>0?t+="/"+e.slice(a+1,i):t=e.slice(a+1,i),r=i-a-1;a=i,o=0}else s===46&&o>-1?o++:o=-1}return t}function Je(e){if(typeof e!="string")throw new TypeError("Path must be a string. Received "+JSON.stringify(e))}const Kl={cwd:Yl};function Yl(){return"/"}function Zn(e){return!!(e!==null&&typeof e=="object"&&"href"in e&&e.href&&"protocol"in e&&e.protocol&&e.auth===void 0)}function $l(e){if(typeof e=="string")e=new URL(e);else if(!Zn(e)){const n=new TypeError('The "path" argument must be of type string or an instance of URL. Received `'+e+"`");throw n.code="ERR_INVALID_ARG_TYPE",n}if(e.protocol!=="file:"){const n=new TypeError("The URL must be of scheme file");throw n.code="ERR_INVALID_URL_SCHEME",n}return Xl(e)}function Xl(e){if(e.hostname!==""){const r=new TypeError('File URL host must be "localhost" or empty on darwin');throw r.code="ERR_INVALID_FILE_URL_HOST",r}const n=e.pathname;let t=-1;for(;++t<n.length;)if(n.codePointAt(t)===37&&n.codePointAt(t+1)===50){const r=n.codePointAt(t+2);if(r===70||r===102){const a=new TypeError("File URL path must not include encoded / characters");throw a.code="ERR_INVALID_FILE_URL_PATH",a}}return decodeURIComponent(n)}const Cn=["history","path","basename","stem","extname","dirname"];class ai{constructor(n){let t;n?Zn(n)?t={path:n}:typeof n=="string"||Ql(n)?t={value:n}:t=n:t={},this.cwd="cwd"in t?"":Kl.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let r=-1;for(;++r<Cn.length;){const o=Cn[r];o in t&&t[o]!==void 0&&t[o]!==null&&(this[o]=o==="history"?[...t[o]]:t[o])}let a;for(a in t)Cn.includes(a)||(this[a]=t[a])}get basename(){return typeof this.path=="string"?pe.basename(this.path):void 0}set basename(n){On(n,"basename"),Rn(n,"basename"),this.path=pe.join(this.dirname||"",n)}get dirname(){return typeof this.path=="string"?pe.dirname(this.path):void 0}set dirname(n){sr(this.basename,"dirname"),this.path=pe.join(n||"",this.basename)}get extname(){return typeof this.path=="string"?pe.extname(this.path):void 0}set extname(n){if(Rn(n,"extname"),sr(this.dirname,"extname"),n){if(n.codePointAt(0)!==46)throw new Error("`extname` must start with `.`");if(n.includes(".",1))throw new Error("`extname` cannot contain multiple dots")}this.path=pe.join(this.dirname,this.stem+(n||""))}get path(){return this.history[this.history.length-1]}set path(n){Zn(n)&&(n=$l(n)),On(n,"path"),this.path!==n&&this.history.push(n)}get stem(){return typeof this.path=="string"?pe.basename(this.path,this.extname):void 0}set stem(n){On(n,"stem"),Rn(n,"stem"),this.path=pe.join(this.dirname||"",n+(this.extname||""))}fail(n,t,r){const a=this.message(n,t,r);throw a.fatal=!0,a}info(n,t,r){const a=this.message(n,t,r);return a.fatal=void 0,a}message(n,t,r){const a=new pn(n,t,r);return this.path&&(a.name=this.path+":"+a.name,a.file=this.path),a.fatal=!1,this.messages.push(a),a}toString(n){return this.value===void 0?"":typeof this.value=="string"?this.value:new TextDecoder(n||void 0).decode(this.value)}}function Rn(e,n){if(e&&e.includes(pe.sep))throw new Error("`"+n+"` cannot be a path: did not expect `"+pe.sep+"`")}function On(e,n){if(!e)throw new Error("`"+n+"` cannot be empty")}function sr(e,n){if(!e)throw new Error("Setting `"+n+"` requires `path` to be set too")}function Ql(e){return!!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}const Jl=(function(e){const r=this.constructor.prototype,a=r[e],o=function(){return a.apply(o,arguments)};return Object.setPrototypeOf(o,r),o}),Zl={}.hasOwnProperty;class yt extends Jl{constructor(){super("copy"),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=Ul()}copy(){const n=new yt;let t=-1;for(;++t<this.attachers.length;){const r=this.attachers[t];n.use(...r)}return n.data(Pn(!0,{},this.namespace)),n}data(n,t){return typeof n=="string"?arguments.length===2?(Nn("data",this.frozen),this.namespace[n]=t,this):Zl.call(this.namespace,n)&&this.namespace[n]||void 0:n?(Nn("data",this.frozen),this.namespace=n,this):this.namespace}freeze(){if(this.frozen)return this;const n=this;for(;++this.freezeIndex<this.attachers.length;){const[t,...r]=this.attachers[this.freezeIndex];if(r[0]===!1)continue;r[0]===!0&&(r[0]=void 0);const a=t.call(n,...r);typeof a=="function"&&this.transformers.use(a)}return this.frozen=!0,this.freezeIndex=Number.POSITIVE_INFINITY,this}parse(n){this.freeze();const t=nn(n),r=this.parser||this.Parser;return Dn("parse",r),r(String(t),t)}process(n,t){const r=this;return this.freeze(),Dn("process",this.parser||this.Parser),Ln("process",this.compiler||this.Compiler),t?a(void 0,t):new Promise(a);function a(o,i){const s=nn(n),u=r.parse(s);r.run(u,s,function(c,d,p){if(c||!d||!p)return l(c);const h=d,m=r.stringify(h,p);tu(m)?p.value=m:p.result=m,l(c,p)});function l(c,d){c||!d?i(c):o?o(d):t(void 0,d)}}}processSync(n){let t=!1,r;return this.freeze(),Dn("processSync",this.parser||this.Parser),Ln("processSync",this.compiler||this.Compiler),this.process(n,a),ur("processSync","process",t),r;function a(o,i){t=!0,ar(o),r=i}}run(n,t,r){lr(n),this.freeze();const a=this.transformers;return!r&&typeof t=="function"&&(r=t,t=void 0),r?o(void 0,r):new Promise(o);function o(i,s){const u=nn(t);a.run(n,u,l);function l(c,d,p){const h=d||n;c?s(c):i?i(h):r(void 0,h,p)}}}runSync(n,t){let r=!1,a;return this.run(n,t,o),ur("runSync","run",r),a;function o(i,s){ar(i),a=s,r=!0}}stringify(n,t){this.freeze();const r=nn(t),a=this.compiler||this.Compiler;return Ln("stringify",a),lr(n),a(n,r)}use(n,...t){const r=this.attachers,a=this.namespace;if(Nn("use",this.frozen),n!=null)if(typeof n=="function")u(n,t);else if(typeof n=="object")Array.isArray(n)?s(n):i(n);else throw new TypeError("Expected usable value, not `"+n+"`");return this;function o(l){if(typeof l=="function")u(l,[]);else if(typeof l=="object")if(Array.isArray(l)){const[c,...d]=l;u(c,d)}else i(l);else throw new TypeError("Expected usable value, not `"+l+"`")}function i(l){if(!("plugins"in l)&&!("settings"in l))throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");s(l.plugins),l.settings&&(a.settings=Pn(!0,a.settings,l.settings))}function s(l){let c=-1;if(l!=null)if(Array.isArray(l))for(;++c<l.length;){const d=l[c];o(d)}else throw new TypeError("Expected a list of plugins, not `"+l+"`")}function u(l,c){let d=-1,p=-1;for(;++d<r.length;)if(r[d][0]===l){p=d;break}if(p===-1)r.push([l,...c]);else if(c.length>0){let[h,...m]=c;const g=r[p][1];Jn(g)&&Jn(h)&&(h=Pn(!0,g,h)),r[p]=[l,h,...m]}}}}const eu=new yt().freeze();function Dn(e,n){if(typeof n!="function")throw new TypeError("Cannot `"+e+"` without `parser`")}function Ln(e,n){if(typeof n!="function")throw new TypeError("Cannot `"+e+"` without `compiler`")}function Nn(e,n){if(n)throw new Error("Cannot call `"+e+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function lr(e){if(!Jn(e)||typeof e.type!="string")throw new TypeError("Expected node, got `"+e+"`")}function ur(e,n,t){if(!t)throw new Error("`"+e+"` finished async. Use `"+n+"` instead")}function nn(e){return nu(e)?e:new ai(e)}function nu(e){return!!(e&&typeof e=="object"&&"message"in e&&"messages"in e)}function tu(e){return typeof e=="string"||ru(e)}function ru(e){return!!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}const iu="https://github.com/remarkjs/react-markdown/blob/main/changelog.md",cr=[],dr={allowDangerousHtml:!0},au=/^(https?|ircs?|mailto|xmpp)$/i,ou=[{from:"astPlugins",id:"remove-buggy-html-in-markdown-parser"},{from:"allowDangerousHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"allowNode",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowElement"},{from:"allowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowedElements"},{from:"className",id:"remove-classname"},{from:"disallowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"disallowedElements"},{from:"escapeHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"includeElementIndex",id:"#remove-includeelementindex"},{from:"includeNodeIndex",id:"change-includenodeindex-to-includeelementindex"},{from:"linkTarget",id:"remove-linktarget"},{from:"plugins",id:"change-plugins-to-remarkplugins",to:"remarkPlugins"},{from:"rawSourcePos",id:"#remove-rawsourcepos"},{from:"renderers",id:"change-renderers-to-components",to:"components"},{from:"source",id:"change-source-to-children",to:"children"},{from:"sourcePos",id:"#remove-sourcepos"},{from:"transformImageUri",id:"#add-urltransform",to:"urlTransform"},{from:"transformLinkUri",id:"#add-urltransform",to:"urlTransform"}];function su(e){const n=lu(e),t=uu(e);return cu(n.runSync(n.parse(t),t),e)}function lu(e){const n=e.rehypePlugins||cr,t=e.remarkPlugins||cr,r=e.remarkRehypeOptions?{...e.remarkRehypeOptions,...dr}:dr;return eu().use(zs).use(t).use(ql,r).use(n)}function uu(e){const n=e.children||"",t=new ai;return typeof n=="string"&&(t.value=n),t}function cu(e,n){const t=n.allowedElements,r=n.allowElement,a=n.components,o=n.disallowedElements,i=n.skipHtml,s=n.unwrapDisallowed,u=n.urlTransform||du;for(const c of ou)Object.hasOwn(n,c.from)&&(""+c.from+(c.to?"use `"+c.to+"` instead":"remove it")+iu+c.id,void 0);return kn(e,l),Sa(e,{Fragment:P.Fragment,components:a,ignoreInvalidStyle:!0,jsx:P.jsx,jsxs:P.jsxs,passKeys:!0,passNode:!0});function l(c,d,p){if(c.type==="raw"&&p&&typeof d=="number")return i?p.children.splice(d,1):p.children[d]={type:"text",value:c.value},d;if(c.type==="element"){let h;for(h in En)if(Object.hasOwn(En,h)&&Object.hasOwn(c.properties,h)){const m=c.properties[h],g=En[h];(g===null||g.includes(c.tagName))&&(c.properties[h]=u(String(m||""),h,c))}}if(c.type==="element"){let h=t?!t.includes(c.tagName):o?o.includes(c.tagName):!1;if(!h&&r&&typeof d=="number"&&(h=!r(c,d,p)),h&&p&&typeof d=="number")return s&&c.children?p.children.splice(d,1,...c.children):p.children.splice(d,1),d}}}function du(e){const n=e.indexOf(":"),t=e.indexOf("?"),r=e.indexOf("#"),a=e.indexOf("/");return n===-1||a!==-1&&n>a||t!==-1&&n>t||r!==-1&&n>r||au.test(e.slice(0,n))?e:""}function hr(e,n){const t=String(e);if(typeof n!="string")throw new TypeError("Expected character");let r=0,a=t.indexOf(n);for(;a!==-1;)r++,a=t.indexOf(n,a+n.length);return r}function hu(e){if(typeof e!="string")throw new TypeError("Expected a string");return e.replace(/[|\\{}()[\]^$+*?.]/g,"\\$&").replace(/-/g,"\\x2d")}function pu(e,n,t){const a=gn((t||{}).ignore||[]),o=mu(n);let i=-1;for(;++i<o.length;)$n(e,s);function s(l,c,d){if(l.type==="text"&&typeof d=="number")return u(l,c,d);if(a(l,d,c[c.length-1]))return Yn}function u(l,c,d){const p=c[c.length-1],h=o[i][0],m=o[i][1];let g=0,T=!1,b=[];h.lastIndex=0;let A=h.exec(l.value);for(;A;){const _=A.index,N={index:A.index,input:A.input,stack:[...c,l]};let x=m(...A,N);if(typeof x=="string"&&(x=x.length>0?{type:"text",value:x}:void 0),x!==!1){if(g!==_&&k({type:"text",value:l.value.slice(g,_)}),Array.isArray(x))for(const O of x)k(O);else x&&k(x);g=_+A[0].length,T=!0}if(x===!1||A[0].length===0){const O=l.value.codePointAt(_)||0;h.lastIndex=_+(/[uv]/.test(h.flags)&&O>65535?2:1)}if(!h.global)break;A=h.exec(l.value)}return T?(g<l.value.length&&k({type:"text",value:l.value.slice(g)}),p.children.splice(d,1,...b)):b=[l],d+b.length;function k(_){const N=b[b.length-1];N&&N.type==="text"&&_.type==="text"?N.value+=_.value:b.push(_)}}}function mu(e){if(!Array.isArray(e))throw new TypeError("Expected find and replace tuple or list of tuples");const n=[],t=!e[0]||Array.isArray(e[0])?e:[e];let r=-1;for(;++r<t.length;){const a=t[r];n.push([fu(a[0]),yu(a[1])])}return n}function fu(e){return typeof e=="string"?new RegExp(hu(e),"g"):e}function yu(e){return typeof e=="function"?e:function(){return e}}const qn="phrasing",Mn=["autolink","link","image","label"];function gu(){return{transforms:[Au],enter:{literalAutolink:ku,literalAutolinkEmail:jn,literalAutolinkHttp:jn,literalAutolinkWww:jn},exit:{literalAutolink:Tu,literalAutolinkEmail:xu,literalAutolinkHttp:vu,literalAutolinkWww:wu}}}function bu(){return{unsafe:[{character:"@",before:"[+\\-.\\w]",after:"[\\-.\\w]",inConstruct:qn,notInConstruct:Mn},{character:".",before:"[Ww]{3}",inConstruct:qn,notInConstruct:Mn},{character:":",before:"[PSps]",after:"\\/",inConstruct:qn,notInConstruct:Mn}]}}function ku(e){this.enter({type:"link",title:null,url:"",children:[],position:void 0},e)}function jn(e){this.config.enter.autolinkProtocol.call(this,e)}function vu(e){this.config.exit.autolinkProtocol.call(this,e)}function wu(e){this.config.exit.data.call(this,e);const n=this.stack[this.stack.length-1];n.type,n.url="http://"+this.sliceSerialize(e)}function xu(e){this.config.exit.autolinkEmail.call(this,e)}function Tu(e){this.exit(e)}function Au(e){pu(e,[[new RegExp("(?<![\\da-z])(https?:\\/\\/|www(?=\\.))([\\w-]*\\.[\\w\\-.]*)([^\\t\\n\\r ]*)","gi"),Eu],[new RegExp("(?<![\\w+\\-.@])xmpp:([\\w+\\-.]+)@([\\w-]+(?:\\.[\\w-]+)+)(\\/(?:[\\w\\-/]|\\.(?=[\\dA-Za-z]))*)?","g"),_u],[new RegExp("(?<![\\w+\\-.@])mailto:([\\w+\\-.]+)@([\\w-]+(?:\\.[\\w-]+)+)","g"),Iu],[new RegExp("(?<![\\w+\\-.]|(?:^|[^\\d@A-Za-z])(?:mailto|xmpp):)([\\w+\\-.]+)@([\\w-]+(?:\\.[\\w-]+)+)","g"),Su]],{ignore:["link","linkReference"]})}function Eu(e,n,t,r,a){if(!Ru(a))return!1;let o="";if(/^w/i.test(n)&&(t=n+t,n="",o="http://"),Xe(t.charCodeAt(0))||!Pu(t))return!1;const i=Cu(t+r),s={type:"link",title:null,url:o+n+i[0],children:[{type:"text",value:n+i[0],position:void 0}],position:void 0};return i[1]?[s,{type:"text",value:i[1],position:void 0}]:s}function Su(e,n,t){return/[\d\-_]$/.test(t)?!1:{type:"link",title:null,url:"mailto:"+n+"@"+t,children:[{type:"text",value:n+"@"+t,position:void 0}],position:void 0}}function Iu(e,n,t){if(/[\d\-_]$/.test(t))return!1;const r="mailto:"+n+"@"+t;return{type:"link",title:null,url:r,children:[{type:"text",value:r,position:void 0}],position:void 0}}function _u(e,n,t,r,a){if(/[\d\-_]$/.test(t)||r&&(!/[A-Za-z]$/.test(r)||a.input.charAt(a.index+e.length)==="@"))return!1;const o="xmpp:"+n+"@"+t+(r||"");return{type:"link",title:null,url:o,children:[{type:"text",value:o,position:void 0}],position:void 0}}function Pu(e){const n=e.split(".");return!(n.length<2||n[n.length-1]&&(/_/.test(n[n.length-1])||!/[\dA-Za-z]/.test(n[n.length-1]))||n[n.length-2]&&(/_/.test(n[n.length-2])||!/[\dA-Za-z]/.test(n[n.length-2])))}function Cu(e){let n=e.length;for(;n>0;){const i=e.charCodeAt(n-1);if(i===33||i===34||i===38||i===39||i===41||i===44||i===46||i===58||i===59||i===60||i===62||i===63||i===93||i===125)n--;else break}if(n===e.length)return[e,void 0];let t=e.slice(n);e=e.slice(0,n);let r=t.indexOf(")");const a=hr(e,"(");let o=hr(e,")");for(;r!==-1&&a>o;)e+=t.slice(0,r+1),t=t.slice(r+1),r=t.indexOf(")"),o++;return[e,t]}function Ru(e){const n=e.input.charCodeAt(e.index-1);return e.index===0||Se(n)||Xe(n)}oi.peek=Fu;function Ou(){this.buffer()}function Du(e){this.enter({type:"footnoteReference",identifier:"",label:""},e)}function Lu(){this.buffer()}function Nu(e){this.enter({type:"footnoteDefinition",identifier:"",label:"",children:[]},e)}function qu(e){const n=this.resume(),t=this.stack[this.stack.length-1];t.type,t.identifier=de(this.sliceSerialize(e)).toLowerCase(),t.label=n}function Mu(e){this.exit(e)}function ju(e){const n=this.resume(),t=this.stack[this.stack.length-1];t.type,t.identifier=de(this.sliceSerialize(e)).toLowerCase(),t.label=n}function Uu(e){this.exit(e)}function Fu(){return"["}function oi(e,n,t,r){const a=t.createTracker(r);let o=a.move("[^");const i=t.enter("footnoteReference"),s=t.enter("reference");return o+=a.move(t.safe(t.associationId(e),{after:"]",before:o})),s(),i(),o+=a.move("]"),o}function zu(){return{enter:{gfmFootnoteCallString:Ou,gfmFootnoteCall:Du,gfmFootnoteDefinitionLabelString:Lu,gfmFootnoteDefinition:Nu},exit:{gfmFootnoteCallString:qu,gfmFootnoteCall:Mu,gfmFootnoteDefinitionLabelString:ju,gfmFootnoteDefinition:Uu}}}function Bu(e){let n=!1;return e&&e.firstLineBlank&&(n=!0),{handlers:{footnoteDefinition:t,footnoteReference:oi},unsafe:[{character:"[",inConstruct:["label","phrasing","reference"]}]};function t(r,a,o,i){const s=o.createTracker(i);let u=s.move("[^");const l=o.enter("footnoteDefinition"),c=o.enter("label");return u+=s.move(o.safe(o.associationId(r),{before:u,after:"]"})),c(),u+=s.move("]:"),r.children&&r.children.length>0&&(s.shift(4),u+=s.move((n?`
`:" ")+o.indentLines(o.containerFlow(r,s.current()),n?si:Hu))),l(),u}}function Hu(e,n,t){return n===0?e:si(e,n,t)}function si(e,n,t){return(t?"":"    ")+e}const Vu=["autolink","destinationLiteral","destinationRaw","reference","titleQuote","titleApostrophe"];gt.attention=$u;gt.peek=Xu;function Gu(){return{canContainEols:["delete"],enter:{strikethrough:Ku},exit:{strikethrough:Yu}}}function Wu(){return{handlers:{delete:gt},unsafe:[{character:"~",inConstruct:"phrasing",notInConstruct:Vu}]}}function Ku(e){this.enter({type:"delete",children:[],position:void 0},e)}function Yu(e){this.exit(e)}function gt(e,n,t,r){const a=t.createTracker(r),o=t.stack.includes("strikethrough")?"~":"~~",i=t.enter("strikethrough");let s=a.move(o);return s+=t.containerPhrasing(e,{...a.current(),before:s,after:"~"}),s+=a.move(o),i(),s}function $u(){return{construct:"strikethrough",markers:["~"],sizes:[2,1]}}function Xu(){return"~"}function Qu(e){return e.length}function Ju(e,n){const t=n||{},r=(t.align||[]).concat(),a=t.stringLength||Qu,o=[],i=[],s=[],u=[];let l=0,c=-1;for(;++c<e.length;){const g=[],T=[];let b=-1;for(e[c].length>l&&(l=e[c].length);++b<e[c].length;){const A=Zu(e[c][b]);if(t.alignDelimiters!==!1){const k=a(A);T[b]=k,(u[b]===void 0||k>u[b])&&(u[b]=k)}g.push(A)}i[c]=g,s[c]=T}let d=-1;if(typeof r=="object"&&"length"in r)for(;++d<l;)o[d]=pr(r[d]);else{const g=pr(r);for(;++d<l;)o[d]=g}d=-1;const p=[],h=[];for(;++d<l;){const g=o[d];let T="",b="";g===99?(T=":",b=":"):g===108?T=":":g===114&&(b=":");let A=t.alignDelimiters===!1?1:Math.max(1,u[d]-T.length-b.length);const k=T+"-".repeat(A)+b;t.alignDelimiters!==!1&&(A=T.length+A+b.length,A>u[d]&&(u[d]=A),h[d]=A),p[d]=k}i.splice(1,0,p),s.splice(1,0,h),c=-1;const m=[];for(;++c<i.length;){const g=i[c],T=s[c],b=t.fillRows===!1?Math.max(1,i[c===1?0:c].length):l;d=-1;const A=[];for(;++d<b;){const k=g[d]||"";let _="",N="";if(t.alignDelimiters!==!1){const x=u[d]-(T[d]||0),O=o[d];if(O===114)_=" ".repeat(x);else if(O===99){const j=x/2;x%2?(_=" ".repeat(j+.5),N=" ".repeat(j-.5)):(_=" ".repeat(j),N=_)}else N=" ".repeat(x)}t.delimiterStart!==!1&&!d&&A.push("|"),t.padding!==!1&&!(t.alignDelimiters===!1&&k==="")&&(t.delimiterStart!==!1||d)&&A.push(" "),t.alignDelimiters!==!1&&A.push(_),A.push(k),t.alignDelimiters!==!1&&A.push(N),t.padding!==!1&&A.push(" "),(t.delimiterEnd!==!1||d!==b-1)&&A.push("|")}m.push(t.delimiterEnd===!1?A.join("").replace(/ +$/,""):A.join(""))}return m.join(`
`)}function Zu(e){return e==null?"":String(e)}function pr(e){const n=typeof e=="string"?e.codePointAt(0):0;return n===67||n===99?99:n===76||n===108?108:n===82||n===114?114:0}const ec=gn(["break","delete","emphasis","footnote","footnoteReference","image","imageReference","inlineCode","inlineMath","link","linkReference","mdxJsxTextElement","mdxTextExpression","strong","text","textDirective"]);function nc(e,n,t,r){const a=t.enter("blockquote"),o=t.createTracker(r);o.move("> "),o.shift(2);const i=t.indentLines(t.containerFlow(e,o.current()),tc);return a(),i}function tc(e,n,t){return">"+(t?"":" ")+e}function rc(e,n){return mr(e,n.inConstruct,!0)&&!mr(e,n.notInConstruct,!1)}function mr(e,n,t){if(typeof n=="string"&&(n=[n]),!n||n.length===0)return t;let r=-1;for(;++r<n.length;)if(e.includes(n[r]))return!0;return!1}function fr(e,n,t,r){let a=-1;for(;++a<t.unsafe.length;){const o=t.unsafe[a];if(o.character===`
`&&!o.before&&!o.after&&rc(t.stack,o))return/[\t ]/.test(r.before)?"":" "}return`\\
`}function ic(e,n){const t=String(e);let r=t.indexOf(n),a=r,o=0,i=0;if(typeof n!="string")throw new TypeError("Expected substring");for(;r!==-1;)r===a?++o>i&&(i=o):o=1,a=r+n.length,r=t.indexOf(n,a);return i}function ac(e,n){return!!(n.options.fences===!1&&e.value&&!e.lang&&/[^\n\r ]/.test(e.value)&&!/^[\t ]*(?:[\n\r]|$)|(?:^|[\n\r])[\t ]*$/.test(e.value))}function oc(e){const n=e.options.fence||"`";if(n!=="`"&&n!=="~")throw new Error("Cannot serialize code with `"+n+"` for `options.fence`, expected `` ` `` or `~`");return n}function sc(e,n,t,r){const a=oc(t),o=e.value||"";if(ac(e,t)){const d=t.enter("codeIndented"),p=t.indentLines(o,lc);return d(),p}const i=t.createTracker(r),s=a.repeat(Math.max(ic(o,a)+1,3)),u=t.enter("codeFenced"),l=a==="`"?"GraveAccent":"Tilde";let c=i.move(s);if(e.lang){const d=t.enter(`codeFencedLang${l}`);c+=i.move(t.safe(e.lang,{before:c,after:" ",encode:["`"],...i.current()})),d()}if(e.lang&&e.meta){const d=t.enter(`codeFencedMeta${l}`);c+=i.move(" "),c+=i.move(t.safe(e.meta,{before:c,after:`
`,encode:["`"],...i.current()})),d()}return c+=i.move(`
`),o&&(c+=i.move(o+`
`)),c+=i.move(s),u(),c}function lc(e,n,t){return(t?"":"    ")+e}function bt(e){const n=e.options.quote||'"';if(n!=='"'&&n!=="'")throw new Error("Cannot serialize title with `"+n+"` for `options.quote`, expected `\"`, or `'`");return n}function uc(e,n,t,r){const a=bt(t),o=a==='"'?"Quote":"Apostrophe",i=t.enter("definition");let s=t.enter("label");const u=t.createTracker(r);let l=u.move("[");return l+=u.move(t.safe(t.associationId(e),{before:l,after:"]",...u.current()})),l+=u.move("]: "),s(),!e.url||/^<|[\0- \u007F]/.test(e.url)?(s=t.enter("destinationLiteral"),l+=u.move("<"),l+=u.move(t.safe(e.url,{before:l,after:">",...u.current()})),l+=u.move(">")):(s=t.enter("destinationRaw"),l+=u.move(t.safe(e.url,{before:l,after:e.title?" ":`
`,...u.current()}))),s(),e.title&&(s=t.enter(`title${o}`),l+=u.move(" "+a),l+=u.move(t.safe(e.title,{before:l,after:a,...u.current()})),l+=u.move(a),s()),i(),l}function cc(e){const n=e.options.emphasis||"*";if(n!=="*"&&n!=="_")throw new Error("Cannot serialize emphasis with `"+n+"` for `options.emphasis`, expected `*`, or `_`");return n}function dn(e){const n=e.codePointAt(0);return n===void 0?"":String.fromCodePoint(n)}function Le(e){const n=e.codePointAt(e.length-2);return n!==void 0&&n>65535?e.slice(-2):e.slice(-1)}function li(e){return"&#x"+e.toString(16).toUpperCase()+";"}function yr(e,n,t){const r=we(e),a=we(n);return r===void 0?a===void 0?t==="_"?{inside:!0,outside:!0}:{inside:!1,outside:!1}:a===1?{inside:!0,outside:!0}:{inside:!1,outside:!0}:r===1?a===void 0?{inside:!1,outside:!1}:a===1?{inside:!0,outside:!0}:{inside:!1,outside:!1}:a===void 0?{inside:!1,outside:!1}:a===1?{inside:!0,outside:!1}:{inside:!1,outside:!1}}function dc(e){if(e.charCodeAt(0)!==60)return;const n=e.charCodeAt(1);if(n===33){const s=e.charCodeAt(2);return s===45?2:s===91?5:X(s)?4:void 0}if(n===63)return 3;const t=n===47,r=t?2:1;let a=r,o=e.charCodeAt(a);if(!X(o))return;for(;o===45||Q(o);)o=e.charCodeAt(++a);const i=e.slice(r,a).toLowerCase();return!t&&o!==47&&Kn.includes(i)?1:Kr.includes(i)?6:7}const ui=new Map([["*",!1],["_",!0]]);function hc(e,n,t){const r=new Set;for(const o of e){const i=t.get(o);if(i&&o.attention&&n.some(s=>s.attention===o.attention))for(const s of i.tokens)r.add(s.attention)}const a=[];for(const o of e)o.attention&&r.delete(o.attention)&&a.push(o.attention);return a.reverse(),a}function ci(e,n,t){const r=[],a=new Map,o=new Map;let i=0;for(;i<e.length;){if(!e[i].attention){i++;continue}const s=e[i].value.charAt(0),u=ui.get(s);let l=i+1;for(;l<e.length&&e[l].attention&&e[l].value.charAt(0)===s;)l++;const c=i?e[i-1].value:n,d=we(c.charCodeAt(c.length-1)),p=we((l<e.length?e[l].value:t).charCodeAt(0)),h=!p||p===2&&!!d,m=!d||d===2&&!!p,g={tokens:e.slice(i,l),markers:[],start:0,end:0,open:u?h&&(!!d||!m):h,close:u?m&&(!!p||!h):m,split:u!==void 0};for(const T of g.tokens){a.set(T,[...g.tokens]),o.set(T,g);let b=T.value.length;for(;b--;)g.markers.push(T)}g.end=g.markers.length,r.push(g),i=l}for(mc(r,a),i=-1;++i<e.length;){const s=a.get(e[i]);if(s)return{attention:hc(e,s,o),index:i}}}function tn(e,n){const t=e[n?0:e.length-1];if(!t||t.attention)return;const r=n?dn(t.value):Le(t.value),a=li(r.codePointAt(0));if(n)t.value=a+t.value.slice(r.length);else{let o=t.value.slice(0,t.value.length-r.length),i=0;for(;o.charCodeAt(o.length-1-i)===92;)i++;i%2&&(o+="\\"),t.value=o+a}}function pc(e,n,t,r,a){for(const o of t.attention){const i=n.get(o)||o.sequences[0];for(const s of o.sequences){if(s===i)continue;const u=new Map(n);u.set(o,s);const l=vn(e,u,r,a),c=ci(l,r,a);if(!c||c.index>t.index)return{chosen:u,mistake:c,tokens:l}}}}function mc(e,n){const t=new Map;for(const r of e){const a=r.tokens[0].value.charAt(0);let o=t.get(a);o||(o=[],t.set(a,o));let i=r.close?o.length:0;for(;i--&&r.start<r.end;){const s=o[i],u=s.end-s.start,l=r.end-r.start;if(r.split?(s.close||r.open)&&l%3&&!((u+l)%3):u!==s.markers.length||u!==l)continue;const c=r.split?u>1&&l>1?2:1:l,d=s.markers.slice(s.end-c,s.end),p=r.markers.slice(r.start,r.start+c),h=d[0],m=p[0];if(h===d[c-1]&&h.value.length===c&&m===p[c-1]&&m.value.length===c&&h.attention===m.attention)n.delete(h),n.delete(m);else{const g=[...new Set([...d,...p])];for(const T of g){const b=n.get(T);b&&b.push(...g)}}s.end-=c,r.start+=c,s.start===s.end&&o.splice(i,1),i=o.length}r.open&&r.start<r.end&&o.push(r)}}function fc(e,n,t){if(n.length===0)throw new Error("Cannot serialize `"+e+"` as attention without markers, expected one or more markers");if(t.length===0)throw new Error("Cannot serialize `"+e+"` as attention without sizes, expected one or more sizes");for(const a of t)if(!Number.isSafeInteger(a)||a<1)throw new Error("Cannot serialize `"+e+"` as attention with `"+a+"` as size, expected positive integer");const r=[];for(const a of n){if(a.length!==1)throw new Error("Cannot serialize `"+e+"` as attention with `"+a+"` as marker, expected a single ascii character");if(!jr(a.charCodeAt(0)))throw new Error("Cannot serialize `"+e+"` as attention with `"+a+"` as marker, expected ascii punctuation");for(const o of t)r.push(a.repeat(o))}return r}function yc(e,n,t){const r=n.indexStack,a=e.children||[],o=[];let i=-1,s=t.before;r.push(-1);let u=n.createTracker(t);for(;++i<a.length;){const l=a[i];let c;if(r[r.length-1]=i,i+1<a.length){let h=n.handle.handlers[a[i+1].type];h&&h.peek&&(h=h.peek),c=h?dn(h(a[i+1],e,n,{before:"",after:"",...u.current()})):""}else c=t.after;const d=o[o.length-1];typeof d=="string"&&(s==="\r"||s===`
`)&&l.type==="html"&&dc(l.value)!==7&&(o[o.length-1]=d.replace(/(\r?\n|\r)$/," "),s=" ",u=n.createTracker(t),u.move(wn(o,t.before,t.after)));const p=n.handle.handlers[l.type];if(p&&p.attention){const h=kt(l,p.attention,n,u);if(!h)continue;o.push(h),s=Le(h.sequences[0])}else{const h=n.handle(l,e,n,{...u.current(),after:c,before:s});if(!h)continue;u.move(h),o.push(h),s=Le(h)}}return r.pop(),o}function kt(e,n,t,r){const{construct:a,markers:o,sizes:i}=n(e,t),s=fc(e.type,o,i),u=s[0],l=t.enter(a),c=t.createTracker(r.current());c.move(u);const d=yc(e,t,{...c.current(),before:u,after:u});if(l(),d.length!==0)return r.move(u),r.move(wn(d,u,u)),r.move(u),{children:d,sequences:s}}function gr(e,n,t,r){let a=vn(e,n,t,r),o=ci(a,t,r);for(;o;){const i=pc(e,n,o,t,r);if(!i)return;n=i.chosen,a=i.tokens,o=i.mistake}return a}function di(e,n,t,r){let a=t,o=-1;for(;++o<e.length;){const i=e[o];if(typeof i=="string"){a="";continue}const s=o===e.length-1?r:"",u=i.sequences.find(function(l){const c=l.charAt(0);return c!==a.charAt(0)&&c!==s.charAt(0)||e.length===1&&ui.has(c)&&l.length>t.length})||i.sequences[0];u!==i.sequences[0]&&n.set(i,u),di(i.children,n,u,u),a=u}}function vn(e,n,t,r){const a=[];let o,i=Le(t),s=-1;for(;++s<e.length;){const u=e[s];if(typeof u=="string"){const k={value:u,attention:void 0};o&&o===dn(u)&&tn([k],!0),o=void 0,a.push(k),k.value&&(i=Le(k.value));continue}const l=n.get(u)||u.sequences[0],c=l.charAt(0),d=e[s+1],p=i,h=dn(d===void 0?r:typeof d=="string"?d:n.get(d)||d.sequences[0]),m=vn(u.children,n,l,l),g=m[0].value,T=yr(p.charCodeAt(p.length-1),g.charCodeAt(0),c);T.inside&&tn(m,!0);const b=Le(m[m.length-1].value),A=yr(h.charCodeAt(0),b.charCodeAt(b.length-1),c);A.inside&&tn(m,!1),T.outside&&p!==`
`&&p!=="\r"&&tn(a,!1),A.outside&&(o=h),a.push({value:l,attention:u},...m,{value:l,attention:u}),i=l.charAt(l.length-1)}return a}function wn(e,n,t){const r=new Map;di(e,r,n,t);const a=(r.size>0?gr(e,r,n,t):void 0)||gr(e,new Map,n,t)||vn(e,new Map,n,t);let o="";for(const i of a)o+=i.value;return o}vt.attention=hi;vt.peek=gc;function vt(e,n,t,r){const a=t.enter("phrasing"),o=kt(e,hi,t,t.createTracker(r)),i=o?wn([o],r.before,r.after):"";return a(),i}function hi(e,n){return{construct:"emphasis",markers:cc(n)==="*"?["*","_"]:["_","*"],sizes:[1]}}function gc(e,n,t){return t.options.emphasis||"*"}function bc(e,n){let t=!1;return kn(e,function(r){if("value"in r&&/\r?\n|\r/.test(r.value)||r.type==="break")return t=!0,Ke}),!!((!e.depth||e.depth<3)&&mn(e)&&(n.options.setext||t))}function kc(e,n,t,r){const a=Math.max(Math.min(6,e.depth||1),1),o=t.createTracker(r);if(bc(e,t)){const d=t.enter("headingSetext"),p=t.enter("phrasing"),h=t.containerPhrasing(e,{...o.current(),before:`
`,after:`
`});return p(),d(),h+`
`+(a===1?"=":"-").repeat(h.length-(Math.max(h.lastIndexOf("\r"),h.lastIndexOf(`
`))+1))}const i="#".repeat(a),s=t.enter("headingAtx"),u=t.enter("phrasing");o.move(i+" ");let l=t.containerPhrasing(e,{before:"# ",after:`
`,...o.current()});const c=l.charCodeAt(0);return(c===9||c===32)&&(l=li(c)+l.slice(1)),l=l?i+" "+l:i,t.options.closeAtx&&(l+=" "+i),u(),s(),l}pi.peek=vc;function pi(e){return e.value||""}function vc(){return"<"}mi.peek=wc;function mi(e,n,t,r){const a=bt(t),o=a==='"'?"Quote":"Apostrophe",i=t.enter("image");let s=t.enter("label");const u=t.createTracker(r);let l=u.move("![");return l+=u.move(t.safe(e.alt,{before:l,after:"]",...u.current()})),l+=u.move("]("),s(),!e.url&&e.title||/^<|[\0- \u007F]/.test(e.url)?(s=t.enter("destinationLiteral"),l+=u.move("<"),l+=u.move(t.safe(e.url,{before:l,after:">",...u.current()})),l+=u.move(">")):(s=t.enter("destinationRaw"),l+=u.move(t.safe(e.url,{before:l,after:e.title?" ":")",...u.current()}))),s(),e.title&&(s=t.enter(`title${o}`),l+=u.move(" "+a),l+=u.move(t.safe(e.title,{before:l,after:a,...u.current()})),l+=u.move(a),s()),l+=u.move(")"),i(),l}function wc(){return"!"}fi.peek=xc;function fi(e,n,t,r){const a=e.referenceType,o=t.enter("imageReference");let i=t.enter("label");const s=t.createTracker(r);let u=s.move("![");const l=t.safe(e.alt,{before:u,after:"]",...s.current()});u+=s.move(l+"]["),i();const c=t.stack;t.stack=c.filter(function(p){return p!=="phrasing"}),i=t.enter("reference");const d=t.safe(t.associationId(e),{before:u,after:"]",...s.current()});return i(),t.stack=c,o(),a==="full"||!l||l!==d?u+=s.move(d+"]"):a==="shortcut"?u=u.slice(0,-1):u+=s.move("]"),u}function xc(){return"!"}yi.peek=Tc;function yi(e,n,t){let r=e.value||"",a="`",o=-1;for(;new RegExp("(^|[^`])"+a+"([^`]|$)").test(r);)a+="`";for(/[^\n\r ]/.test(r)&&(/^[\n\r ]/.test(r)&&/[\n\r ]$/.test(r)||/^`|`$/.test(r))&&(r=" "+r+" ");++o<t.unsafe.length;){const i=t.unsafe[o],s=t.compilePattern(i);if(!i.atBreak)continue;let u;for(;u=s.exec(r);){let l=u.index;r.charCodeAt(l)===10&&r.charCodeAt(l-1)===13&&l--,r=r.slice(0,l)+" "+r.slice(u.index+1)}}return a+r+a}function Tc(){return"`"}function gi(e,n){const t=mn(e);return!!(!n.options.resourceLink&&e.url&&!e.title&&e.children&&e.children.length===1&&e.children[0].type==="text"&&(t===e.url||"mailto:"+t===e.url)&&/^[a-z][+\-.a-z]+:/i.test(e.url)&&!/[\0- <>\u007F]/.test(e.url))}bi.peek=Ac;function bi(e,n,t,r){const a=bt(t),o=a==='"'?"Quote":"Apostrophe",i=t.createTracker(r);if(gi(e,t)){const m=t.stack;t.stack=m.filter(function(b){return b!=="phrasing"});const g=t.enter("autolink");let T=i.move("<");return T+=i.move(t.containerPhrasing(e,{before:T,after:">",...i.current()})),T+=i.move(">"),g(),t.stack=m,T}const s=t.enter("link");let u=t.enter("label"),l=i.move("[");const c=t.containerPhrasing(e,{before:l,after:"](",...i.current()});l+=i.move(c),u(),l+=i.move("](");const d=/^<|[\0- \u007F]/.test(e.url),p=r.before.charAt(r.before.length-1);let h=e.title||void 0;if(!h&&!d&&(p===`
`||p==="\r")){let m=0;for(;m<c.length&&c.charCodeAt(m)!==93;)m+=c.charCodeAt(m)===92?2:1;c.charCodeAt(m+1)===58&&(h="")}return!e.url&&typeof h=="string"||d?(u=t.enter("destinationLiteral"),l+=i.move("<"),l+=i.move(t.safe(e.url,{before:l,after:">",...i.current()})),l+=i.move(">")):(u=t.enter("destinationRaw"),l+=i.move(t.safe(e.url,{before:l,after:typeof h=="string"?" ":")",...i.current()}))),u(),typeof h=="string"&&(u=t.enter(`title${o}`),l+=i.move(" "+a),l+=i.move(t.safe(h,{before:l,after:a,...i.current()})),l+=i.move(a),u()),l+=i.move(")"),s(),l}function Ac(e,n,t){return gi(e,t)?"<":"["}ki.peek=Ec;function ki(e,n,t,r){const a=e.referenceType,o=t.enter("linkReference");let i=t.enter("label");const s=t.createTracker(r);let u=s.move("[");const l=t.containerPhrasing(e,{before:u,after:"]",...s.current()});u+=s.move(l+"]["),i();const c=t.stack;t.stack=c.filter(function(p){return p!=="phrasing"}),i=t.enter("reference");const d=t.safe(t.associationId(e),{before:u,after:"]",...s.current()});return i(),t.stack=c,o(),a==="full"||!l||l!==d?u+=s.move(d+"]"):a==="shortcut"?u=u.slice(0,-1):u+=s.move("]"),u}function Ec(){return"["}function wt(e){const n=e.options.bullet||"*";if(n!=="*"&&n!=="+"&&n!=="-")throw new Error("Cannot serialize items with `"+n+"` for `options.bullet`, expected `*`, `+`, or `-`");return n}function Sc(e){const n=wt(e),t=e.options.bulletOther;if(!t)return n==="*"?"-":"*";if(t!=="*"&&t!=="+"&&t!=="-")throw new Error("Cannot serialize items with `"+t+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(t===n)throw new Error("Expected `bullet` (`"+n+"`) and `bulletOther` (`"+t+"`) to be different");return t}function Ic(e){const n=e.options.bulletOrdered||".";if(n!=="."&&n!==")")throw new Error("Cannot serialize items with `"+n+"` for `options.bulletOrdered`, expected `.` or `)`");return n}function vi(e){const n=e.options.rule||"*";if(n!=="*"&&n!=="-"&&n!=="_")throw new Error("Cannot serialize rules with `"+n+"` for `options.rule`, expected `*`, `-`, or `_`");return n}function _c(e,n,t,r){const a=t.enter("list"),o=t.bulletCurrent;let i=e.ordered?Ic(t):wt(t);const s=e.ordered?i==="."?")":".":Sc(t);let u=n&&t.bulletLastUsed?i===t.bulletLastUsed:!1;if(!e.ordered){const c=e.children?e.children[0]:void 0;if((i==="*"||i==="-")&&c&&(!c.children||!c.children[0])&&t.stack[t.stack.length-1]==="list"&&t.stack[t.stack.length-2]==="listItem"&&t.stack[t.stack.length-3]==="list"&&t.stack[t.stack.length-4]==="listItem"&&t.indexStack[t.indexStack.length-1]===0&&t.indexStack[t.indexStack.length-2]===0&&t.indexStack[t.indexStack.length-3]===0&&(u=!0),vi(t)===i&&c){let d=-1;for(;++d<e.children.length;){const p=e.children[d];if(p&&p.type==="listItem"&&p.children&&p.children[0]&&p.children[0].type==="thematicBreak"){u=!0;break}}}}u&&(i=s),t.bulletCurrent=i;const l=t.containerFlow(e,r);return t.bulletLastUsed=i,t.bulletCurrent=o,a(),l}function Pc(e){const n=e.options.listItemIndent||"one";if(n!=="tab"&&n!=="one"&&n!=="mixed")throw new Error("Cannot serialize items with `"+n+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return n}function Cc(e,n,t,r){const a=Pc(t);let o=t.bulletCurrent||wt(t);n&&n.type==="list"&&n.ordered&&(o=(typeof n.start=="number"&&n.start>-1?n.start:1)+(t.options.incrementListMarker===!1?0:n.children.indexOf(e))+o);let i=o.length+1;(a==="tab"||a==="mixed"&&(n&&n.type==="list"&&n.spread||e.spread))&&(i=Math.ceil(i/4)*4);const s=t.createTracker(r);s.move(o+" ".repeat(i-o.length)),s.shift(i);const u=t.enter("listItem"),l=t.indentLines(t.containerFlow(e,s.current()),c);return u(),l;function c(d,p,h){return p?(h?"":" ".repeat(i))+d:(h?o:o+" ".repeat(i-o.length))+d}}function Rc(e,n,t,r){const a=t.enter("paragraph"),o=t.enter("phrasing"),i=t.containerPhrasing(e,r);return o(),a(),i}function Oc(e,n,t,r){if(!e.children.some(function(s){return ec(s)}))return t.containerFlow(e,r);const o=t.enter("phrasing"),i=t.containerPhrasing(e,r);return o(),i}function Dc(e){const n=e.options.strong||"*";if(n!=="*"&&n!=="_")throw new Error("Cannot serialize strong with `"+n+"` for `options.strong`, expected `*`, or `_`");return n}xt.attention=wi;xt.peek=Lc;function xt(e,n,t,r){const a=t.enter("phrasing"),o=kt(e,wi,t,t.createTracker(r)),i=o?wn([o],r.before,r.after):"";return a(),i}function wi(e,n){return{construct:"strong",markers:Dc(n)==="*"?["*","_"]:["_","*"],sizes:[2]}}function Lc(e,n,t){return t.options.strong||"*"}function Nc(e,n,t,r){const a=n?n.children:[],o=t.indexStack[t.indexStack.length-1];return t.safe(e.value,{...r,afterNode:a[o+1],beforeNode:a[o-1]})}function qc(e){const n=e.options.ruleRepetition||3;if(n<3)throw new Error("Cannot serialize rules with repetition `"+n+"` for `options.ruleRepetition`, expected `3` or more");return n}function Mc(e,n,t){const r=(vi(t)+(t.options.ruleSpaces?" ":"")).repeat(qc(t));return t.options.ruleSpaces?r.slice(0,-1):r}const et={blockquote:nc,break:fr,code:sc,definition:uc,emphasis:vt,hardBreak:fr,heading:kc,html:pi,image:mi,imageReference:fi,inlineCode:yi,link:bi,linkReference:ki,list:_c,listItem:Cc,paragraph:Rc,root:Oc,strong:xt,text:Nc,thematicBreak:Mc};function jc(){return{enter:{table:Uc,tableData:br,tableHeader:br,tableRow:zc},exit:{codeText:Bc,table:Fc,tableData:Un,tableHeader:Un,tableRow:Un}}}function Uc(e){const n=e._align;this.enter({type:"table",align:n.map(function(t){return t==="none"?null:t}),children:[],position:void 0},e),this.data.inTable=!0}function Fc(e){this.exit(e),this.data.inTable=void 0}function zc(e){this.enter({type:"tableRow",children:[],position:void 0},e)}function Un(e){this.exit(e)}function br(e){this.enter({type:"tableCell",children:[],position:void 0},e)}function Bc(e){let n=this.resume();this.data.inTable&&(n=n.replace(/\\([\\|])/g,Hc));const t=this.stack[this.stack.length-1];t.type,t.value=n,this.exit(e)}function Hc(e,n){return n==="|"?n:e}function Vc(e){const n=e||{},{tableCellPadding:t,tablePipeAlign:r,stringLength:a}=n,o=t?" ":"|";return{handlers:{inlineCode:p,table:i,tableCell:u,tableRow:s},join:[Gc],unsafe:[{character:"\r",inConstruct:"tableCell"},{character:`
`,inConstruct:"tableCell"},{atBreak:!0,character:"|",after:"[	 :-]"},{character:"|",inConstruct:"tableCell"},{atBreak:!0,character:":",after:"-"},{atBreak:!0,character:"-",after:"[:|-]"}]};function i(h,m,g,T){const b=c(h,g,T),A=b[0];if(A){let k=h.align?h.align.length:0,_=-1;if(!k)for(;++_<b.length;)b[_].length>k&&(k=b[_].length);for(;A.length<k;)A.push("")}return l(b,h.align)}function s(h,m,g,T){const b=d(h,g,T),A=l([b]);return A.slice(0,A.indexOf(`
`))}function u(h,m,g,T){const b=g.enter("tableCell"),A=g.enter("phrasing"),k=g.containerPhrasing(h,{...T,before:o,after:o});return A(),b(),k}function l(h,m){return Ju(h,{align:m,alignDelimiters:r,fillRows:!1,padding:t,stringLength:a})}function c(h,m,g){const{children:T}=h;let b=-1;const A=[],k=m.enter("table");for(;++b<T.length;)A[b]=d(T[b],m,g);return k(),A}function d(h,m,g){const{children:T}=h;let b=-1;const A=[],k=m.enter("tableRow");for(;++b<T.length;)A[b]=u(T[b],h,m,g);return k(),A}function p(h,m,g){const T=et.inlineCode(h,m,g);if(!g.stack.includes("tableCell"))return T;const b=[];let A=0,k=T.indexOf("|");for(;k!==-1;){let _=k;for(;_>A&&T.charCodeAt(_-1)===92;)_--;b.push(T.slice(A,k)),(k-_)%2===0&&b.push("\\"),A=k,k=T.indexOf("|",k+1)}return b.push(T.slice(A)),b.join("")}}function Gc(e,n,t,r){if(e.type==="table"&&t.type==="listItem"&&t.spread===!1&&(n.type==="definition"||n.type==="heading"&&Wc(n,r)||n.type==="paragraph"||n.type==="table"))return 1}function Wc(e,n){let t=!1;return kn(e,function(r){if(r.type==="break"||"value"in r&&/\r?\n|\r/.test(r.value))return t=!0,Ke}),!!((!e.depth||e.depth<3)&&mn(e)&&(n.options.setext||t))}function Kc(){return{exit:{taskListCheckValueChecked:kr,taskListCheckValueUnchecked:kr,paragraph:$c}}}function Yc(){return{handlers:{paragraph:Xc},join:[Qc]}}function kr(e){const n=this.stack[this.stack.length-2];n.type,n.checked=e.type==="taskListCheckValueChecked"}function $c(e){const n=this.stack[this.stack.length-2];if(n&&n.type==="listItem"&&typeof n.checked=="boolean"){const t=this.stack[this.stack.length-1];t.type;const r=t.children[0];if(r&&r.type==="text"){const a=n.children;let o=-1,i;for(;++o<a.length;){const s=a[o];if(s.type==="paragraph"){i=s;break}}i===t&&(r.value=r.value.slice(1),r.value.length===0?t.children.shift():t.position&&r.position&&typeof r.position.start.offset=="number"&&(r.position.start.column++,r.position.start.offset++,t.position.start={...r.position.start}))}}this.exit(e)}function Xc(e,n,t,r){if(!n||n.type!=="listItem"||xi(n)!==e)return et.paragraph(e,n,t,r);const a="["+(n.checked?"x":" ")+"] ",o=t.createTracker(r);o.move(a);const i=et.paragraph(e.children.length>0?e:{type:"paragraph",children:[{type:"text",value:" "}]},n,t,{...r,...o.current()});return a+i}function Qc(e,n,t){if(!(e.type==="definition"&&t.type==="listItem"))return;const r=xi(t);if(r&&t.children.indexOf(e)<t.children.indexOf(r))return 0}function xi(e){if(typeof e.checked=="boolean")for(const n of e.children){if(n.type==="paragraph")return n;if(n.type!=="definition")return}}function Jc(){return[gu(),zu(),Gu(),jc(),Kc()]}function Zc(e){return{extensions:[bu(),Bu(e),Wu(),Vc(e),Yc()]}}const ed={tokenize:od,partial:!0},Ti={tokenize:sd,partial:!0},Ai={tokenize:ld,partial:!0},Ei={tokenize:ud,partial:!0},nd={tokenize:cd,partial:!0},Si={name:"wwwAutolink",tokenize:id,previous:_i},Ii={name:"protocolAutolink",tokenize:ad,previous:Pi},be={name:"emailAutolink",tokenize:rd,previous:Ci},me={};function td(){return{text:me}}let Te=48;for(;Te<123;)me[Te]=be,Te++,Te===58?Te=65:Te===91&&(Te=97);me[43]=be;me[45]=be;me[46]=be;me[95]=be;me[72]=[be,Ii];me[104]=[be,Ii];me[87]=[be,Si];me[119]=[be,Si];function rd(e,n,t){const r=this;let a,o;return i;function i(d){return!nt(d)||!Ci.call(r,r.previous)||Tt(r.events)?t(d):(e.enter("literalAutolink"),e.enter("literalAutolinkEmail"),s(d))}function s(d){return nt(d)?(e.consume(d),s):d===64?(e.consume(d),u):t(d)}function u(d){return d===46?e.check(nd,c,l)(d):d===45||d===95||Q(d)?(o=!0,e.consume(d),u):c(d)}function l(d){return e.consume(d),a=!0,u}function c(d){return o&&a&&X(r.previous)?(e.exit("literalAutolinkEmail"),e.exit("literalAutolink"),n(d)):t(d)}}function id(e,n,t){const r=this;return a;function a(i){return i!==87&&i!==119||!_i.call(r,r.previous)||Tt(r.events)?t(i):(e.enter("literalAutolink"),e.enter("literalAutolinkWww"),e.check(ed,e.attempt(Ti,e.attempt(Ai,o),t),t)(i))}function o(i){return e.exit("literalAutolinkWww"),e.exit("literalAutolink"),n(i)}}function ad(e,n,t){const r=this;let a="",o=!1;return i;function i(d){return(d===72||d===104)&&Pi.call(r,r.previous)&&!Tt(r.events)?(e.enter("literalAutolink"),e.enter("literalAutolinkHttp"),a+=String.fromCodePoint(d),e.consume(d),s):t(d)}function s(d){if(X(d)&&a.length<5)return a+=String.fromCodePoint(d),e.consume(d),s;if(d===58){const p=a.toLowerCase();if(p==="http"||p==="https")return e.consume(d),u}return t(d)}function u(d){return d===47?(e.consume(d),o?l:(o=!0,u)):t(d)}function l(d){return d===null||sn(d)||H(d)||Se(d)||Xe(d)?t(d):e.attempt(Ti,e.attempt(Ai,c),t)(d)}function c(d){return e.exit("literalAutolinkHttp"),e.exit("literalAutolink"),n(d)}}function od(e,n,t){let r=0;return a;function a(i){return(i===87||i===119)&&r<3?(r++,e.consume(i),a):i===46&&r===3?(e.consume(i),o):t(i)}function o(i){return i===null?t(i):n(i)}}function sd(e,n,t){let r,a,o;return i;function i(l){return l===46||l===95?e.check(Ei,u,s)(l):l===null||H(l)||Se(l)||l!==45&&Xe(l)?u(l):(o=!0,e.consume(l),i)}function s(l){return l===95?r=!0:(a=r,r=void 0),e.consume(l),i}function u(l){return a||r||!o?t(l):n(l)}}function ld(e,n){let t=0,r=0;return a;function a(i){return i===40?(t++,e.consume(i),a):i===41&&r<t?o(i):i===33||i===34||i===38||i===39||i===41||i===42||i===44||i===46||i===58||i===59||i===60||i===63||i===93||i===95||i===126?e.check(Ei,n,o)(i):i===null||H(i)||Se(i)?n(i):(e.consume(i),a)}function o(i){return i===41&&r++,e.consume(i),a}}function ud(e,n,t){return r;function r(s){return s===33||s===34||s===39||s===41||s===42||s===44||s===46||s===58||s===59||s===63||s===95||s===126?(e.consume(s),r):s===38?(e.consume(s),o):s===93?(e.consume(s),a):s===60||s===null||H(s)||Se(s)?n(s):t(s)}function a(s){return s===null||s===40||s===91||H(s)||Se(s)?n(s):r(s)}function o(s){return X(s)?i(s):t(s)}function i(s){return s===59?(e.consume(s),r):X(s)?(e.consume(s),i):t(s)}}function cd(e,n,t){return r;function r(o){return e.consume(o),a}function a(o){return Q(o)?t(o):n(o)}}function _i(e){return e===null||e===40||e===42||e===95||e===91||e===93||e===126||H(e)}function Pi(e){return!X(e)}function Ci(e){return!(e===47||nt(e))}function nt(e){return e===43||e===45||e===46||e===95||Q(e)}function Tt(e){let n=e.length,t=!1;for(;n--;){const r=e[n][1];if((r.type==="labelLink"||r.type==="labelImage")&&!r._balanced){t=!0;break}if(r._gfmAutolinkLiteralWalkedInto){t=!1;break}}return e.length>0&&!t&&(e[e.length-1][1]._gfmAutolinkLiteralWalkedInto=!0),t}const dd={tokenize:kd,partial:!0};function hd(){return{document:{91:{name:"gfmFootnoteDefinition",tokenize:yd,continuation:{tokenize:gd},exit:bd}},text:{91:{name:"gfmFootnoteCall",tokenize:fd},93:{name:"gfmPotentialFootnoteCall",add:"after",tokenize:pd,resolveTo:md}}}}function pd(e,n,t){const r=this;let a=r.events.length;const o=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]);let i;for(;a--;){const u=r.events[a][1];if(u.type==="labelImage"){i=u;break}if(u.type==="gfmFootnoteCall"||u.type==="labelLink"||u.type==="label"||u.type==="image"||u.type==="link")break}return s;function s(u){if(!i||!i._balanced)return t(u);const l=de(r.sliceSerialize({start:i.end,end:r.now()}));return l.codePointAt(0)!==94||!o.includes(l.slice(1))?t(u):(e.enter("gfmFootnoteCallLabelMarker"),e.consume(u),e.exit("gfmFootnoteCallLabelMarker"),n(u))}}function md(e,n){let t=e.length;for(;t--;)if(e[t][1].type==="labelImage"&&e[t][0]==="enter"){e[t][1];break}e[t+1][1].type="data",e[t+3][1].type="gfmFootnoteCallLabelMarker";const r={type:"gfmFootnoteCall",start:Object.assign({},e[t+3][1].start),end:Object.assign({},e[e.length-1][1].end)},a={type:"gfmFootnoteCallMarker",start:Object.assign({},e[t+3][1].end),end:Object.assign({},e[t+3][1].end)};a.end.column++,a.end.offset++,a.end._bufferIndex++;const o={type:"gfmFootnoteCallString",start:Object.assign({},a.end),end:Object.assign({},e[e.length-1][1].start)},i={type:"chunkString",contentType:"string",start:Object.assign({},o.start),end:Object.assign({},o.end)},s=[e[t+1],e[t+2],["enter",r,n],e[t+3],e[t+4],["enter",a,n],["exit",a,n],["enter",o,n],["enter",i,n],["exit",i,n],["exit",o,n],e[e.length-2],e[e.length-1],["exit",r,n]];return e.splice(t,e.length-t+1,...s),e}function fd(e,n,t){const r=this,a=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]);let o=0,i;return s;function s(d){return e.enter("gfmFootnoteCall"),e.enter("gfmFootnoteCallLabelMarker"),e.consume(d),e.exit("gfmFootnoteCallLabelMarker"),u}function u(d){return d!==94?t(d):(e.enter("gfmFootnoteCallMarker"),e.consume(d),e.exit("gfmFootnoteCallMarker"),e.enter("gfmFootnoteCallString"),e.enter("chunkString").contentType="string",l)}function l(d){if(o>999||d===93&&!i||d===null||d===91||H(d))return t(d);if(d===93){e.exit("chunkString");const p=e.exit("gfmFootnoteCallString");return a.includes(de(r.sliceSerialize(p)))?(e.enter("gfmFootnoteCallLabelMarker"),e.consume(d),e.exit("gfmFootnoteCallLabelMarker"),e.exit("gfmFootnoteCall"),n):t(d)}return H(d)||(i=!0),o++,e.consume(d),d===92?c:l}function c(d){return d===91||d===92||d===93?(e.consume(d),o++,l):l(d)}}function yd(e,n,t){const r=this,a=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]);let o,i=0,s;return u;function u(m){return e.enter("gfmFootnoteDefinition")._container=!0,e.enter("gfmFootnoteDefinitionLabel"),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(m),e.exit("gfmFootnoteDefinitionLabelMarker"),l}function l(m){return m===94?(e.enter("gfmFootnoteDefinitionMarker"),e.consume(m),e.exit("gfmFootnoteDefinitionMarker"),e.enter("gfmFootnoteDefinitionLabelString"),e.enter("chunkString").contentType="string",c):t(m)}function c(m){if(i>999||m===93&&!s||m===null||m===91||H(m))return t(m);if(m===93){e.exit("chunkString");const g=e.exit("gfmFootnoteDefinitionLabelString");return o=de(r.sliceSerialize(g)),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(m),e.exit("gfmFootnoteDefinitionLabelMarker"),e.exit("gfmFootnoteDefinitionLabel"),p}return H(m)||(s=!0),i++,e.consume(m),m===92?d:c}function d(m){return m===91||m===92||m===93?(e.consume(m),i++,c):c(m)}function p(m){return m===58?(e.enter("definitionMarker"),e.consume(m),e.exit("definitionMarker"),a.includes(o)||a.push(o),F(e,h,"gfmFootnoteDefinitionWhitespace")):t(m)}function h(m){return n(m)}}function gd(e,n,t){return e.check(Qe,n,e.attempt(dd,n,t))}function bd(e){e.exit("gfmFootnoteDefinition")}function kd(e,n,t){const r=this;return F(e,a,"gfmFootnoteDefinitionIndent",5);function a(o){const i=r.events[r.events.length-1];return i&&i[1].type==="gfmFootnoteDefinitionIndent"&&i[2].sliceSerialize(i[1],!0).length===4?n(o):t(o)}}function vd(e){let t=(e||{}).singleTilde;const r={name:"strikethrough",tokenize:o,resolveAll:a};return t==null&&(t=!0),{text:{126:r},insideSpan:{null:[r]},attentionMarkers:{null:[126]}};function a(i,s){let u=-1;for(;++u<i.length;)if(i[u][0]==="enter"&&i[u][1].type==="strikethroughSequenceTemporary"&&i[u][1]._close){let l=u;for(;l--;)if(i[l][0]==="exit"&&i[l][1].type==="strikethroughSequenceTemporary"&&i[l][1]._open&&i[u][1].end.offset-i[u][1].start.offset===i[l][1].end.offset-i[l][1].start.offset){i[u][1].type="strikethroughSequence",i[l][1].type="strikethroughSequence";const c={type:"strikethrough",start:Object.assign({},i[l][1].start),end:Object.assign({},i[u][1].end)},d={type:"strikethroughText",start:Object.assign({},i[l][1].end),end:Object.assign({},i[u][1].start)},p=[["enter",c,s],["enter",i[l][1],s],["exit",i[l][1],s],["enter",d,s]],h=s.parser.constructs.insideSpan.null;h&&ce(p,p.length,0,fn(h,i.slice(l+1,u),s)),ce(p,p.length,0,[["exit",d,s],["enter",i[u][1],s],["exit",i[u][1],s],["exit",c,s]]),ce(i,l-1,u-l+3,p),u=l+p.length-2;break}}for(u=-1;++u<i.length;)i[u][1].type==="strikethroughSequenceTemporary"&&(i[u][1].type="data");return i}function o(i,s,u){const l=this.previous,c=this.events;let d=0;return p;function p(m){return l===126&&c[c.length-1][1].type!=="characterEscape"?u(m):(i.enter("strikethroughSequenceTemporary"),h(m))}function h(m){const g=we(l);if(m===126)return d>1?u(m):(i.consume(m),d++,h);if(d<2&&!t)return u(m);const T=i.exit("strikethroughSequenceTemporary"),b=we(m);return T._open=!b||b===2&&!!g,T._close=!g||g===2&&!!b,s(m)}}}class wd{constructor(){this.map=[],this.index=new Map}add(n,t,r){xd(this,n,t,r)}consume(n){if(this.map.sort(function(o,i){return o[0]-i[0]}),this.map.length===0)return;let t=this.map.length;const r=[];for(;t>0;)t-=1,r.push(n.slice(this.map[t][0]+this.map[t][1]),this.map[t][2]),n.length=this.map[t][0];r.push(n.slice()),n.length=0;let a=r.pop();for(;a;){for(const o of a)n.push(o);a=r.pop()}this.map.length=0,this.index.clear()}}function xd(e,n,t,r){if(t===0&&r.length===0)return;const a=e.index.get(n);if(a){a[1]+=t,a[2].push(...r);return}const o=[n,t,r];e.map.push(o),e.index.set(n,o)}function Td(e,n){let t=!1;const r=[];for(;n<e.length;){const a=e[n];if(t){if(a[0]==="enter")a[1].type==="tableContent"&&r.push(e[n+1][1].type==="tableDelimiterMarker"?"left":"none");else if(a[1].type==="tableContent"){if(e[n-1][1].type==="tableDelimiterMarker"){const o=r.length-1;r[o]=r[o]==="left"?"center":"right"}}else if(a[1].type==="tableDelimiterRow")break}else a[0]==="enter"&&a[1].type==="tableDelimiterRow"&&(t=!0);n+=1}return r}function Ad(){return{flow:{null:{name:"table",tokenize:Ed,resolveAll:Sd}}}}function Ed(e,n,t){const r=this;let a=0,o=0,i;return s;function s(v){let I=r.events.length-1;for(;I>-1;){const{type:G}=r.events[I][1];if(G==="lineEnding"||G==="linePrefix")I--;else break}const R=I>-1?r.events[I][1].type:null,z=R==="tableHead"||R==="tableRow"?x:u;return z===x&&r.parser.lazy[r.now().line]?t(v):z(v)}function u(v){return e.enter("tableHead"),e.enter("tableRow"),l(v)}function l(v){return v===124||(i=!0,o+=1),c(v)}function c(v){return v===null?t(v):C(v)?o>1?(o=0,r.interrupt=!0,e.exit("tableRow"),e.enter("lineEnding"),e.consume(v),e.exit("lineEnding"),h):t(v):M(v)?F(e,c,"whitespace")(v):(o+=1,i&&(i=!1,a+=1),v===124?(e.enter("tableCellDivider"),e.consume(v),e.exit("tableCellDivider"),i=!0,c):(e.enter("data"),d(v)))}function d(v){return v===null||v===124||H(v)?(e.exit("data"),c(v)):(e.consume(v),v===92?p:d)}function p(v){return v===92||v===124?(e.consume(v),d):d(v)}function h(v){return r.interrupt=!1,r.parser.lazy[r.now().line]?t(v):(e.enter("tableDelimiterRow"),i=!1,M(v)?F(e,m,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(v):m(v))}function m(v){return v===45||v===58?T(v):v===124?(i=!0,e.enter("tableCellDivider"),e.consume(v),e.exit("tableCellDivider"),g):N(v)}function g(v){return M(v)?F(e,T,"whitespace")(v):T(v)}function T(v){return v===58?(o+=1,i=!0,e.enter("tableDelimiterMarker"),e.consume(v),e.exit("tableDelimiterMarker"),b):v===45?(o+=1,b(v)):v===null||C(v)?_(v):N(v)}function b(v){return v===45?(e.enter("tableDelimiterFiller"),A(v)):N(v)}function A(v){return v===45?(e.consume(v),A):v===58?(i=!0,e.exit("tableDelimiterFiller"),e.enter("tableDelimiterMarker"),e.consume(v),e.exit("tableDelimiterMarker"),k):(e.exit("tableDelimiterFiller"),k(v))}function k(v){return M(v)?F(e,_,"whitespace")(v):_(v)}function _(v){return v===124?m(v):v===null||C(v)?!i||a!==o?N(v):(e.exit("tableDelimiterRow"),e.exit("tableHead"),n(v)):N(v)}function N(v){return t(v)}function x(v){return e.enter("tableRow"),O(v)}function O(v){return v===124?(e.enter("tableCellDivider"),e.consume(v),e.exit("tableCellDivider"),O):v===null||C(v)?(e.exit("tableRow"),n(v)):M(v)?F(e,O,"whitespace")(v):(e.enter("data"),j(v))}function j(v){return v===null||v===124||H(v)?(e.exit("data"),O(v)):(e.consume(v),v===92?W:j)}function W(v){return v===92||v===124?(e.consume(v),j):j(v)}}function Sd(e,n){let t=-1,r=!0,a=0,o=[0,0,0,0],i=[0,0,0,0],s=!1,u=0,l,c,d;const p=new wd;for(;++t<e.length;){const h=e[t],m=h[1];h[0]==="enter"?m.type==="tableHead"?(s=!1,u!==0&&(vr(p,n,u,l,c),c=void 0,u=0),l={type:"table",start:Object.assign({},m.start),end:Object.assign({},m.end)},p.add(t,0,[["enter",l,n]])):m.type==="tableRow"||m.type==="tableDelimiterRow"?(r=!0,d=void 0,o=[0,0,0,0],i=[0,t+1,0,0],s&&(s=!1,c={type:"tableBody",start:Object.assign({},m.start),end:Object.assign({},m.end)},p.add(t,0,[["enter",c,n]])),a=m.type==="tableDelimiterRow"?2:c?3:1):a&&(m.type==="data"||m.type==="tableDelimiterMarker"||m.type==="tableDelimiterFiller")?(r=!1,i[2]===0&&(o[1]!==0&&(i[0]=i[1],d=rn(p,n,o,a,void 0,d),o=[0,0,0,0]),i[2]=t)):m.type==="tableCellDivider"&&(r?r=!1:(o[1]!==0&&(i[0]=i[1],d=rn(p,n,o,a,void 0,d)),o=i,i=[o[1],t,0,0])):m.type==="tableHead"?(s=!0,u=t):m.type==="tableRow"||m.type==="tableDelimiterRow"?(u=t,o[1]!==0?(i[0]=i[1],d=rn(p,n,o,a,t,d)):i[1]!==0&&(d=rn(p,n,i,a,t,d)),a=0):a&&(m.type==="data"||m.type==="tableDelimiterMarker"||m.type==="tableDelimiterFiller")&&(i[3]=t)}for(u!==0&&vr(p,n,u,l,c),p.consume(n.events),t=-1;++t<n.events.length;){const h=n.events[t];h[0]==="enter"&&h[1].type==="table"&&(h[1]._align=Td(n.events,t))}return e}function rn(e,n,t,r,a,o){const i=r===1?"tableHeader":r===2?"tableDelimiter":"tableData",s="tableContent";t[0]!==0&&(o.end=Object.assign({},Oe(n.events,t[0])),e.add(t[0],0,[["exit",o,n]]));const u=Oe(n.events,t[1]);if(o={type:i,start:Object.assign({},u),end:Object.assign({},u)},e.add(t[1],0,[["enter",o,n]]),t[2]!==0){const l=Oe(n.events,t[2]),c=Oe(n.events,t[3]),d={type:s,start:Object.assign({},l),end:Object.assign({},c)};if(e.add(t[2],0,[["enter",d,n]]),r!==2){const p=n.events[t[2]],h=n.events[t[3]];if(p[1].end=Object.assign({},h[1].end),p[1].type="chunkText",p[1].contentType="text",t[3]>t[2]+1){const m=t[2]+1,g=t[3]-t[2]-1;e.add(m,g,[])}}e.add(t[3]+1,0,[["exit",d,n]])}return a!==void 0&&(o.end=Object.assign({},Oe(n.events,a)),e.add(a,0,[["exit",o,n]]),o=void 0),o}function vr(e,n,t,r,a){const o=[],i=Oe(n.events,t);a&&(a.end=Object.assign({},i),o.push(["exit",a,n])),r.end=Object.assign({},i),o.push(["exit",r,n]),e.add(t+1,0,o)}function Oe(e,n){const t=e[n],r=t[0]==="enter"?"start":"end";return t[1][r]}const Id={name:"tasklistCheck",tokenize:Pd};function _d(){return{text:{91:Id}}}function Pd(e,n,t){const r=this;return a;function a(u){return r.previous!==null||!r._gfmTasklistFirstContentOfListItem?t(u):(e.enter("taskListCheck"),e.enter("taskListCheckMarker"),e.consume(u),e.exit("taskListCheckMarker"),o)}function o(u){return H(u)?(e.enter("taskListCheckValueUnchecked"),e.consume(u),e.exit("taskListCheckValueUnchecked"),i):u===88||u===120?(e.enter("taskListCheckValueChecked"),e.consume(u),e.exit("taskListCheckValueChecked"),i):t(u)}function i(u){return u===93?(e.enter("taskListCheckMarker"),e.consume(u),e.exit("taskListCheckMarker"),e.exit("taskListCheck"),s):t(u)}function s(u){return C(u)?n(u):M(u)?e.check({tokenize:Cd},n,t)(u):t(u)}}function Cd(e,n,t){return F(e,r,"whitespace");function r(a){return a===null?t(a):n(a)}}function Rd(e){return qr([td(),hd(),vd(e),Ad(),_d()])}const Od={};function Dd(e){const n=this,t=e||Od,r=n.data(),a=r.micromarkExtensions||(r.micromarkExtensions=[]),o=r.fromMarkdownExtensions||(r.fromMarkdownExtensions=[]),i=r.toMarkdownExtensions||(r.toMarkdownExtensions=[]);a.push(Rd(t)),o.push(Jc()),i.push(Zc(t))}function tt(e){return e.replace(/<[^>]+>/g,"").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/[`*_~]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}function Ld(e){const n=[];let t=!1;for(const r of e.split(`
`)){if(/^\s*```/.test(r)){t=!t;continue}if(t)continue;const a=/^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(r);if(!a)continue;const o=a[2].replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/[`*_~]/g,"").trim();o&&n.push({id:tt(o),text:o,level:a[1].length})}return n}function wr(e){return e.replace(/```[\s\S]*?```/g,n=>n.replace(/```\w*/g," ")).replace(/!\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/^[ \t]*>\s?/gm,"").replace(/^#{1,6}\s+/gm,"").replace(/[`*_~|]/g," ").replace(/[ \t]+/g," ").replace(/\n{2,}/g," ").trim()}function Nd(e,n,t=24){const r=n.trim().toLowerCase().split(/\s+/).filter(Boolean);if(!r.length)return[];const a=[];for(const o of e)for(const i of o.pages){const s=`${i.title}
${i.summary}
${wr(i.body)}`.toLowerCase();if(!r.every(d=>s.includes(d)))continue;const u=wr(i.body),l=Math.max(0,u.toLowerCase().indexOf(r[0])-60),c=u.slice(l,l+180).trim();if(a.push({tabId:o.id,tabLabel:o.label,pageId:i.id,title:i.title,summary:i.summary,snippet:c}),a.length>=t)return a}return a}const qd=`RealmStack is a multi-tenant backend for game teams. One shared runtime serves many game
projects: each project is a tenant with its own environments, configuration, players,
economy, progression, leaderboards and live content. You configure the rules in a
dashboard, publish an immutable configuration version, and your game talks to a stable
HTTP API.

The platform is built for the part of a live game that is tedious to rebuild: accounts,
inventory, currency, XP, rankings, achievements, quests, cloud saves and moderation. It
is deliberately not a game server. It does not run matchmaking, realtime play, chat,
payments or anti-cheat.

![The RealmStack dashboard with player activity, concurrent players and daily active players](./screenshots/dashboard.jpg)

## What is in the box

| Area | What it provides |
|---|---|
| Tenancy | Projects, development/production environments, revocable server credentials |
| Identity | Player registration and login, short-lived access tokens, rotating refresh tokens, profiles |
| Inventory | Item definitions, stack limits, stacks, equipment slots, atomic consume/equip |
| Economy | Currency definitions, non-negative balances, credit/spend, complete ledger |
| Progression | Versioned XP curves, per-player version pinning, level calculation |
| Leaderboards | Higher/lower boards, seasons, best-score ranking, deterministic ties, rank |
| Stats and flags | Server-reported counters and one-off facts with an immutable ledger |
| Achievements | Passive goals over a closed condition set, hidden masking, one-time claims |
| Quests | Ordered stages, chains, prerequisites, daily/weekly periods, windows, claims |
| Cloud saves | Named JSON slots with optimistic version checks |
| Player management | Dashboard lookup, inspection and every game action on a player's behalf |
| Moderation | Bans with a reason, optional expiry, history and session revocation |
| Activity | Concurrent and daily active players derived from session issuance |
| AI assistant | Optional BYOK drafting of configuration proposals; a human publishes |

## The two repositories

\`\`\`text
Game Backend Projects/
├── realmstack-backend/     Go API, migrations, OpenAPI contract, load tests
└── realmstack-frontend/    React dashboard, docs, integrated Docker Compose
\`\`\`

The backend owns \`api/openapi.yaml\`, the contract. The frontend generates its TypeScript
client from it and owns the full-stack Compose file. They are separate Git repositories
with their own CI. Keep them as sibling folders.

## How a request flows

\`\`\`text
client or dashboard
      │  Authorization: Bearer <player|user token>
      │  or X-Server-Credential: <prefix.secret>
      ▼
Gin middleware ── authenticate ── resolve project + environment scope
      │
      ▼
domain handler ── validate ── Mutate (idempotency + transaction)
      │                           ├── balance / stack / state update
      │                           ├── immutable ledger row
      │                           └── derived tables (best score, goal totals)
      ▼
{ "data": ..., "meta": { "request_id": "..." } }
\`\`\`

Scope always comes from the authenticated principal, never from a caller-supplied
\`project_id\` in JSON. A UUID is never authorization on its own. A player outside the
credential's environment is a \`404\`, not a \`403\`.

## Reading this documentation

- **Overview** explains the model and gets a project running.
- **Feature guides** describe each service and the rules it enforces.
- **API reference** lists every route, auth style, request shape and error code.
- **Deployment** covers local Compose, configuration, production and operations.
- **Reference** covers security, engine integration, the FAQ and current limits.

The tabs are available inside the dashboard and at the public \`#/docs\` page. A copy of
the OpenAPI contract is available for download from the sidebar of the API reference.

![The documentation page with search, category tabs, page navigation and the API reference](./screenshots/docs-page.jpg)

## License

RealmStack is released under the Apache License 2.0. See the \`LICENSE\` and \`NOTICE\` files
in either repository.
`,Md=`This page takes you from a clean checkout to a running dashboard and your first API
calls. It assumes Docker Desktop; running from source is covered at the end.

## 1. Start the full demo

From \`realmstack-frontend/\` (it builds the API from the sibling backend folder):

\`\`\`sh
cp .env.example .env
docker compose up -d --build --wait
\`\`\`

| Service | URL |
|---|---|
| Dashboard | http://localhost:5174 |
| API | http://localhost:8080 |
| Health check | http://localhost:8080/healthz |
| PostgreSQL | \`127.0.0.1:5434\` |

The stack is the Compose project \`realmstack\`; containers are \`realmstack-db-1\`,
\`realmstack-api-1\` and \`realmstack-web-1\`. Ports are bound to loopback.

The local seed is enabled only when \`APP_ENV=local\` and \`DEMO_MODE=true\`:

| Purpose | Value |
|---|---|
| Dashboard login | \`admin@realmstack.local\` / \`RealmStackLocal!2026\` |
| Clean-workspace login | \`admin\` / \`RealmStackLocal!2026\` (no projects) |
| Player login | \`player@realmstack.local\` / \`PlayerLocal!2026\` |
| Public environment ID | \`pub_realmstack_demo_dev\` |
| Demo server credential | \`rs_demo.realmstack-local-server-secret\` |

These are demo-only values. Never reuse them outside a disposable local environment.

> The seed publishes version 1 only on an empty database and never overwrites your draft.
> To start over with fresh demo content, run \`docker compose down -v\`. This deletes the
> demo database.

If host port 8080 is already in use, set \`API_PORT\` (for example \`API_PORT=8090\`) in
\`.env\`. The dashboard proxies \`/v1\` to the API inside Compose, so the browser still only
needs the web port.

## 2. Publish something

1. Sign in to the dashboard.
2. Pick the demo project and the **development** environment.
3. Open **Project settings** and note the public environment ID and any server
   credentials.
4. Open **Inventory & economy**, **Progression**, **Stats & flags**, **Achievements** and
   **Quests** to see the seeded configuration.
5. Publishing is explicit: edits change the draft only. Use **Publish configuration** in
   Project settings when the draft is valid.

Runtime routes read only the published configuration. A player cannot receive an item
that exists only in the draft.

## 3. Register or sign in a player

The public environment identifier selects the tenant. Internal UUIDs are not accepted for
registration or login.

\`\`\`bash
curl -s http://localhost:8080/v1/players/register \\
  -H 'Content-Type: application/json' \\
  -d '{
    "public_environment_id": "pub_realmstack_demo_dev",
    "email": "new.player@example.com",
    "password": "A-long-player-password",
    "display_name": "New Player"
  }'
\`\`\`

The response contains a player object, a short-lived \`access_token\` and an opaque
\`refresh_token\`. Send the access token as \`Authorization: Bearer <token>\`.

\`\`\`bash
curl -s http://localhost:8080/v1/players/login \\
  -H 'Content-Type: application/json' \\
  -d '{
    "public_environment_id": "pub_realmstack_demo_dev",
    "email": "player@realmstack.local",
    "password": "PlayerLocal!2026"
  }'
\`\`\`

The dashboard's **Test client** does the same thing: it registers or signs in a demo
player the way a game client would, so you have players to manage under **Players**.

![The Test client for registering or signing in a demo player](./screenshots/test-client.jpg)

## 4. Make a trusted write

Only a server credential may grant items, credit currency, award XP, increment stats or
set flags. The demo credential is valid only in the local stack.

\`\`\`bash
PLAYER_ID='<player id from login>'

curl -s "http://localhost:8080/v1/server/players/$PLAYER_ID/items/grant" \\
  -H 'X-Server-Credential: rs_demo.realmstack-local-server-secret' \\
  -H 'Idempotency-Key: starter-sword-1' \\
  -H 'Content-Type: application/json' \\
  -d '{"item_key":"iron_sword","quantity":1,"reason":"new_player","reference":"starter"}'
\`\`\`

Every write in this documentation needs its own \`Idempotency-Key\`. Reusing a key with the
same payload returns the original result; reusing it with a different payload is a \`409\`.

Read the player's inventory back with their access token:

\`\`\`bash
curl -s http://localhost:8080/v1/players/me/inventory \\
  -H "Authorization: Bearer $PLAYER_TOKEN"
\`\`\`

## 5. Try the rest of the loop

\`\`\`bash
# Credit currency (server)
curl -s "http://localhost:8080/v1/server/players/$PLAYER_ID/currency/credit" \\
  -H 'X-Server-Credential: rs_demo.realmstack-local-server-secret' \\
  -H 'Idempotency-Key: welcome-credits-1' -H 'Content-Type: application/json' \\
  -d '{"currency_key":"credits","amount":250,"reason":"welcome"}'

# Award XP (server)
curl -s "http://localhost:8080/v1/server/players/$PLAYER_ID/xp/award" \\
  -H 'X-Server-Credential: rs_demo.realmstack-local-server-secret' \\
  -H 'Idempotency-Key: first-xp-1' -H 'Content-Type: application/json' \\
  -d '{"amount":120,"reason":"tutorial"}'

# Submit a score (player)
curl -s http://localhost:8080/v1/leaderboards/global/scores \\
  -H "Authorization: Bearer $PLAYER_TOKEN" \\
  -H 'Idempotency-Key: score-1' -H 'Content-Type: application/json' \\
  -d '{"score":18450}'

# Read the board (public scope)
curl -s 'http://localhost:8080/v1/leaderboards/global?environment_id=pub_realmstack_demo_dev&limit=10'
\`\`\`

Achievements evaluate from the ledgers, so an achievement whose conditions are now met
shows as \`completed\` and can be claimed exactly once. Quests must be accepted before
their windows start counting. Use **Players** in the dashboard to inspect both and to
perform every action without a player token.

## 6. Run from source

Backend (Go 1.27 and PostgreSQL 17):

\`\`\`sh
cd realmstack-backend
cp .env.example .env
# Set JWT_SECRET to at least 32 random characters.
go run ./cmd/api
\`\`\`

Frontend (Node 22+):

\`\`\`sh
cd realmstack-frontend
npm ci
npm run dev
\`\`\`

Vite serves the dashboard on \`:5173\` and proxies \`/v1\` to \`VITE_API_PROXY_TARGET\`
(default \`http://localhost:8080\`). For a different API origin, set that variable in
\`.env.local\`.

## 7. Where to go next

- **Core concepts** explains drafts, publishing, idempotency and UTC windows.
- **Feature guides** cover the rules behind each service.
- **API reference** has every route and error code.
- **Deployment** covers configuration and production.
- The OpenAPI contract can be downloaded from the API reference sidebar.
`,jd='The features share a small set of ideas. Understanding these once makes the rest of the\nAPI predictable.\n\n## Tenancy: projects and environments\n\nA **project** is one game. It owns one or more **environments**, typically `development`\nand `production`. Configuration, credentials, players, ledgers and leaderboards are all\nscoped to one environment. A player in one project or environment is invisible to every\nother project and environment.\n\nThere are two environment identifiers:\n\n| Identifier | What it is | Where it is used |\n|---|---|---|\n| `public_id` | A non-secret string such as `pub_realmstack_demo_dev` | Client registration/login and public leaderboard reads |\n| `id` | The internal UUID | Dashboard routes and server credentials |\n\nThe public ID selects a tenant; it is not proof of authorization. Never ship a server\ncredential in a game client. A server credential is an environment-scoped secret of the\nform `prefix.secret`; only a hash is stored and the secret is shown once.\n\nScope is always resolved from the authenticated principal:\n\n- Dashboard user token: the projects the user owns.\n- Player token: the player\'s project and environment.\n- Server credential: the credential\'s project and environment.\n- Public registration/login: the environment named by `public_environment_id`.\n\nMalformed UUID path parameters return `404`. An existing UUID from another tenant also\nreturns `404`; the API never confirms that it exists elsewhere.\n\n## Configuration: draft, validate, publish\n\nEach environment has exactly one editable **draft** and any number of immutable published\n**versions**.\n\n```text\nedit definition routes ──► draft ── validate ──► publish ──► immutable version\n                                                                  │\n                                                       runtime reads only this\n```\n\n- Definition edits change only the draft. They do not affect players until published.\n- `POST .../configurations/validate` checks a supplied body, or the stored draft when the\n  body is empty, without saving.\n- `POST .../configurations/publish` validates the whole draft and writes a version with\n  `created_by`. A publish is all-or-nothing.\n- A new **progression version** is created only when the XP thresholds changed.\n- Rollback republishes an earlier version as a new version. History is never rewritten.\n- Removed definitions are deactivated, not deleted. Existing ledger rows still reference\n  them.\n\nSome changes are refused once history depends on them: the direction or season of a\nleaderboard with scores, a stat switching between counter and flag after values exist, and\nan accepted quest changing `repeat` or reordering its existing stages. Use a new key for a\nnew meaning.\n\nThe draft may contain `editor_layout`, which stores quest-canvas positions. Publishing\nignores it.\n\n## Idempotency\n\nEvery mutation that moves value or changes player state requires an `Idempotency-Key`\nheader. The platform computes a hash from the authenticated actor, route and normalized\npayload, then stores the result in the same transaction as the change.\n\n- Same key + same payload → the stored result is replayed with its original status.\n- Same key + different payload → `409 IDEMPOTENCY_CONFLICT`.\n- Keys are namespaced by actor kind (`player`, `server`, `admin`) and target player, so a\n  dashboard action cannot replay or conflict with a game server or player key.\n- Failed validation does not store a result; fix the request and retry.\n- Idempotency records expire after 30 days. A key replayed after expiry is treated as new,\n  so do not retry a write after more than 30 days.\n- In `POST /v1/server/batch`, each entry carries its own key and runs in its own savepoint.\n\nGenerate a fresh key per logical action. Reuse it only when retrying that same action.\n\n## Ledgers and state\n\nBalances, item stacks, XP and score submissions are current state. Every change also\nwrites an immutable row to a ledger:\n\n| Ledger | What it records |\n|---|---|\n| `economy_transactions` | Grants, consumes, credits, spends, balance after |\n| `xp_transactions` | XP awards and their amounts |\n| `stat_transactions` | Counter increments and flag sets |\n| `score_submissions` | Every accepted score |\n| `quest_claims` / `achievement_claims` | Exactly what was claimed, when and by whom |\n\nDatabase triggers reject `UPDATE` and `DELETE` on these ledgers. Corrections are\ncompensating rows, never edits. Balances and stacks are changed with one atomic conditional\nstatement, so concurrent spends cannot drive a balance below zero and a stack cannot\nexceed its limit.\n\nEvery ledger row carries a `source`: `api`, `achievement` or `quest`. Goal evaluation\ncounts only `source=\'api\'` rows, so a reward paid by one claim cannot complete another\ngoal. Dashboard management writes use `api` as well.\n\n## The goal engine\n\nAchievements and quests share one deterministic evaluator. Progress is derived on read\nfrom the published definitions, the immutable ledgers, the player\'s pinned progression,\nacceptance records and the current time. Progress is never stored.\n\nConditions come from a closed set. There are no scripts, expressions or custom code.\n\n| Condition | Fields | Counts |\n|---|---|---|\n| `xp_total` | `target` | API-sourced XP in the window |\n| `level_reached` | `target` | Pinned curve + API-sourced XP (state, window ignored) |\n| `item_granted` | `item_key` (optional), `target` | Granted quantity in the window; omitted key means any item |\n| `item_consumed` | `item_key` (optional), `target` | Consumed quantity in the window |\n| `currency_earned` | `currency_key`, `target` | Credited amount in the window |\n| `currency_spent` | `currency_key`, `target` | Spent amount in the window |\n| `leaderboard_score` | `leaderboard_key`, `target` | Best score in the window and season; direction decides at-least/at-most |\n| `stat` | `stat_key`, `target` | Sum of counter increments in the window |\n| `flag` | `flag_key` | Flag is set (state, window ignored) |\n\nEvery evaluation has a counting window `[from, until)`:\n\n- Achievements count all time.\n- Quests count from acceptance, or the later start of the current repeat period, until\n  the earlier of the period end and the availability-window end.\n\nFlags are set-only and XP only grows, so state conditions never revert. `level_reached`\nuses the player\'s pinned curve and API-awarded XP, which is why claim XP never completes\nanother level goal.\n\n## Quests: state versus goals\n\nA quest moves through `locked → available → active → completed → claimed`, with `upcoming`\nand `expired` for windowed quests. Status precedence is: `claimed`, `locked`, `upcoming`,\n`expired`, `completed`, `active`, `available`.\n\n- A quest is **locked** while a required quest or achievement is incomplete.\n- **Accepting** is allowed only while the quest is available and inside its window.\n- **Abandoning** returns it to available, keeps already claimed rewards, and accepting\n  again restarts progress from a new acceptance time.\n- **Stages complete strictly in order.** A counted condition still counts everything in\n  the window, whichever stage is current. When a step must happen after an earlier step,\n  report it with a flag.\n- **Claims** pay every earned but unclaimed stage reward plus the completion reward in one\n  transaction. Each stage reward and the completion reward can be claimed once per period.\n\n## Time\n\nAll timestamps are UTC RFC3339. Windows and seasons are start-inclusive, end-exclusive.\nDaily quests reset at 00:00 UTC and use a `YYYY-MM-DD` period key. Weekly quests reset at\nMonday 00:00 UTC and use an ISO week key such as `2026-W47`. Non-repeating quests use an\nempty period key.\n\nThe server uses one clock for token expiry, seasons, quest windows and the timestamps it\nstores, so comparisons stay consistent. Tests can replace that clock.\n\n## Responses and errors\n\nSuccess and failure share an envelope:\n\n```json\n{ "data": {}, "meta": { "request_id": "..." } }\n```\n\n```json\n{\n  "error": { "code": "INSUFFICIENT_FUNDS", "message": "...", "details": {} },\n  "meta": { "request_id": "..." }\n}\n```\n\nValidation failures are `422` with `details.errors` as a list of\n`{ "field": "achievements[2].conditions[0].stat_key", "message": "..." }`. The field is a\nJSON path, so a dashboard can place the message next to the input. Some configuration\nfailures use `INVALID_CONFIGURATION`; single-definition edits use `VALIDATION_ERROR`.\n\n| Status | Meaning |\n|---|---|\n| `400` | Malformed JSON or an invalid field format |\n| `401` | Missing, invalid or expired authentication |\n| `403` | Authenticated but not allowed (wrong claim policy, banned player) |\n| `404` | Missing, or outside the caller\'s tenant scope |\n| `409` | Idempotency conflict or conflicting state (already claimed, save version) |\n| `422` | Business validation failure (insufficient funds, stack limit, not completed) |\n| `429` | Rate limit or quota exceeded; honour `Retry-After` |\n| `500` | Unexpected failure; the response never leaks internals |\n\n## Authentication styles\n\n| Style | Header / selector | Used by |\n|---|---|---|\n| Dashboard user | `Authorization: Bearer <user JWT>` | Project and configuration routes, player management, bans, activity |\n| Player | `Authorization: Bearer <player JWT>` | `/v1/players/me/...`, score submission |\n| Server | `X-Server-Credential: <prefix.secret>` | Grants, credits, XP, stats/flags, trusted claims, batch, server saves |\n| Public | `environment_id` query or `X-Public-Environment` header | Player registration/login, leaderboard reads |\n\nDashboard access tokens last 15 minutes. The dashboard keeps its refresh token in an\nhttpOnly, rotating cookie (`rs_dashboard_refresh`) and renews silently. Player access\ntokens are also short-lived; the player client holds the opaque refresh token and rotates\nit at `/v1/players/refresh`. Reusing a rotated refresh token revokes its whole family.\n',Ud=`A player belongs to exactly one project and environment. Identity is unique within that
environment, not globally. The same email may be a different player in another tenant.

![A player profile with balances, management tabs and stats and flags open](./screenshots/players.jpg)

## Registration and login

\`POST /v1/players/register\` and \`POST /v1/players/login\` are public routes. They select
the tenant with a **public environment identifier**, supplied as
\`public_environment_id\`, the legacy alias \`environment_id\`, or the
\`X-Public-Environment\` header. Internal environment UUIDs are not accepted here.

| Field | Notes |
|---|---|
| \`public_environment_id\` | Non-secret environment selector, for example \`pub_realmstack_demo_dev\` |
| \`email\` | Player email; normalized for uniqueness within the environment |
| \`password\` | Stored as a bcrypt hash; login uses a dummy hash for unknown emails to reduce timing leaks |
| \`display_name\` | Optional at registration; defaults are applied |

Registration and login are rate limited per IP and route. A successful call returns:

\`\`\`json
{
  "player": { "id": "...", "email": "...", "display_name": "..." },
  "access_token": "<short-lived JWT>",
  "refresh_token": "<opaque token>",
  "token_type": "Bearer",
  "expires_in": 900
}
\`\`\`

The access token is a bearer JWT. Send it on player routes:

\`\`\`http
Authorization: Bearer <access_token>
\`\`\`

Dashboard access tokens are a different token kind and cannot call player self-service
routes. Server credentials are never accepted as player tokens.

## Refresh rotation

\`POST /v1/players/refresh\` takes \`{"refresh_token":"..."}\` and returns a new access token
and a new refresh token. Refresh tokens are stored only as hashes. Each token belongs to a
family; if a revoked token is reused, the whole family is revoked and the call answers
\`401 REFRESH_TOKEN_REUSE\`. That is the reuse-detection behaviour that protects a stolen
token.

Clients should:

1. Store the refresh token in platform-secure storage, not in version control.
2. Refresh before the access token expires (for example one minute early).
3. Serialize refresh calls so two devices do not rotate the same token concurrently.
4. Treat \`REFRESH_TOKEN_REUSE\` as "sign in again"; the old family is gone.

A banned player is refused at login (only after a correct password), at refresh, and on
every route that accepts a player token. See **Moderation and bans** below.

## Profile

\`GET /v1/players/me\` returns the player's profile. \`PATCH /v1/players/me\` updates
\`display_name\` and metadata. Profiles never expose the password hash or token material.

The profile is player-owned data. A game should treat metadata as display data, not as
authoritative progression: grants, currency, XP, stats and claims go through their own
routes.

## Player access

A player token can read and change only the player's own state:

- inventory and currency balances
- own transaction history and progression
- own stats and flags
- own achievements and quest log
- own cloud saves
- spend currency, consume and equip items
- accept, abandon and claim quests with claim policy \`player\`
- claim achievements with claim policy \`player\`
- submit a score

A player token cannot grant items, credit currency, award XP, increment a counter, set a
flag, claim a server-policy goal, or act on another player. Those require a trusted server
credential or the dashboard's player-management routes.

## Moderation and bans

Only the dashboard can ban. A ban has a reason (shown to the player), an optional
\`expires_at\` (omit for permanent), and a dashboard user as \`created_by\`.

\`\`\`http
POST /v1/projects/{projectId}/environments/{envId}/players/{playerId}/ban
Authorization: Bearer <dashboard token>
Idempotency-Key: ban-2026-11-22-1
Content-Type: application/json

{ "reason": "Cheating in ranked", "expires_at": "2026-12-01T00:00:00Z" }
\`\`\`

- Banning a banned player replaces the ban in force; the earlier row is kept as history.
- A ban revokes every refresh token in the same transaction.
- \`POST .../ban/lift\` ends the ban in force and answers \`422 NOT_BANNED\` when there is
  none.
- \`GET .../bans\` returns the history with a derived \`status\`: \`active\`, \`expired\`,
  \`lifted\` or \`replaced\`.
- The player list has a \`banned\` flag and \`?banned=true\`; the profile includes the ban in
  force.

Enforcement returns:

\`\`\`json
{
  "error": {
    "code": "PLAYER_BANNED",
    "message": "This player account is banned.",
    "details": { "reason": "Cheating in ranked", "expires_at": "2026-12-01T00:00:00Z" }
  },
  "meta": { "request_id": "..." }
}
\`\`\`

The trusted game server and the dashboard can still act on a banned player, for example to
settle a match or correct a balance. Existing leaderboard scores stay visible. An expired
ban stops applying without a job because expiry is compared on every check.

## Player management

Players never use the dashboard. Project owners manage them from the dashboard's
**Players** screen, which uses dashboard-token admin routes. Those routes run the same
handlers and transaction functions as the game, so every rule (balance, stack, claim,
idempotency) holds. See the **Player management** guide for the full list.

## Related

- **Inventory and economy** for spends, grants and balances.
- **Cloud saves** for versioned JSON slots.
- **Player management** for dashboard actions and the ban UI.
- **API reference → Player routes** for every request shape.
`,Fd=`Inventory and economy are separate services that share the same guarantees: definitions
come from the published configuration, every change is idempotent, and every change writes
an immutable ledger row in the same transaction.

![The inventory and economy catalog with the item metadata map and currency editors](./screenshots/catalog.jpg)

## Definitions

Project admins edit definitions in the configuration draft, then publish.

### Items

| Field | Meaning |
|---|---|
| \`key\` | Stable catalog key, unique per environment |
| \`name\` | Display name |
| \`category\` | Free-form grouping shown in the dashboard |
| \`stackable\` | Whether repeated grants share one stack |
| \`max_stack\` | Maximum quantity in one stack; grants that would exceed it are refused |
| \`metadata\` | Item-specific JSON; the dashboard uses \`metadata.slot\` for equipment |

An item can be equipped only if it declares a slot in \`metadata.slot\`. A slot holds at
most one item. The dashboard's add-item form edits metadata as key/value rows; values are
parsed as JSON when possible, so numbers, booleans and nested objects keep their type.

\`\`\`json
{
  "key": "health_potion",
  "name": "Health Potion",
  "category": "consumable",
  "stackable": true,
  "max_stack": 99,
  "metadata": { "healing": 50 }
}
\`\`\`

### Currencies

| Field | Meaning |
|---|---|
| \`key\` | Stable catalog key |
| \`name\` | Display name |
| \`active\` | Whether runtime routes may use it |

Balances are integer minor units and can never be negative.

## Item operations

![A player's inventory and balances in the Players screen](./screenshots/player-inventory.jpg)

| Operation | Who | Request | Effect |
|---|---|---|---|
| Grant | Server or dashboard | \`{item_key, quantity, reason?, reference?}\` | Adds to a stack, up to \`max_stack\` |
| Consume | Player or dashboard | \`{item_key, quantity, reason?, reference?}\` | Removes quantity; refused if not owned |
| Equip | Player or dashboard | \`{item_key, slot}\` | Moves an owned item into a slot |
| Unequip | Player or dashboard | \`{slot}\` | Clears a slot |

Routes:

\`\`\`text
POST /v1/server/players/{playerId}/items/grant
POST /v1/players/me/inventory/consume
POST /v1/players/me/inventory/equip
POST /v1/players/me/inventory/unequip
\`\`\`

The dashboard uses the equivalent admin routes under
\`/v1/projects/{projectId}/environments/{envId}/players/{playerId}/...\` and the same
handlers.

All writes require an \`Idempotency-Key\`. Balances and stacks change in one conditional SQL
statement, so concurrent operations cannot overspend or over-stack.

Common failures:

| Code | Status | When |
|---|---|---|
| \`STACK_LIMIT\` | 422 | The grant would exceed \`max_stack\` |
| \`INSUFFICIENT_ITEMS\` | 422 | The player does not own enough to consume |
| \`ITEM_NOT_OWNED\` | 422 | Equip/unequip target is not owned |
| \`ITEM_NOT_EQUIPPABLE\` | 422 | The item has no equipment slot |
| \`INVALID_SLOT\` | 422 | The requested slot is not the item's slot |
| \`NOT_FOUND\` | 404 | The item key is not published in this environment |

## Currency operations

| Operation | Who | Request | Effect |
|---|---|---|---|
| Credit | Server or dashboard | \`{currency_key, amount, reason?, reference?}\` | Adds to the balance |
| Spend | Player or dashboard | \`{currency_key, amount, reason?, reference?}\` | Subtracts; refused below zero |
| Balances | Player or dashboard | — | Current balances |
| History | Player or dashboard | \`?limit=&cursor=\` | Newest-first ledger rows |

\`\`\`bash
curl -s "http://localhost:8080/v1/server/players/$PLAYER_ID/currency/credit" \\
  -H 'X-Server-Credential: rs_demo.realmstack-local-server-secret' \\
  -H 'Idempotency-Key: reward-2026-11-22-1' \\
  -H 'Content-Type: application/json' \\
  -d '{"currency_key":"credits","amount":250,"reason":"match_reward","reference":"match-981"}'
\`\`\`

\`\`\`bash
curl -s http://localhost:8080/v1/players/me/currency/spend \\
  -H "Authorization: Bearer $PLAYER_TOKEN" \\
  -H 'Idempotency-Key: shop-order-77' \\
  -H 'Content-Type: application/json' \\
  -d '{"currency_key":"credits","amount":250,"reason":"shop_purchase","reference":"shop-order-77"}'
\`\`\`

The spend is one atomic \`UPDATE ... WHERE balance >= amount RETURNING\`. If no row is
returned, the response is \`422 INSUFFICIENT_FUNDS\`. A credit that would exceed the
supported balance range is \`422 BALANCE_LIMIT\`.

## The economy ledger

\`economy_transactions\` records every item and currency movement:

- player and environment scope
- currency or item definition
- operation (\`grant\`, \`consume\`, \`credit\`, \`spend\`, \`equip\`, \`unequip\`)
- quantity and balance after (where it applies)
- reference and reason
- \`source\`: \`api\`, \`achievement\` or \`quest\`

The ledger is append-only: database triggers reject \`UPDATE\` and \`DELETE\`. A correction is
a compensating row with its own reason. Goal evaluation counts only \`source='api'\` rows, so
a reward paid by an achievement or quest never completes another goal.

Dashboard management writes also use \`source='api'\`, so a corrective grant still counts
toward goals. If a correction must not count, the current model has no separate source for
it.

## Example: a complete purchase

\`\`\`bash
# The game server grants the item after a purchase.
curl -s "http://localhost:8080/v1/server/players/$PLAYER_ID/items/grant" \\
  -H 'X-Server-Credential: rs_demo.realmstack-local-server-secret' \\
  -H 'Idempotency-Key: purchase-77-item' -H 'Content-Type: application/json' \\
  -d '{"item_key":"health_potion","quantity":3,"reason":"shop_purchase","reference":"order-77"}'

# The player equips an item they own.
curl -s http://localhost:8080/v1/players/me/inventory/equip \\
  -H "Authorization: Bearer $PLAYER_TOKEN" \\
  -H 'Idempotency-Key: equip-sword-1' -H 'Content-Type: application/json' \\
  -d '{"item_key":"iron_sword","slot":"weapon"}'
\`\`\`

## Related

- **Core concepts** for idempotency, ledgers and \`source\`.
- **Achievements** for item/currency conditions and reward claims.
- **API reference** for exact request and response fields.
`,zd=`Progression turns cumulative XP into a level. The XP curve is versioned, and each player is
pinned to the version they started on, so publishing a new curve never silently changes an
existing player's displayed level.

## Thresholds

The configuration draft's \`progression\` array is a list of cumulative XP thresholds for
levels 2 and above. Level 1 starts at 0 XP.

\`\`\`json
{ "progression": [100, 300, 700, 1500] }
\`\`\`

| Level | Total XP needed |
|---|---|
| 1 | 0 |
| 2 | 100 |
| 3 | 300 |
| 4 | 700 |
| 5 | 1500 |

Thresholds must be strictly increasing and positive. The dashboard shows a level preview
while editing and rejects invalid curves before publish.

## Version pinning

Publishing a configuration creates a progression version only when the thresholds changed.
A player's progression row is created on their first XP award and pins the progression
version active at that moment.

- Existing players keep their pinned version. Their level does not change because someone
  published a new curve.
- New players start on the newest active version.
- Migrating existing players to a new curve is not supported.
- Each published progression version has an immutable threshold snapshot.

This is why rolling out a rebalance is safe for history, and why changing the meaning of a
curve should usually use a new progression version rather than editing the old one.

## Reading progression

\`\`\`bash
curl -s http://localhost:8080/v1/players/me/progression \\
  -H "Authorization: Bearer $PLAYER_TOKEN"
\`\`\`

\`\`\`json
{
  "total_xp": 340,
  "level": 3,
  "version": 1,
  "thresholds": [100, 300, 700, 1500]
}
\`\`\`

A player with no XP and no pinned version gets \`total_xp: 0\`, \`level: 1\`, \`version: null\`.
The dashboard's player Progress tab shows the same data.

## Awarding XP

Only a trusted server credential or the dashboard may award XP. The player cannot award it
to themselves.

\`\`\`bash
curl -s "http://localhost:8080/v1/server/players/$PLAYER_ID/xp/award" \\
  -H 'X-Server-Credential: rs_demo.realmstack-local-server-secret' \\
  -H 'Idempotency-Key: match-981-xp' \\
  -H 'Content-Type: application/json' \\
  -d '{"amount":120,"reason":"match_complete","reference":"match-981"}'
\`\`\`

The amount must be positive. The write is idempotent and transactional: the total XP, the
pinned version (created once, on the first award) and the \`xp_transactions\` ledger row are
committed together. A replay returns the original award; a different payload with the same
key is a \`409\`.

The response reports the new state:

\`\`\`json
{
  "total_xp": 460,
  "awarded": 120,
  "level": 3,
  "leveled_up": false,
  "progression_version": 1,
  "progression_version_id": "..."
}
\`\`\`

If no progression version has ever been published, the award is refused with
\`422 PROGRESSION_NOT_PUBLISHED\`. Publish the configuration first.

## Ledger and goals

Every award writes an \`xp_transactions\` row with a \`source\`. XP awards from the API use
\`api\`; rewards paid by achievements and quests use their own source.

Goal evaluation counts only API-sourced XP. The \`xp_total\` condition sums it in a window.
The \`level_reached\` condition computes the level from the player's pinned curve and
API-sourced XP, so XP paid by a claim never completes another level goal.

## Related

- **Core concepts** for publishing and goal windows.
- **Leaderboards** for competitive ranking.
- **Achievements** for XP-based conditions and XP rewards.
- **API reference** for the exact award and read shapes.
`,Bd=`A leaderboard ranks one integer score per player. PostgreSQL is the source of truth. An
optional Redis projection can speed up rank reads, but it is never the only record.

## Definition

\`\`\`json
{
  "key": "global",
  "direction": "higher",
  "season_start": null,
  "season_end": null
}
\`\`\`

| Field | Meaning |
|---|---|
| \`key\` | Stable board key, unique per environment |
| \`direction\` | \`higher\` (largest wins) or \`lower\` (smallest wins) |
| \`season_start\` | Optional inclusive UTC RFC3339 start |
| \`season_end\` | Optional exclusive UTC end; omit both for an unseasoned board |
| \`status\` | Active boards accept scores |

Scores are integers bounded to ±(2^53−1). The limit exists because the optional Redis
projection stores scores in a sorted set, whose scores are float64; the database also has a
CHECK constraint.

The direction and season of a board that already has scores cannot change. Start a new
season with a new board key instead.

## Best score and ties

A player's displayed score is their **best accepted score** for the board and season:
maximum for higher-is-better, minimum for lower-is-better.

Ties are deterministic: the earliest submission that achieved the best score ranks first.
The internal \`leaderboard_best_scores\` table stores the best score, the achieved time and
the submission that produced it, and is updated in the same transaction as the score
submission. It can be rebuilt from \`score_submissions\`.

## Submit a score

The player submits with a player token. The game server is responsible for score
authenticity; RealmStack is not an anti-cheat system.

\`\`\`bash
curl -s http://localhost:8080/v1/leaderboards/global/scores \\
  -H "Authorization: Bearer $PLAYER_TOKEN" \\
  -H 'Idempotency-Key: score-2026-11-22-1' \\
  -H 'Content-Type: application/json' \\
  -d '{"score": 18450}'
\`\`\`

The response is \`201\`:

\`\`\`json
{ "leaderboard_key": "global", "score": 18450, "submitted_at": "2026-11-22T12:00:00Z" }
\`\`\`

A lower score than the player's best still records a submission, but it does not change
their best. A board outside its season or inactive answers \`422 LEADERBOARD_CLOSED\`. An
unknown published board is \`404\`.

## Read top entries and rank

\`\`\`bash
curl -s 'http://localhost:8080/v1/leaderboards/global?environment_id=pub_realmstack_demo_dev&limit=10'
\`\`\`

Public reads use the public environment identifier. A player token may also read the
board, and then the response includes that player's rank and score.

\`\`\`json
{
  "key": "global",
  "entries": [
    { "player_id": "...", "display_name": "Rookie Pilot", "score": 18450, "rank": 1, "submitted_at": "..." }
  ],
  "player_rank": 4,
  "player_score": 12000
}
\`\`\`

\`limit\` bounds the top-N scan. The optional player rank is one indexed count of entries
ahead of the player, using the same ordering as the top-N query. The read is a single
pipelined database batch (board lookup, top-N, player best/rank).

## The optional Redis projection

Set \`REDIS_URL\` to enable a Redis sorted-set projection of ranks. The projection is fed
through a transactional outbox after commit and is only served for a board after a full
replay from PostgreSQL. If Redis is unreachable, readers fall back to PostgreSQL and the
outbox keeps changes until it returns. Redis is not required for correctness.

Operational rules:

- Set \`REDIS_URL\` on every API instance or on none.
- Do not let Redis evict (\`maxmemory-policy noeviction\`, the default without a memory
  limit).
- After running without Redis and then enabling it, run
  \`realmstack-admin rebuild-projection\`.
- \`realmstack-admin verify\` compares best scores, goal totals and the Redis projection
  with a recomputation.

## Dashboard

The **Leaderboards** screen edits definitions and shows the current top scores. To submit a
score for a player, use the player's Progress tab under **Players**. Feature screens are
configuration only; player actions live in Players.

## Related

- **Progression** for XP and levels.
- **Achievements** for \`leaderboard_score\` conditions.
- **Deployment → Scaling** for the projection and load-test profile.
`,Hd=`RealmStack cannot observe what happens inside your game. Your trusted server reports
game-world events as **stats** and **flags**. **Achievements** are passive goals evaluated
from those reports and the existing economy, XP and score ledgers.

![An achievement editor open beside the card grid](./screenshots/achievements.jpg)

## Stats and flags

Definitions live in the configuration draft's \`stats\` array.

\`\`\`json
[
  { "key": "enemies_defeated", "name": "Enemies defeated", "kind": "counter" },
  { "key": "met_the_mentor", "name": "Met the mentor", "kind": "flag" }
]
\`\`\`

| Kind | Write | Read |
|---|---|---|
| \`counter\` | Increment by a positive amount; values never decrease | Current total and ledger sum |
| \`flag\` | Set only; flags are never cleared | Whether it is set |

Only a trusted server credential or the dashboard may write. A player can read their own
values; the server can read any player in its environment.

\`\`\`bash
curl -s "http://localhost:8080/v1/server/players/$PLAYER_ID/stats/enemies_defeated/increment" \\
  -H 'X-Server-Credential: rs_demo.realmstack-local-server-secret' \\
  -H 'Idempotency-Key: match-981-enemies' \\
  -H 'Content-Type: application/json' \\
  -d '{"amount":3,"reason":"combat","reference":"match-981"}'

curl -s "http://localhost:8080/v1/server/players/$PLAYER_ID/flags/met_the_mentor/set" \\
  -H 'X-Server-Credential: rs_demo.realmstack-local-server-secret' \\
  -H 'Idempotency-Key: dialogue-mentor-1'
\`\`\`

Every write creates an immutable \`stat_transactions\` row. Increments must be positive.
Using a counter as a flag (or the reverse) is \`422 WRONG_STAT_KIND\`.

## The closed condition set

Achievements and quests accept 1–5 conditions from this set. Each type accepts only its own
fields. Unknown types or fields are rejected with a field-level error.

| Type | Fields | Semantics |
|---|---|---|
| \`xp_total\` | \`target\` | API-sourced XP in the window |
| \`level_reached\` | \`target\` | Pinned curve + API XP (state; window ignored) |
| \`item_granted\` | \`item_key?\`, \`target\` | Granted quantity; omitted key means any item |
| \`item_consumed\` | \`item_key?\`, \`target\` | Consumed quantity |
| \`currency_earned\` | \`currency_key\`, \`target\` | Credited amount |
| \`currency_spent\` | \`currency_key\`, \`target\` | Spent amount |
| \`leaderboard_score\` | \`leaderboard_key\`, \`target\` | Best score in the window/season; direction decides at-least/at-most |
| \`stat\` | \`stat_key\`, \`target\` | Sum of counter increments |
| \`flag\` | \`flag_key\` | Flag is set (state; window ignored) |

Achievement windows are all-time. Quest windows start at acceptance (or the period start)
and end at the earlier of the period end and the availability-window end. See **Core
concepts** for the window model.

## Achievements

An achievement is permanent and passive: it completes as soon as its conditions are met,
without the player accepting it. Each player can claim it once.

\`\`\`json
{
  "key": "troll_slayer",
  "name": "Troll Slayer",
  "description": "Defeat 100 trolls.",
  "hidden": false,
  "conditions": [
    { "type": "stat", "stat_key": "enemies_defeated", "target": 100 }
  ],
  "rewards": {
    "items": [{ "item_key": "iron_sword", "quantity": 1 }],
    "currencies": [{ "currency_key": "gems", "amount": 10 }],
    "xp": 50
  },
  "claimable_by": "player"
}
\`\`\`

| Field | Meaning |
|---|---|
| \`hidden\` | While incomplete, the player sees only the key and status; server and dashboard reads are unmasked |
| \`conditions\` | 1–5 conditions, all must be met |
| \`rewards\` | Any combination of item grants, currency credits and XP |
| \`claimable_by\` | \`player\` or \`server\`; choose \`server\` when conditions depend on player-submitted data such as scores |

### Status

Status precedence is \`claimed\` → \`completed\` → \`in_progress\`. It is derived on read; no
progress is stored.

### Claim

\`\`\`bash
curl -s http://localhost:8080/v1/players/me/achievements/troll_slayer/claim \\
  -H "Authorization: Bearer $PLAYER_TOKEN" \\
  -H 'Idempotency-Key: claim-troll-slayer-1'
\`\`\`

The claim algorithm:

1. Check idempotency.
2. Lock the player row.
3. Evaluate the conditions.
4. Reject if already claimed (\`409 ALREADY_CLAIMED\`) or nothing is complete
   (\`422 NOT_COMPLETED\`). A player token on a \`server\` policy is \`403 CLAIM_NOT_ALLOWED\`.
5. Apply every reward with the normal stack and balance rules, writing ledger rows tagged
   with the goal source.
6. Insert the claim row.
7. Save the idempotency result and commit.

If any reward fails (for example a full stack), the entire claim rolls back. Rewards paid
by the claim use \`source='achievement'\`, so they do not count toward other goals.

The dashboard ignores the claim policy for admin claims: it acts like the trusted server.
The server route can claim either policy.

## Validation

Publishing checks the whole configuration. It rejects:

- unknown condition types and fields that do not belong to the type
- references to unknown items, currencies, leaderboards, stats or flags
- a counter used as a flag, or a flag used as a counter
- non-positive targets and unreachable levels
- rewards above an item's \`max_stack\`
- duplicate keys
- unknown reward shapes

A single achievement edited through its definition route is shape-checked there; the
references (and quest prerequisite cycles) are checked by validate and publish. Errors are
reported as JSON paths such as \`achievements[2].conditions[0].stat_key\`.

## Claim statistics

\`GET /v1/projects/{projectId}/environments/{envId}/achievements/stats\` returns claim counts
per published achievement. It contains no player identifiers. The dashboard shows these
numbers beside the achievement list.

## Related

- **Stats and flags** are written by the trusted server.
- **Quests** share this condition set and reward application.
- **Core concepts** explains why claims use a different ledger source.
`,Vd=`A quest is an active, staged goal. The player accepts it, works through ordered stages and
claims rewards. One model covers story quests, side quests, repeatable quests and timed
event quests.

![The quest canvas with the quest editor open beside the graph](./screenshots/quests.jpg)

## Definition

\`\`\`json
{
  "key": "into_the_mine",
  "name": "Into the Mine",
  "description": "Find the ore and bring it back.",
  "chain": "Main Story",
  "requires_quests": ["the_awakening"],
  "requires_achievements": [],
  "repeat": "none",
  "auto_accept": false,
  "claimable_by": "player",
  "available_from": null,
  "available_until": null,
  "stages": [
    {
      "key": "enter",
      "name": "Enter the old mine",
      "conditions": [{ "type": "flag", "flag_key": "entered_the_mine" }],
      "rewards": { "currencies": [{ "currency_key": "credits", "amount": 50 }] }
    },
    {
      "key": "ore",
      "name": "Collect iron ore",
      "conditions": [{ "type": "item_granted", "item_key": "iron_ore", "target": 5 }]
    },
    {
      "key": "return",
      "name": "Return to the blacksmith",
      "conditions": [{ "type": "flag", "flag_key": "returned_to_mentor" }]
    }
  ],
  "rewards": { "items": [{ "item_key": "iron_sword", "quantity": 1 }], "xp": 200 }
}
\`\`\`

| Field | Meaning |
|---|---|
| \`chain\` | Optional label for grouping in the dashboard canvas |
| \`requires_quests\` | Quests that must count as completed |
| \`requires_achievements\` | Achievements that must be complete (a claim time, when present, also anchors the window) |
| \`stages\` | 1–20 ordered stages; each has 1–5 conditions and optional rewards |
| \`rewards\` | Optional completion rewards |
| \`claimable_by\` | \`player\` or \`server\` |
| \`auto_accept\` | Becomes active without an accept call |
| \`repeat\` | \`none\`, \`daily\` or \`weekly\` |
| \`available_from\` / \`available_until\` | Optional UTC window |

A required quest counts as completed when its completion reward was claimed in any period,
or, for a non-repeating quest, as soon as it is complete.

## Lifecycle and status

Status precedence, first match wins:

1. \`claimed\` — the completion reward was claimed this period
2. \`locked\` — a required quest or achievement is not completed
3. \`upcoming\` — before the availability window
4. \`expired\` — the window closed and the quest is not complete
5. \`completed\` — every stage is complete
6. \`active\` — accepted and in progress
7. \`available\` — can be accepted

Accepting is allowed only while the quest is available and inside its window. A locked,
upcoming or expired quest is refused with the matching \`422\` code (\`QUEST_LOCKED\`,
\`QUEST_NOT_AVAILABLE\`, \`QUEST_EXPIRED\`). Accepting an already active quest is
\`409 QUEST_ALREADY_ACTIVE\`.

Auto-accept quests become active without a call. Their counting window starts when they
became available: the latest of the publish time, the period start, \`available_from\`, and
the recorded claim times of their prerequisites. A prerequisite that completed without a
claim has no recorded time, so the window starts at the latest of the other anchors.

Abandoning an active quest returns it to \`available\` and keeps already claimed rewards.
Accepting again sets a new acceptance time, so progress restarts. Stage rewards already
claimed in the same period are not paid again.

## Counting windows and periods

A quest evaluates in \`[from, until)\`:

- \`from\` is the acceptance time, or later, the start of the current repeat period.
- \`until\` is the earlier of the period end and \`available_until\`.

Counted conditions count ledger activity in that window, whichever stage is current.
Stages still complete strictly in order: stage \`n\` is complete when its conditions are met
and stages \`1…n−1\` are complete. When a step must happen after an earlier step, report it
with a flag rather than relying on ordering of unrelated ledger rows.

| Repeat | Period key | Reset |
|---|---|---|
| \`none\` | empty | Never |
| \`daily\` | \`YYYY-MM-DD\` | 00:00 UTC |
| \`weekly\` | \`YYYY-Www\` (ISO week) | Monday 00:00 UTC |

Acceptances and claims are unique per player, quest and period.

## Claims

\`\`\`bash
curl -s http://localhost:8080/v1/players/me/quests/into_the_mine/accept \\
  -H "Authorization: Bearer $PLAYER_TOKEN" \\
  -H 'Idempotency-Key: accept-into-the-mine-1'

curl -s http://localhost:8080/v1/players/me/quests/into_the_mine/claim \\
  -H "Authorization: Bearer $PLAYER_TOKEN" \\
  -H 'Idempotency-Key: claim-into-the-mine-1'
\`\`\`

A claim pays every earned but unclaimed stage reward plus the completion reward in one
idempotent transaction. Each stage reward is stored with its stage index; the completion
reward uses index \`-1\`. One claim per stage and completion reward per player per period.

- \`409 ALREADY_CLAIMED\` when the completion reward was already claimed this period.
- \`422 NOT_COMPLETED\` when no earned reward is waiting.
- \`422 QUEST_NOT_ACTIVE\` when claiming before accepting.
- \`403 CLAIM_NOT_ALLOWED\` for a player claiming a \`server\` policy.

Reward ledger rows use \`source='quest'\`, so they do not count toward other goals. If any
reward fails, the whole claim rolls back.

The dashboard's admin claim ignores the claim policy; the server route can claim either
policy.

## Validation

Publishing rejects:

- unknown or self prerequisites
- prerequisite cycles across quests (reported on the edge that closes the loop)
- empty quests or more than 20 stages
- duplicate stage keys
- unknown condition references (the same closed set as achievements)
- invalid windows (\`available_from\` not before \`available_until\`)
- unknown \`repeat\` values
- rewards above an item's \`max_stack\`

Once a quest has acceptances or claims, its \`repeat\` is fixed and its existing stages must
stay first and in order. New stages may be appended. Use a new quest key if the history
would change meaning.

## Player log

\`GET /v1/players/me/quests\` returns every quest with its status, current stage, per-stage
condition progress, claimable rewards, and \`resets_at\` / \`expires_at\` where relevant. The
server route returns the same unmasked log for any player in scope.

## Dashboard

The **Quests** screen is a React Flow canvas: custom nodes, chain lanes, drag-to-connect
prerequisites with cycle prevention, auto-arrange, minimap, zoom/pan, and a side panel for
stages, conditions, rewards, repeat, window and auto-accept. Node positions persist in the
draft's \`editor_layout\`; publishing ignores it. A player's quest status and the Accept,
Abandon and Claim actions are under **Players**, not on the canvas.

## Related

- **Stats, flags and achievements** for the shared condition set and claim engine.
- **Core concepts** for the UTC period model.
- **API reference** for exact routes and responses.
`,Gd=`Cloud saves let a player continue on another device. Each player has a small set of named
JSON slots, and every write carries a version so two devices cannot silently overwrite each
other.

## Limits

| Limit | Value |
|---|---|
| Slots per player | 10 |
| Size per save | 256 KiB, measured as compacted JSON |
| Request body | 1 MiB (the API-wide limit) |
| Slot name | \`^[a-z0-9][a-z0-9_-]{0,62}$\` |
| Data | Any JSON value except \`null\` |

These are constants in the backend, not per-project settings. A save is state, not a
ledger: earlier versions are not kept.

## Versions and optimistic concurrency

Every write replaces the slot and increments \`version\`. The first write creates version 1.

\`expected_version\` tells the server which version the client last saw:

| \`expected_version\` | Meaning |
|---|---|
| Omitted | Last write wins |
| \`0\` | The slot must not exist yet; used to create |
| \`n > 0\` | The slot must currently be version \`n\` |

A mismatch is refused with \`409 SAVE_VERSION_CONFLICT\` and the current version in
\`details.current_version\`, so the game can decide how to merge. This is what prevents two
devices from clobbering each other.

## Routes

The same handlers serve three callers:

| Caller | Base route |
|---|---|
| Player | \`/v1/players/me/saves\` |
| Trusted server | \`/v1/server/players/{playerId}/saves\` |
| Dashboard | \`/v1/projects/{projectId}/environments/{envId}/players/{playerId}/saves\` |

| Method | Path | Result |
|---|---|---|
| \`GET\` | \`.../saves\` | Slot summaries, no data; \`meta.max_slots\`, \`meta.max_bytes\` |
| \`GET\` | \`.../saves/{slot}\` | Summary plus \`data\` |
| \`PUT\` | \`.../saves/{slot}\` | \`201\` created, \`200\` replaced; returns the summary |
| \`DELETE\` | \`.../saves/{slot}?expected_version=n\` | Removes the slot |

Writes require \`Idempotency-Key\`. The stored idempotency result is the summary, not the
data, so a replay returns the same summary without resending the save.

## Example

\`\`\`bash
curl -s -X PUT http://localhost:8080/v1/players/me/saves/slot1 \\
  -H "Authorization: Bearer $PLAYER_TOKEN" \\
  -H 'Idempotency-Key: save-slot1-v3' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "data": { "chapter": 3, "position": { "x": 12, "y": -4 }, "inventory": ["torch"] },
    "expected_version": 2
  }'
\`\`\`

\`\`\`json
{
  "slot": "slot1",
  "version": 3,
  "size_bytes": 74,
  "created_at": "2026-11-01T10:00:00Z",
  "updated_at": "2026-11-22T12:00:00Z"
}
\`\`\`

A stale write:

\`\`\`json
{
  "error": {
    "code": "SAVE_VERSION_CONFLICT",
    "message": "The save was changed by another device.",
    "details": { "current_version": 3 }
  },
  "meta": { "request_id": "..." }
}
\`\`\`

Other failures:

| Code | Status | When |
|---|---|---|
| \`SAVE_TOO_LARGE\` | 422 | Compacted JSON exceeds 256 KiB |
| \`SAVE_SLOT_LIMIT\` | 422 | Creating an eleventh slot |
| \`VALIDATION_ERROR\` | 422 | Invalid slot name, null data, or invalid \`expected_version\` |
| \`NOT_FOUND\` | 404 | Reading or deleting a slot that does not exist |

## Trust model

Saves are client-authoritative when the client writes them. A game that must not trust its
client should write saves only from its server, using the server routes. The dashboard can
read and repair saves through the same handlers, which is useful for support.

## Dashboard

The Players screen's **Saves** tab lists slots, shows a JSON editor keyed by
\`slot:version\`, sends \`expected_version\` with writes, and confirms deletion. Writes are
idempotent and versioned exactly like the game routes.

## Related

- **Player management** for the dashboard tab.
- **API reference → Player routes** for exact request shapes.
`,Wd=`The dashboard's **Dashboard** screen shows who is playing: online now, the 24-hour peak,
active today, a concurrent-players chart and a daily-active-players chart. The data is an
approximation derived from session issuance, not a real presence system.

## Endpoint

\`\`\`http
GET /v1/projects/{projectId}/environments/{envId}/activity
Authorization: Bearer <dashboard token>
\`\`\`

\`\`\`json
{
  "generated_at": "2026-11-22T12:00:00Z",
  "bucket_minutes": 15,
  "ccu_now": 6,
  "ccu_peak_24h": 8,
  "dau_today": 12,
  "ccu": [
    { "at": "2026-11-22T09:45:00Z", "players": 4 }
  ],
  "dau": [
    { "date": "2026-10-24", "players": 10 }
  ]
}
\`\`\`

| Field | Meaning |
|---|---|
| \`ccu\` | 96 complete 15-minute windows over the last 24 hours |
| \`dau\` | 30 UTC days, oldest first |
| \`ccu_now\` | Players in the rolling last 15 minutes |
| \`ccu_peak_24h\` | Highest bucket in the 24-hour window |
| \`dau_today\` | Players active today (UTC) |
| \`bucket_minutes\` | 15 |

The CCU series ends at the last complete bucket, not the current partial one. \`ccu_now\` is
a separate rolling window.

## How it is derived

Every player login, registration and refresh inserts a \`refresh_tokens\` row. A running
game refreshes roughly every 14 minutes because access tokens live 15 minutes. The
activity query counts a player as online in a window in which a session was issued for
them, and as active on a UTC day on which one was.

This needs no extra tracking and no client instrumentation.

## Limits of the approximation

- It depends on clients refreshing on schedule. A client that refreshes late appears in a
  later bucket; a client that stops refreshing disappears.
- History is bounded by refresh-token retention. Maintenance deletes tokens a day after
  expiry, so \`REFRESH_TOKEN_TTL\` (default 30 days) bounds the DAU window.
- The query scans the window's token rows. Migration 015 adds the index that makes this
  practical, but it is still heavy for a very large tenant. The read uses the configured
  read replica.
- A real presence system could replace the source without changing the response shape.

## No player identifiers

The response contains counts only. It never returns player IDs, emails or display names.
The dashboard charts add a table view and a keyboard/hover readout for accessibility.

## Related

- **Deployment → Configuration** for \`REFRESH_TOKEN_TTL\`.
- **Deployment → Operations** for the maintenance job.
- **Known limits** for the activity approximation.
`,Kd=`The AI assistant is optional. A dashboard user brings their own OpenAI-compatible key; the
assistant drafts configuration and a human reviews and publishes it. Every other feature
works with AI disabled.

![The AI assistant generating 10 enchanted swords with the proposal JSON open](./screenshots/ai-assistant.jpg)

## Enabling it

Set \`AI_ENCRYPTION_KEY\` to a base64-encoded 32-byte key:

\`\`\`bash
openssl rand -base64 32
\`\`\`

Without it, the AI routes answer \`503 AI_UNAVAILABLE\`. A key that is set but malformed
stops startup, because that is an operator mistake. Changing the key makes stored provider
keys unreadable; users must re-enter them.

Optional limits:

| Variable | Default | Meaning |
|---|---|---|
| \`AI_TIMEOUT\` | \`3m\` | Per-generation provider timeout |
| \`AI_MAX_OUTPUT_TOKENS\` | \`32000\` | Output token cap |
| \`AI_GENERATIONS_PER_MINUTE\` | \`6\` | Per-user, in-process rate limit |
| \`AI_MAX_RUNNING_PER_USER\` | \`2\` | Concurrent generations per user |
| \`AI_ALLOW_PRIVATE_URLS\` | \`false\` | Allow http/private base URLs for a local model server |

## Provider settings

Settings belong to the dashboard user, not to a project.

| Route | Purpose |
|---|---|
| \`GET /v1/ai/settings\` | Current provider, model and \`key_last4\`; never the key |
| \`PUT /v1/ai/settings\` | Save provider, model and optional API key |
| \`DELETE /v1/ai/settings\` | Remove the stored settings and key |
| \`POST /v1/ai/settings/test\` | Re-check the saved key and model |

\`\`\`json
{
  "provider": "openai_compatible",
  "base_url": "https://openrouter.ai/api/v1",
  "model": "nvidia/nemotron-3.5-super-vl:free",
  "api_key": "sk-..."
}
\`\`\`

For \`openai\`, the base URL is fixed. For \`openai_compatible\`, the user supplies a base URL
that implements Chat Completions (OpenRouter, Together, Groq, vLLM, Ollama and others).
Omit \`api_key\` to change only the model.

The key is encrypted with AES-256-GCM using the user ID as additional authenticated data.
It is write-only: responses expose only the last four characters. A stored key is kept
only for its provider and base URL; changing either requires entering the key again.

Saving settings runs a provider check first and stores nothing if it fails. The check is
\`GET /key\` where the service has one, then \`GET /models\`, at no token cost. Error messages
say what to do without repeating the provider's text, which could echo part of a key.

### Why the base URL is restricted

The URL is user input, so the server would otherwise call any address a user typed. It must
be \`https\`, with no credentials, query or fragment, and must not resolve to a private,
loopback, link-local or carrier-grade-NAT address. The check repeats on the address
actually dialled after DNS, and redirects are never followed. A local model server needs
the operator to set \`AI_ALLOW_PRIVATE_URLS=true\`, which also allows \`http\`.

## Generations

Generations are environment-scoped:

\`\`\`http
POST /v1/projects/{projectId}/environments/{envId}/ai/generations
Authorization: Bearer <dashboard token>
Content-Type: application/json

{
  "operation": "quests",
  "params": { "brief": "A mining village mystery", "count": 3, "quest_type": "story", "stage_count": 3 },
  "merge_policy": "add"
}
\`\`\`

The call answers \`202\` with a generation ID. Poll
\`GET .../ai/generations/{id}\` for status.

| Operation | Output |
|---|---|
| \`items\` | Item definitions |
| \`economy\` | Currencies plus advisory prices |
| \`progression\` | Versioned cumulative XP thresholds |
| \`achievements\` | Achievement definitions and any stats/flags they need |
| \`quests\` | Quest definitions, stages, prerequisites and rewards |
| \`explain\` | An explanation grounded in the supplied draft |
| \`tests\` | Candidate positive and negative test cases |

\`merge_policy: add\` refuses keys that already exist; \`replace\` overwrites them.

Generation status:

| Status | Meaning |
|---|---|
| \`valid\` | The proposal merged and passed \`CheckConfig\` |
| \`invalid\` | Field errors; never applied |
| \`answered\` | An explain/tests answer |
| \`failed\` | Provider failure, with a code such as \`AI_RATE_LIMITED\`, \`AI_OUTPUT_TRUNCATED\`, \`AI_REFUSED\` or \`AI_TIMEOUT\` |

The proposal is decoded strictly (unknown fields rejected), merged into a copy of the
draft, and checked with the same rules publish uses.

## Apply is human approval, not publishing

\`POST .../ai/generations/{id}/apply\` merges a \`valid\` proposal into the **draft** after
re-validating it against the current draft. It never publishes.

- \`409 DRAFT_CHANGED\` if the proposal no longer fits the draft.
- \`409 ALREADY_APPLIED\` if it was already applied.
- \`422 NOT_APPLICABLE\` if the generation is not valid.

\`POST .../discard\` closes a finished generation. Publishing remains a separate, explicit
step in Project settings.

## What the model sees

The prompt is built only from the draft through an allow-list in \`buildContext\`: keys,
names, kinds, conditions and rewards, with item metadata reduced to the slot. No player,
ledger, credential, email or live economy data is sent. Logs record operation, status, token
usage and duration, never keys, prompts or outputs.

## Operational notes

- Generations run in the background because a provider call can take minutes; the HTTP
  write timeout is 30 seconds.
- A generation running when the process exits is marked failed with
  \`ABANDONED_BY_RESTART\` on the next start. Graceful shutdown waits for running
  generations within its grace period.
- The model list in the dashboard is a suggestion. Any model ID is accepted; Test key
  checks it against the provider.

## Draft-only proposals

AI output is stored in \`ai_generations\`. Applying an approved proposal edits the single
editable draft; it does not create a configuration version. Version numbering and the
published configuration stay untouched until a person publishes.

## Related

- **Configuration** in Core concepts.
- **Security model** for key encryption and SSRF defence.
- **Project settings** in the dashboard houses the provider form.
`,Yd=`Players never use the dashboard. A project owner manages them from the **Players** screen,
using dashboard-token admin routes. Those routes run the same handlers and transaction
functions as the game, so the same validation, atomic updates, ledgers and goal evaluation
apply.

## Finding a player

\`\`\`http
GET /v1/projects/{projectId}/environments/{envId}/players?search=rookie&limit=25&cursor=...
Authorization: Bearer <dashboard token>
\`\`\`

- Newest first, cursor-paginated.
- \`search\` matches part of the display name, email or external key (case-insensitive), or
  a whole player ID.
- \`?banned=true\` lists only players with a ban in force.
- A player outside the owned environment is \`404\`, including a valid UUID from another
  tenant.

The detail route returns identity, metadata, a session summary and the ban in force. It
never returns a password or token material.

## Inspecting a player

These reuse the game's read handlers:

| Route | Data |
|---|---|
| \`GET .../players/{playerId}/inventory\` | Item stacks and equipment |
| \`GET .../players/{playerId}/currency\` | Balances |
| \`GET .../players/{playerId}/transactions\` | Economy history |
| \`GET .../players/{playerId}/progression\` | XP and level |
| \`GET .../players/{playerId}/stats\` | Counters and flags |
| \`GET .../players/{playerId}/achievements\` | Progress and status, unmasked |
| \`GET .../players/{playerId}/quests\` | Quest log, unmasked |
| \`GET .../players/{playerId}/saves\` and \`.../saves/{slot}\` | Cloud saves |
| \`GET .../players/{playerId}/bans\` | Ban history |

Hidden achievements are shown unmasked to admins, as they are to a trusted server. The
dashboard is an administrative view, not a player view.

## Performing actions

| Action | Admin route |
|---|---|
| Grant item | \`POST .../players/{playerId}/items/grant\` |
| Consume item | \`POST .../players/{playerId}/inventory/consume\` |
| Equip | \`POST .../players/{playerId}/inventory/equip\` |
| Unequip | \`POST .../players/{playerId}/inventory/unequip\` |
| Credit currency | \`POST .../players/{playerId}/currency/credit\` |
| Spend currency | \`POST .../players/{playerId}/currency/spend\` |
| Award XP | \`POST .../players/{playerId}/xp/award\` |
| Increment stat | \`POST .../players/{playerId}/stats/{statKey}/increment\` |
| Set flag | \`POST .../players/{playerId}/flags/{flagKey}/set\` |
| Claim achievement | \`POST .../players/{playerId}/achievements/{key}/claim\` |
| Accept quest | \`POST .../players/{playerId}/quests/{key}/accept\` |
| Abandon quest | \`POST .../players/{playerId}/quests/{key}/abandon\` |
| Claim quest | \`POST .../players/{playerId}/quests/{key}/claim\` |
| Submit score | \`POST .../players/{playerId}/leaderboards/{key}/scores\` |
| Write/delete a save | \`PUT|DELETE .../players/{playerId}/saves/{slot}\` |

Every write needs an \`Idempotency-Key\`, in the \`admin\` namespace. A dashboard action never
replays or conflicts with a player's or server's key. Claims use the server variants, so an
admin can claim a goal whatever its claim policy. Writes carry ledger source \`api\`, so
goals see them.

The UI confirms destructive actions: consume, deduct, abandon, delete a save, ban, replace
a ban and lift a ban.

## Bans

\`\`\`http
POST .../players/{playerId}/ban
Idempotency-Key: ban-1
Content-Type: application/json

{ "reason": "Cheating in ranked", "expires_at": "2026-12-01T00:00:00Z" }
\`\`\`

- Omit \`expires_at\` for a permanent ban.
- The reason (1–500 characters) is shown to the player.
- Banning a banned player replaces the ban; the earlier row is kept.
- A ban revokes every refresh token in the same transaction.
- \`POST .../ban/lift\` takes an optional \`{"note":"..."}\` and answers \`422 NOT_BANNED\` when
  there is no ban in force.
- \`GET .../bans\` returns the history with a derived \`status\`: \`active\`, \`expired\`,
  \`lifted\` or \`replaced\`.

Enforcement happens at login (after a correct password), refresh and every player-token
request. The trusted server and the dashboard can still act on a banned player. Scores
stay on leaderboards.

Each API instance keeps the bans in force in memory. A change is visible on the issuing
instance at once and on other instances within \`BAN_SYNC_INTERVAL\` (default 5 seconds).
Expiry needs no job.

## Cloud saves

The Saves tab lists slots, shows a JSON editor keyed by \`slot:version\`, sends
\`expected_version\`, and confirms deletion. It uses the game's save handlers, so the slot
limit, 256 KiB limit and conflict behaviour are identical.

## Activity

The environment-level **Dashboard** shows CCU and DAU derived from session issuance. It
contains counts only, never player identifiers.

## What is not included

- There is no separate audit log. Ledger rows and their \`reason\` are the record of what
  happened.
- There is no "sign this player out without banning them" action.
- Only the dashboard can ban; a server credential cannot.
- Admin corrective grants count toward goals because they use source \`api\`.

## Related

- **Players and sessions** for the player-facing identity model.
- **Cloud saves** and **Moderation and bans** for the feature rules.
- **API reference → Dashboard routes** for exact paths and parameters.
`,$d=`Every route is under \`/v1\`. Requests and responses are JSON, except save \`data\`, which is\r
any JSON value. Timestamps are UTC RFC3339.\r
\r
The machine-readable contract is [\`openapi.yaml\`](./openapi.yaml), copied from the backend\r
repository. The API reference below is the human guide; the OpenAPI file is the source of\r
truth for request and response schemas.\r
\r
## Base URLs\r
\r
Local full stack:\r
\r
\`\`\`text\r
Dashboard proxy: http://localhost:5174/v1\r
API directly:    http://localhost:8080/v1\r
Health:          http://localhost:8080/healthz\r
\`\`\`\r
\r
In production, serve the dashboard and API on the same origin behind TLS, or set the\r
dashboard's \`VITE_API_URL\` to an API origin the browser can reach.\r
\r
## Response envelope\r
\r
Success:\r
\r
\`\`\`json\r
{\r
  "data": {},\r
  "meta": { "request_id": "6f1c..." }\r
}\r
\`\`\`\r
\r
Failure:\r
\r
\`\`\`json\r
{\r
  "error": {\r
    "code": "INSUFFICIENT_FUNDS",\r
    "message": "The player does not have enough currency.",\r
    "details": {}\r
  },\r
  "meta": { "request_id": "6f1c..." }\r
}\r
\`\`\`\r
\r
\`meta.request_id\` is present on every response and is also in the server logs. Include it\r
when reporting a problem. Some responses add pagination or limit fields to \`meta\`:\r
\`next_cursor\`, \`max_slots\`, \`max_bytes\`.\r
\r
## Authentication\r
\r
| Principal | Credential | How it is sent |\r
|---|---|---|\r
| Dashboard user | Access JWT | \`Authorization: Bearer <token>\` |\r
| Player | Access JWT | \`Authorization: Bearer <token>\` |\r
| Trusted server | Environment credential | \`X-Server-Credential: <prefix.secret>\` |\r
| Public | Public environment ID | \`?environment_id=<public_id>\` or \`X-Public-Environment\` |\r
\r
Dashboard and player tokens are different kinds. A player token cannot call dashboard\r
routes, and a dashboard token cannot call player self-service routes. A server credential\r
is environment-scoped and acts on any player in that environment.\r
\r
Never put a server credential in a shipped game client. Use a player token in the client\r
and a server credential only on your backend.\r
\r
### Dashboard session\r
\r
\`POST /v1/auth/login\` returns a 15-minute access token and sets an httpOnly, rotating\r
refresh cookie (\`rs_dashboard_refresh\`, path \`/v1/auth\`, \`SameSite=Strict\`, \`Secure\` unless\r
\`APP_ENV=local\`). \`POST /v1/auth/refresh\` rotates the cookie and returns a new access token.\r
Reusing a rotated cookie revokes the sign-in family and answers \`401 SESSION_REUSE\`.\r
\`POST /v1/auth/logout\` revokes the session and clears the cookie.\r
\r
### Player session\r
\r
\`POST /v1/players/login\` (or register) returns a short-lived access token and an opaque\r
refresh token. Send the refresh token to \`POST /v1/players/refresh\` to rotate both. Reusing\r
a revoked token revokes its family (\`401 REFRESH_TOKEN_REUSE\`).\r
\r
## Idempotency\r
\r
Mutating routes that move value or change player state require:\r
\r
\`\`\`http\r
Idempotency-Key: <unique value for this logical action>\r
\`\`\`\r
\r
Rules:\r
\r
- Same key + same normalized payload → the original result, with its original status.\r
- Same key + different payload → \`409 IDEMPOTENCY_CONFLICT\`.\r
- Keys are namespaced by actor kind and target player. Dashboard, player and server keys\r
  do not collide.\r
- Failed validation stores nothing.\r
- Records expire after 30 days; a later retry is a new operation.\r
- Batch entries carry their own key.\r
\r
Generate a UUID per action and reuse it only while retrying that action.\r
\r
## Pagination\r
\r
Cursor-paginated lists (player directory, economy history) return rows plus\r
\`meta.next_cursor\`. Pass it back as \`?cursor=\`. \`limit\` bounds the page size. Do not assume\r
a total count.\r
\r
## Time and time zones\r
\r
- All timestamps are UTC RFC3339, for example \`2026-11-22T12:00:00Z\`.\r
- Windows and seasons are start-inclusive, end-exclusive.\r
- Daily quest periods reset at 00:00 UTC; weekly periods reset Monday 00:00 UTC.\r
- The server stamps a mutation with the same clock it used for its checks.\r
\r
## Limits\r
\r
| Limit | Default | Notes |\r
|---|---|---|\r
| Request body | 1 MiB | Larger bodies are refused |\r
| Auth attempts (register, login, refresh) | 30/minute per IP and route | \`AUTH_RATE_LIMIT_PER_MINUTE\` |\r
| Project request quota | 1,200,000/minute | \`project_quotas\` or env defaults |\r
| Project write quota | 600,000/minute | Every batch entry counts as a write |\r
| Batch entries | 500 | \`QUOTA_MAX_BATCH_ENTRIES\` |\r
| Score range | ±(2^53−1) | Redis projection exactness |\r
\r
Rate-limited responses are \`429\` with \`Retry-After\`. The codes are \`RATE_LIMITED\` for\r
authentication and \`QUOTA_EXCEEDED\` for project quotas.\r
\r
## Status codes\r
\r
| Status | Meaning |\r
|---|---|\r
| \`200\` | Success |\r
| \`201\` | Created (player, ban, save create, score submission) |\r
| \`202\` | Accepted (AI generation queued) |\r
| \`400\` | Malformed JSON or invalid field format |\r
| \`401\` | Missing, invalid or expired authentication |\r
| \`403\` | Authenticated but not allowed |\r
| \`404\` | Missing or outside the caller's tenant scope |\r
| \`409\` | Idempotency conflict or conflicting state |\r
| \`422\` | Business validation failure |\r
| \`429\` | Rate limit or quota exceeded |\r
| \`500\` | Unexpected failure; no internals leaked |\r
\r
See **Errors and status codes** for the code list.\r
\r
## cURL setup\r
\r
\`\`\`bash\r
API=http://localhost:8080\r
\r
DASHBOARD_TOKEN=$(curl -s "$API/v1/auth/login" \\\r
  -H 'Content-Type: application/json' \\\r
  -d '{"email":"admin@realmstack.local","password":"RealmStackLocal!2026"}' \\\r
  | python -c 'import json,sys;print(json.load(sys.stdin)["data"]["access_token"])')\r
\r
PLAYER_TOKEN=$(curl -s "$API/v1/players/login" \\\r
  -H 'Content-Type: application/json' \\\r
  -d '{"public_environment_id":"pub_realmstack_demo_dev","email":"player@realmstack.local","password":"PlayerLocal!2026"}' \\\r
  | python -c 'import json,sys;print(json.load(sys.stdin)["data"]["access_token"])')\r
\`\`\`\r
\r
Then:\r
\r
\`\`\`bash\r
curl -s "$API/v1/players/me" -H "Authorization: Bearer $PLAYER_TOKEN"\r
curl -s "$API/v1/projects" -H "Authorization: Bearer $DASHBOARD_TOKEN"\r
\`\`\`\r
\r
## Versioning\r
\r
The URL prefix is \`/v1\`. Breaking changes should introduce a new prefix rather than\r
silently changing shapes. The OpenAPI document is the contract used by the generated\r
TypeScript client; the backend's test suite fails when a route and the document disagree\r
in either direction.\r
`,Xd='All routes on this page use a dashboard user token:\n\n```http\nAuthorization: Bearer <access_token>\n```\n\nProject and environment ownership is checked by middleware. A valid UUID the user does not\nown is `404`, as is a player outside the owned environment.\n\n## Authentication\n\n| Method | Path | Purpose |\n|---|---|---|\n| `POST` | `/v1/auth/register` | Create a dashboard user |\n| `POST` | `/v1/auth/login` | Sign in; returns an access token and sets the refresh cookie |\n| `POST` | `/v1/auth/refresh` | Rotate the refresh cookie; returns a new access token |\n| `POST` | `/v1/auth/logout` | Revoke the session and clear the cookie |\n\n```json\n{ "email": "admin@realmstack.local", "password": "RealmStackLocal!2026" }\n```\n\n## Projects and environments\n\n| Method | Path | Purpose |\n|---|---|---|\n| `GET` | `/v1/projects` | List owned projects; `?include_archived=true` includes archived |\n| `POST` | `/v1/projects` | Create a project and its default environment |\n| `GET` | `/v1/projects/{projectId}` | Read a project |\n| `PATCH` | `/v1/projects/{projectId}` | Update name/slug, or set `status` to `archived`/`active` |\n| `GET` | `/v1/projects/{projectId}/environments` | List environments |\n| `POST` | `/v1/projects/{projectId}/environments` | Create `{ "name": "production" }` |\n\nProjects are archived, never deleted. Runtime entry points require `status=\'active\'`.\nArchiving keeps all data and stops server credentials, player registration/login/refresh\nand public leaderboard reads. Already-issued player access tokens run out within their\n15-minute lifetime.\n\n## Server credentials\n\n| Method | Path | Purpose |\n|---|---|---|\n| `GET` | `/v1/projects/{projectId}/environments/{envId}/credentials` | List metadata (prefix, created, revoked) |\n| `POST` | `/v1/projects/{projectId}/environments/{envId}/credentials` | Issue a credential; the secret is returned once |\n| `POST` | `/v1/credentials/{id}/revoke` | Revoke a credential |\n\nOnly a hash is stored. A revoked credential stops working on that instance immediately and\non other instances within `CREDENTIAL_CACHE_TTL` (at most 60 seconds).\n\n## Configuration\n\n| Method | Path | Purpose |\n|---|---|---|\n| `GET` | `.../configurations/draft` | Read the editable draft |\n| `PUT` | `.../configurations/draft` | Replace the draft |\n| `POST` | `.../configurations/validate` | Validate a supplied body, or the stored draft when empty |\n| `POST` | `.../configurations/publish` | Validate and publish an immutable version |\n| `GET` | `.../configurations/versions` | List published versions |\n| `GET` | `.../configurations/published` | Read the live configuration |\n| `POST` | `.../configurations/versions/{version}/rollback` | Republish an earlier version as a new one |\n\nThe draft shape:\n\n```json\n{\n  "items": [],\n  "currencies": [],\n  "progression": [100, 300, 700, 1500],\n  "leaderboards": [],\n  "stats": [],\n  "achievements": [],\n  "quests": [],\n  "editor_layout": {}\n}\n```\n\nDefinition edits are available individually and update only the draft:\n\n| Method | Path |\n|---|---|\n| `GET` / `POST` | `.../{items|currencies|leaderboards|stats|achievements|quests}` |\n| `GET` / `PUT` / `DELETE` | `.../{items|currencies|leaderboards|stats|achievements|quests}/{key}` |\n| `GET` / `PUT` | `.../progression` |\n\nBodies are validated and unknown fields are rejected. A single achievement or quest is\nshape-checked on its definition route; references and quest prerequisite cycles are checked\nby validate and publish.\n\nValidation and publish failures return field paths:\n\n```json\n{\n  "error": {\n    "code": "INVALID_CONFIGURATION",\n    "message": "The configuration is invalid.",\n    "details": {\n      "errors": [\n        { "field": "achievements[2].conditions[0].stat_key", "message": "Unknown stat." }\n      ]\n    }\n  },\n  "meta": { "request_id": "..." }\n}\n```\n\n## Player management\n\n| Method | Path | Purpose |\n|---|---|---|\n| `GET` | `.../players?search=&limit=&cursor=&banned=true` | Searchable, cursor-paginated directory |\n| `GET` | `.../players/{playerId}` | Profile, metadata, session summary, ban in force |\n| `GET` | `.../players/{playerId}/inventory` | Inventory |\n| `GET` | `.../players/{playerId}/currency` | Balances |\n| `GET` | `.../players/{playerId}/transactions` | Economy history |\n| `GET` | `.../players/{playerId}/progression` | XP and level |\n| `GET` | `.../players/{playerId}/stats` | Counters and flags |\n| `GET` | `.../players/{playerId}/achievements` | Progress, unmasked |\n| `GET` | `.../players/{playerId}/quests` | Quest log, unmasked |\n| `GET` | `.../players/{playerId}/saves` | Save slot summaries |\n| `GET` | `.../players/{playerId}/saves/{slot}` | One save with data |\n| `GET` | `.../players/{playerId}/bans` | Ban history |\n\nWrites on behalf of a player:\n\n| Method | Path |\n|---|---|\n| `POST` | `.../players/{playerId}/items/grant` |\n| `POST` | `.../players/{playerId}/inventory/consume` |\n| `POST` | `.../players/{playerId}/inventory/equip` |\n| `POST` | `.../players/{playerId}/inventory/unequip` |\n| `POST` | `.../players/{playerId}/currency/credit` |\n| `POST` | `.../players/{playerId}/currency/spend` |\n| `POST` | `.../players/{playerId}/xp/award` |\n| `POST` | `.../players/{playerId}/stats/{statKey}/increment` |\n| `POST` | `.../players/{playerId}/flags/{flagKey}/set` |\n| `POST` | `.../players/{playerId}/achievements/{key}/claim` |\n| `POST` | `.../players/{playerId}/quests/{key}/accept` |\n| `POST` | `.../players/{playerId}/quests/{key}/abandon` |\n| `POST` | `.../players/{playerId}/quests/{key}/claim` |\n| `POST` | `.../players/{playerId}/leaderboards/{key}/scores` |\n| `PUT` | `.../players/{playerId}/saves/{slot}` |\n| `DELETE` | `.../players/{playerId}/saves/{slot}?expected_version=n` |\n\nEvery write needs an `Idempotency-Key`. Admin claims ignore the claim policy. Writes use\nledger source `api`.\n\n## Bans\n\n| Method | Path | Purpose |\n|---|---|---|\n| `POST` | `.../players/{playerId}/ban` | Ban or replace a ban |\n| `POST` | `.../players/{playerId}/ban/lift` | Lift the ban in force |\n| `GET` | `.../players/{playerId}/bans` | History |\n\n```json\n{ "reason": "Cheating in ranked", "expires_at": "2026-12-01T00:00:00Z" }\n```\n\nOmit `expires_at` for a permanent ban. A ban revokes every refresh token in the same\ntransaction.\n\n## Activity and statistics\n\n| Method | Path | Purpose |\n|---|---|---|\n| `GET` | `.../activity` | CCU (24 h, 15-minute buckets) and DAU (30 UTC days) |\n| `GET` | `.../achievements/stats` | Claim counts per published achievement |\n| `GET` | `.../quests/stats` | Acceptance, abandon and claim counts per published quest |\n\nThese contain no player identifiers.\n\n## AI assistant\n\nAI routes answer `503 AI_UNAVAILABLE` when the deployment has no `AI_ENCRYPTION_KEY`.\n\n### Per user\n\n| Method | Path |\n|---|---|\n| `GET` / `PUT` / `DELETE` | `/v1/ai/settings` |\n| `POST` | `/v1/ai/settings/test` |\n\n### Per environment\n\n| Method | Path |\n|---|---|\n| `GET` / `POST` | `.../ai/generations` |\n| `GET` | `.../ai/generations/{id}` |\n| `POST` | `.../ai/generations/{id}/apply` |\n| `POST` | `.../ai/generations/{id}/discard` |\n\nApplying a generation edits the draft only; it never publishes.\n\n## Health\n\n`GET /healthz` is public and returns `{"data":{"status":"ok"},"meta":{"request_id":"..."}}`.\n',Qd='Player routes use a player access token:\n\n```http\nAuthorization: Bearer <player access token>\n```\n\nRegistration and login are public and select the tenant with a public environment ID.\n\n## Registration and login\n\n| Method | Path | Auth | Purpose |\n|---|---|---|---|\n| `POST` | `/v1/players/register` | Public | Create a player; rate limited |\n| `POST` | `/v1/players/login` | Public | Sign in; rate limited |\n| `POST` | `/v1/players/refresh` | Refresh token | Rotate the refresh token |\n\n```json\n{\n  "public_environment_id": "pub_realmstack_demo_dev",\n  "email": "player@example.com",\n  "password": "A-long-password",\n  "display_name": "Rookie Pilot"\n}\n```\n\n`environment_id` is accepted as an alias for `public_environment_id`; an internal UUID is\nnot accepted. The response has `player`, `access_token`, `refresh_token`, `token_type` and\n`expires_in`.\n\n```json\n{ "refresh_token": "<opaque token>" }\n```\n\nRotation returns a new pair. Reuse of a revoked token is `401 REFRESH_TOKEN_REUSE` and\nrevokes the family. A banned player is `403 PLAYER_BANNED`.\n\n## Profile\n\n| Method | Path | Purpose |\n|---|---|---|\n| `GET` | `/v1/players/me` | Read the profile |\n| `PATCH` | `/v1/players/me` | Update display name and metadata |\n\n## Inventory\n\n| Method | Path | Body |\n|---|---|---|\n| `GET` | `/v1/players/me/inventory` | — |\n| `GET` | `/v1/players/me/inventory/{itemKey}` | — |\n| `POST` | `/v1/players/me/inventory/consume` | `{item_key, quantity, reason?, reference?}` |\n| `POST` | `/v1/players/me/inventory/equip` | `{item_key, slot}` |\n| `POST` | `/v1/players/me/inventory/unequip` | `{slot}` |\n\nWrites need `Idempotency-Key`. A consume above the owned quantity is\n`422 INSUFFICIENT_ITEMS`; equipping an item without a slot is `422 ITEM_NOT_EQUIPPABLE`.\n\n## Economy\n\n| Method | Path | Body / query |\n|---|---|---|\n| `GET` | `/v1/players/me/currency` | — |\n| `POST` | `/v1/players/me/currency/spend` | `{currency_key, amount, reason?, reference?}` |\n| `GET` | `/v1/players/me/transactions?limit=&cursor=` | Newest first |\n\n```bash\ncurl -s http://localhost:8080/v1/players/me/currency/spend \\\n  -H "Authorization: Bearer $PLAYER_TOKEN" \\\n  -H \'Idempotency-Key: shop-order-77\' \\\n  -H \'Content-Type: application/json\' \\\n  -d \'{"currency_key":"credits","amount":250,"reason":"shop_purchase","reference":"shop-order-77"}\'\n```\n\nA balance below zero is never written. An insufficient balance is `422 INSUFFICIENT_FUNDS`.\n\n## Progression and stats\n\n| Method | Path | Purpose |\n|---|---|---|\n| `GET` | `/v1/players/me/progression` | `total_xp`, `level`, `version`, `thresholds` |\n| `GET` | `/v1/players/me/stats` | Own counters and flags |\n\nPlayers cannot award XP or write stats. Those are trusted server routes.\n\n## Achievements\n\n| Method | Path | Purpose |\n|---|---|---|\n| `GET` | `/v1/players/me/achievements` | Status and per-condition progress |\n| `POST` | `/v1/players/me/achievements/{key}/claim` | Claim a completed `player` policy goal |\n\nA hidden achievement still in progress is masked to the player. A claim of a `server`\npolicy goal is `403 CLAIM_NOT_ALLOWED`; an incomplete goal is `422 NOT_COMPLETED`; a second\nclaim is `409 ALREADY_CLAIMED`.\n\n## Quests\n\n| Method | Path | Purpose |\n|---|---|---|\n| `GET` | `/v1/players/me/quests` | Quest log with stage progress |\n| `POST` | `/v1/players/me/quests/{key}/accept` | Accept an available quest |\n| `POST` | `/v1/players/me/quests/{key}/abandon` | Abandon an active quest |\n| `POST` | `/v1/players/me/quests/{key}/claim` | Claim earned stage/completion rewards |\n\nAccept can fail with `409 QUEST_ALREADY_ACTIVE`, `422 QUEST_LOCKED`,\n`422 QUEST_NOT_AVAILABLE` or `422 QUEST_EXPIRED`. Abandon requires an active quest\n(`422 QUEST_NOT_ACTIVE`). Claim can return `409 ALREADY_CLAIMED` or\n`422 NOT_COMPLETED`.\n\n```bash\ncurl -s http://localhost:8080/v1/players/me/quests/into_the_mine/accept \\\n  -H "Authorization: Bearer $PLAYER_TOKEN" \\\n  -H \'Idempotency-Key: accept-into-the-mine-1\'\n```\n\n## Leaderboards\n\n| Method | Path | Purpose |\n|---|---|---|\n| `POST` | `/v1/leaderboards/{key}/scores` | Submit `{ "score": 18450 }` |\n| `GET` | `/v1/leaderboards/{key}?limit=10` | Top entries plus the caller\'s rank and score |\n\nA player token on the read includes `player_rank` and `player_score`. Without a token, use\nthe public environment scope documented in **Public and leaderboard routes**.\n\n## Cloud saves\n\n| Method | Path | Purpose |\n|---|---|---|\n| `GET` | `/v1/players/me/saves` | Slot summaries; limits in `meta` |\n| `GET` | `/v1/players/me/saves/{slot}` | One save with data |\n| `PUT` | `/v1/players/me/saves/{slot}` | Create or replace; optional `expected_version` |\n| `DELETE` | `/v1/players/me/saves/{slot}?expected_version=n` | Delete |\n\n```json\n{ "data": { "chapter": 3 }, "expected_version": 2 }\n```\n\nThe first write is version 1. A stale `expected_version` is `409 SAVE_VERSION_CONFLICT`\nwith `details.current_version`. See **Cloud saves**.\n\n## Errors\n\nEvery mutation requires `Idempotency-Key`, including `PATCH /v1/players/me`. Reads do\nnot. Follow the contract in `openapi.yaml`; when in doubt, send a fresh key.\n\nPlayer routes commonly return:\n\n| Code | Status |\n|---|---|\n| `INVALID_CREDENTIALS` | 401 |\n| `INVALID_REFRESH_TOKEN` | 401 |\n| `REFRESH_TOKEN_REUSE` | 401 |\n| `PLAYER_BANNED` | 403 |\n| `CLAIM_NOT_ALLOWED` | 403 |\n| `NOT_FOUND` | 404 |\n| `ALREADY_CLAIMED` | 409 |\n| `QUEST_ALREADY_ACTIVE` | 409 |\n| `SAVE_VERSION_CONFLICT` | 409 |\n| `INSUFFICIENT_FUNDS` / `INSUFFICIENT_ITEMS` | 422 |\n| `NOT_COMPLETED` / `QUEST_LOCKED` | 422 |\n| `VALIDATION_ERROR` | 422 |\n',Jd='Trusted server routes are for your game backend, never for a shipped client. They use one\nenvironment-scoped credential:\n\n```http\nX-Server-Credential: <prefix.secret>\n```\n\nThe credential selects the project and environment. A player outside that environment is\n`404`. The credential is shown once when issued and stored only as a hash; revoke it if it\nleaks.\n\n## Player writes\n\n| Method | Path | Body |\n|---|---|---|\n| `POST` | `/v1/server/players/{playerId}/items/grant` | `{item_key, quantity, reason?, reference?}` |\n| `POST` | `/v1/server/players/{playerId}/currency/credit` | `{currency_key, amount, reason?, reference?}` |\n| `POST` | `/v1/server/players/{playerId}/xp/award` | `{amount, reason?, reference?}` |\n| `POST` | `/v1/server/players/{playerId}/stats/{statKey}/increment` | `{amount, reason?, reference?}` |\n| `POST` | `/v1/server/players/{playerId}/flags/{flagKey}/set` | Optional `{reason?, reference?}` |\n\nEvery write needs `Idempotency-Key`. Amounts and quantities must be positive. These are the\nonly ways to move trusted value: a player token cannot grant, credit, award XP, increment a\nstat or set a flag.\n\n```bash\ncurl -s "http://localhost:8080/v1/server/players/$PLAYER_ID/items/grant" \\\n  -H \'X-Server-Credential: rs_demo.realmstack-local-server-secret\' \\\n  -H \'Idempotency-Key: match-981-reward-1\' \\\n  -H \'Content-Type: application/json\' \\\n  -d \'{"item_key":"plasma_rifle","quantity":1,"reason":"match_reward","reference":"match-981"}\'\n```\n\n## Player reads and claims\n\n| Method | Path | Purpose |\n|---|---|---|\n| `GET` | `/v1/server/players/{playerId}/stats` | Counters and flags |\n| `GET` | `/v1/server/players/{playerId}/achievements` | Unmasked progress |\n| `POST` | `/v1/server/players/{playerId}/achievements/{key}/claim` | Claim any completed achievement |\n| `GET` | `/v1/server/players/{playerId}/quests` | Unmasked quest log |\n| `POST` | `/v1/server/players/{playerId}/quests/{key}/accept` | Accept for the player |\n| `POST` | `/v1/server/players/{playerId}/quests/{key}/claim` | Claim any completed quest rewards |\n\nThe server claim routes ignore the claim policy. Use them when conditions depend on data\nthe player submits, such as leaderboard scores, and set `claimable_by: "server"` so the\nplayer cannot self-claim. A server token can read achievements and quests unmasked,\nincluding hidden achievements.\n\nThe server route set does not include inventory, currency or progression reads. Use the\nplayer routes for those, or the dashboard for support.\n\n## Cloud saves\n\n| Method | Path |\n|---|---|\n| `GET` | `/v1/server/players/{playerId}/saves` |\n| `GET` | `/v1/server/players/{playerId}/saves/{slot}` |\n| `PUT` | `/v1/server/players/{playerId}/saves/{slot}` |\n| `DELETE` | `/v1/server/players/{playerId}/saves/{slot}?expected_version=n` |\n\nWrites require `Idempotency-Key` and may send `expected_version`. See **Cloud saves**.\n\n## Batch writes\n\n`POST /v1/server/batch` applies many writes across any players in the credential\'s\nenvironment in one request. It is the recommended path for reporting a match result.\n\n```json\n{\n  "entries": [\n    {\n      "type": "grant",\n      "idempotency_key": "match-981-grant-p1",\n      "player_id": "00000000-0000-0000-0000-000000000001",\n      "item_key": "plasma_rifle",\n      "quantity": 1,\n      "reason": "match_reward",\n      "reference": "match-981"\n    },\n    {\n      "type": "credit",\n      "idempotency_key": "match-981-credit-p1",\n      "player_id": "00000000-0000-0000-0000-000000000001",\n      "currency_key": "credits",\n      "amount": 250,\n      "reason": "match_reward",\n      "reference": "match-981"\n    },\n    {\n      "type": "xp",\n      "idempotency_key": "match-981-xp-p1",\n      "player_id": "00000000-0000-0000-0000-000000000001",\n      "amount": 120,\n      "reason": "match_complete",\n      "reference": "match-981"\n    }\n  ]\n}\n```\n\n| Field | Meaning |\n|---|---|\n| `type` | `grant`, `credit`, `xp`, `stat` or `flag` |\n| `idempotency_key` | Required per entry, 1–200 characters |\n| `player_id` | Target player in the credential\'s environment |\n| `item_key` / `quantity` | For `grant` |\n| `currency_key` / `amount` | For `credit` |\n| `amount` | For `xp` and `stat` |\n| `stat_key` / `flag_key` | For `stat` / `flag` |\n| `reason` / `reference` | Optional ledger metadata |\n\nEach entry runs in its own savepoint with the normal idempotency algorithm. One failing\nentry does not roll back the others. Entries for the same player apply in request order.\nThe HTTP status is `200` when the batch was accepted; each result has its own status:\n\n```json\n{\n  "applied": 2,\n  "results": [\n    { "index": 0, "idempotency_key": "...", "type": "grant", "status": 201, "data": {} },\n    { "index": 1, "idempotency_key": "...", "type": "credit", "status": 422, "error": { "code": "INSUFFICIENT_FUNDS", "message": "..." } }\n  ]\n}\n```\n\nLimits: the project\'s `max_batch_entries` (default 500) and the write quota. A batch that\nis too large is `422 BATCH_SIZE`; an exhausted quota is `429 QUOTA_EXCEEDED`. Every entry\ncounts as a write.\n\n## Errors\n\n| Code | Status |\n|---|---|\n| `IDEMPOTENCY_KEY_REQUIRED` | 400 |\n| `NOT_FOUND` | 404 (player outside the environment, or unknown definition) |\n| `WRONG_STAT_KIND` | 422 |\n| `STACK_LIMIT` / `BALANCE_LIMIT` | 422 |\n| `PROGRESSION_NOT_PUBLISHED` | 422 |\n| `CLAIM_NOT_ALLOWED` | 403 |\n| `ALREADY_CLAIMED` / `NOT_COMPLETED` | 409 / 422 |\n| `QUOTA_EXCEEDED` | 429 |\n',Zd=`These routes need no dashboard or server credential. They either take a public environment
identifier or a player token.

## Selecting the tenant

Registration and login accept the public environment identifier as:

- \`public_environment_id\` in the JSON body,
- the legacy alias \`environment_id\` in the body, or
- the \`X-Public-Environment\` header.

The value is the environment's \`public_id\`, for example \`pub_realmstack_demo_dev\`. An
internal environment UUID is not accepted. The public ID is not a secret and grants no
authorization by itself; it only selects which tenant to authenticate against.

Leaderboard reads accept \`?environment_id=<public_id>\`. A player token can read the same
board and then also receives that player's rank.

## Registration and login

| Method | Path | Rate limited |
|---|---|---|
| \`POST\` | \`/v1/players/register\` | Yes, per IP and route |
| \`POST\` | \`/v1/players/login\` | Yes, per IP and route |
| \`POST\` | \`/v1/players/refresh\` | Yes |

\`\`\`bash
curl -s http://localhost:8080/v1/players/register \\
  -H 'Content-Type: application/json' \\
  -d '{
    "public_environment_id": "pub_realmstack_demo_dev",
    "email": "new.player@example.com",
    "password": "A-long-player-password",
    "display_name": "New Player"
  }'
\`\`\`

The response contains the player, a short-lived access token and an opaque refresh token.
Store the refresh token securely and rotate it through \`/v1/players/refresh\`.

A banned player gets \`403 PLAYER_BANNED\` at login only after a correct password, so a ban is
not revealed to someone who only knows the email. The same code is returned at refresh and
on every player-token request, with the reason and expiry in \`details\`.

## Leaderboard read

\`\`\`bash
curl -s 'http://localhost:8080/v1/leaderboards/global?environment_id=pub_realmstack_demo_dev&limit=10'
\`\`\`

\`\`\`json
{
  "key": "global",
  "entries": [
    { "player_id": "...", "display_name": "Rookie Pilot", "score": 18450, "rank": 1, "submitted_at": "..." }
  ]
}
\`\`\`

With a player token:

\`\`\`bash
curl -s 'http://localhost:8080/v1/leaderboards/global?limit=10' \\
  -H "Authorization: Bearer $PLAYER_TOKEN"
\`\`\`

The response adds \`player_rank\` and \`player_score\`. \`limit\` bounds the top-N scan; the
rank is one indexed count. A board outside its season or inactive is returned as
\`422 LEADERBOARD_CLOSED\` on submission; reads of an unknown or unpublished board are
\`404\`.

## Score submission

Score submission is a player route, so it is authenticated even though the board read is
public:

\`\`\`bash
curl -s http://localhost:8080/v1/leaderboards/global/scores \\
  -H "Authorization: Bearer $PLAYER_TOKEN" \\
  -H 'Idempotency-Key: score-2026-11-22-1' \\
  -H 'Content-Type: application/json' \\
  -d '{"score": 18450}'
\`\`\`

The response is \`201\` with \`leaderboard_key\`, \`score\` and \`submitted_at\`. The score is an
integer bounded to ±(2^53−1). The best score and earliest tie-break are maintained in the
same transaction.

## Archived projects

Archiving a project stops server credentials, player registration/login/refresh and public
leaderboard reads. An already-issued player access token remains valid until it expires
(up to 15 minutes), a deliberate bounded grace period.

## Health

\`GET /healthz\` is public and returns a small status envelope. It is suitable for a load
balancer or container health check.
`,eh='Every failure uses the same envelope:\n\n```json\n{\n  "error": {\n    "code": "INSUFFICIENT_FUNDS",\n    "message": "The player does not have enough currency.",\n    "details": {}\n  },\n  "meta": { "request_id": "6f1c..." }\n}\n```\n\n`code` is stable and safe to branch on. `message` is human-readable and may change.\n`details` carries machine-readable context.\n\n## Validation details\n\nValidation failures are `422` and put field errors in `details.errors`:\n\n```json\n{\n  "error": {\n    "code": "INVALID_CONFIGURATION",\n    "message": "The configuration is invalid.",\n    "details": {\n      "errors": [\n        { "field": "quests[1].requires_quests[0]", "message": "Creates a prerequisite cycle." },\n        { "field": "achievements[2].conditions[0].stat_key", "message": "Unknown stat." }\n      ]\n    }\n  },\n  "meta": { "request_id": "..." }\n}\n```\n\nThe `field` is a JSON path into the submitted body. A dashboard maps it to the matching\ninput. The path uses array indexes, for example `items[2].max_stack`.\n\n| Code | Used by |\n|---|---|\n| `VALIDATION_ERROR` | Single definitions, body fields, amounts, save bodies |\n| `INVALID_CONFIGURATION` | Whole-draft validate and publish, AI proposal apply |\n| `INVALID_REQUEST` | Malformed JSON, unknown fields, invalid definition JSON |\n\n## Status semantics\n\n| Status | When |\n|---|---|\n| `400` | Malformed JSON, invalid format, missing required `Idempotency-Key` |\n| `401` | Missing, invalid or expired authentication |\n| `403` | Authenticated but not allowed, wrong claim policy, banned player |\n| `404` | Missing, or outside the caller\'s tenant scope |\n| `409` | Idempotency conflict or conflicting state |\n| `422` | Business validation failure |\n| `429` | Rate limit or quota exceeded |\n| `500` | Unexpected failure; internals are logged, not returned |\n\nA `404` is deliberately used for an existing resource from another tenant. The API never\nconfirms whether a UUID exists elsewhere.\n\n## Common codes\n\n### Request and authentication\n\n| Code | Status | Meaning |\n|---|---|---|\n| `UNAUTHORIZED` | 401 | No valid access token or server credential |\n| `INVALID_CREDENTIALS` | 401 | Wrong email or password |\n| `INVALID_REFRESH_TOKEN` | 401 | Unknown, expired or malformed refresh token |\n| `REFRESH_TOKEN_REUSE` | 401 | A rotated token was reused; the family is revoked |\n| `SESSION_REUSE` | 401 | A rotated dashboard cookie was reused; sign in again |\n| `PLAYER_BANNED` | 403 | Ban in force; `details.reason`, `details.expires_at` |\n| `RATE_LIMITED` | 429 | Authentication or AI rate limit; honour `Retry-After` |\n| `QUOTA_EXCEEDED` | 429 | Project request/write quota exhausted |\n| `IDEMPOTENCY_KEY_REQUIRED` | 400 | Mutation without `Idempotency-Key` |\n| `IDEMPOTENCY_CONFLICT` | 409 | Same key, different payload |\n| `INVALID_REQUEST` | 400 | Malformed body or unknown fields |\n| `INTERNAL_ERROR` | 500 | Unexpected failure |\n\n### Configuration\n\n| Code | Status | Meaning |\n|---|---|---|\n| `NOT_FOUND` | 404 | Definition or draft entry not found |\n| `CONFLICT` | 409 | A definition with that key already exists |\n| `VALIDATION_ERROR` | 422 | Invalid definition or body |\n| `INVALID_CONFIGURATION` | 422 | Whole configuration is invalid |\n\n### Inventory and economy\n\n| Code | Status | Meaning |\n|---|---|---|\n| `STACK_LIMIT` | 422 | Grant would exceed `max_stack` |\n| `INSUFFICIENT_ITEMS` | 422 | Not enough items to consume |\n| `ITEM_NOT_OWNED` | 422 | Equip/unequip target is not owned |\n| `ITEM_NOT_EQUIPPABLE` | 422 | Item has no equipment slot |\n| `INVALID_SLOT` | 422 | Slot does not match the item |\n| `INSUFFICIENT_FUNDS` | 422 | Balance would go below zero |\n| `BALANCE_LIMIT` | 422 | Balance would exceed the supported range |\n| `WRONG_STAT_KIND` | 422 | Counter used as a flag or the reverse |\n| `PROGRESSION_NOT_PUBLISHED` | 422 | XP award before any progression version |\n\n### Leaderboards\n\n| Code | Status | Meaning |\n|---|---|---|\n| `NOT_FOUND` | 404 | Board is not published or not in scope |\n| `LEADERBOARD_CLOSED` | 422 | Board is outside its season or inactive |\n| `VALIDATION_ERROR` | 422 | Score is outside ±(2^53−1) or not an integer |\n\n### Achievements and quests\n\n| Code | Status | Meaning |\n|---|---|---|\n| `CLAIM_NOT_ALLOWED` | 403 | Claim policy requires the server |\n| `ALREADY_CLAIMED` | 409 | Already claimed (per period for quests) |\n| `NOT_COMPLETED` | 422 | Conditions are not met |\n| `REWARD_UNAVAILABLE` | 422 | A reward cannot be paid (for example a full stack); the claim rolls back |\n| `QUEST_LOCKED` | 422 | Prerequisites are incomplete |\n| `QUEST_NOT_AVAILABLE` | 422 | Not available yet or not acceptable |\n| `QUEST_EXPIRED` | 422 | Availability window closed |\n| `QUEST_ALREADY_ACTIVE` | 409 | Already accepted |\n| `QUEST_NOT_ACTIVE` | 422 | Abandon/claim without an active quest |\n\n### Saves and bans\n\n| Code | Status | Meaning |\n|---|---|---|\n| `SAVE_VERSION_CONFLICT` | 409 | `expected_version` is stale; `details.current_version` |\n| `SAVE_TOO_LARGE` | 422 | Compacted JSON exceeds 256 KiB |\n| `SAVE_SLOT_LIMIT` | 422 | Creating more than 10 slots |\n| `NOT_FOUND` | 404 | Slot or ban history target not found |\n| `NOT_BANNED` | 422 | Lift with no ban in force |\n\n### Batch\n\n| Code | Status | Meaning |\n|---|---|---|\n| `BATCH_SIZE` | 422 | More entries than the project allows |\n| `RETRY` | 409 (per entry) | The entry conflicted with a concurrent write; retry with the same key |\n| `IDEMPOTENCY_KEY_REQUIRED` | 400 (per entry) | Entry has no key |\n\n### AI\n\n| Code | Status | Meaning |\n|---|---|---|\n| `AI_UNAVAILABLE` | 503 | Deployment has no `AI_ENCRYPTION_KEY` |\n| `AI_NOT_CONFIGURED` | 409 | User has not saved a provider key |\n| `AI_KEY_UNREADABLE` | 409 | Stored key cannot be decrypted (encryption key changed) |\n| `AI_KEY_REJECTED` | 422 | Provider rejected the key |\n| `AI_MODEL_NOT_FOUND` | 422 | Provider does not offer the model |\n| `RATE_LIMITED` | 429 | Per-user AI generation limit |\n| `DRAFT_CHANGED` | 409 | Proposal no longer applies to the current draft |\n| `ALREADY_APPLIED` | 409 | Generation was already applied |\n| `NOT_APPLICABLE` | 422 | Generation is not valid or not applicable |\n\nA finished generation may also record `AI_RATE_LIMITED`, `AI_OUTPUT_TRUNCATED`,\n`AI_REFUSED`, `AI_TIMEOUT` or `ABANDONED_BY_RESTART` as its failure code.\n\n## Handling errors\n\n1. Branch on `code`, not `message`.\n2. Show `details.errors` beside the matching fields when present.\n3. On `401`, refresh once (dashboard cookie or player refresh token) and retry the request.\n   Do not treat a player-token `401` as an expired dashboard session.\n4. On `409 IDEMPOTENCY_CONFLICT`, do not reuse the key; the earlier request had a different\n   payload.\n5. On `429`, respect `Retry-After` and add jitter.\n6. Always include `meta.request_id` in support reports.\n',nh="Two Compose stacks are provided. They share host port 8080, so run one at a time. Every\nport is bound to `127.0.0.1`; none of these files is a production deployment. For a host\nyou control, see **Self-hosting**.\n\n## Full stack (dashboard + API + PostgreSQL)\n\nOwned by `realmstack-frontend/`. It builds the API from the sibling backend folder.\n\n```sh\ncd realmstack-frontend\ncp .env.example .env\ndocker compose up -d --build --wait\n```\n\n| Service | Container | Host port |\n|---|---|---|\n| `db` | `realmstack-db-1` | `127.0.0.1:5434` |\n| `api` | `realmstack-api-1` | `127.0.0.1:8080` |\n| `web` | `realmstack-web-1` | `127.0.0.1:5174` |\n\nImages: `realmstack-api:local`, `realmstack-web:local`. Volume: `realmstack_db-data`\n(PostgreSQL data).\n\nThe dashboard's Vite server proxies `/v1` to the API, so the browser only talks to the web\nport. Open <http://localhost:5174>.\n\n### Environment overrides\n\n`.env` values used by the Compose file:\n\n| Variable | Default |\n|---|---|\n| `POSTGRES_DB` | `realmstack` |\n| `POSTGRES_USER` | `realmstack` |\n| `POSTGRES_PASSWORD` | `local-dev-only` |\n| `POSTGRES_PORT` | `5434` |\n| `JWT_SECRET` | local demo value |\n| `DEMO_MODE` | `true` |\n| `API_PORT` | `8080` |\n| `WEB_PORT` | `5174` |\n| `AI_ENCRYPTION_KEY` | empty (AI off) |\n| `AI_ALLOW_PRIVATE_URLS` | `false` |\n\nEach is a local demo default. Change `JWT_SECRET` and database credentials before any\nshared environment.\n\n## Backend-only stack\n\nOwned by `realmstack-backend/`. It runs PostgreSQL and the API, without a dashboard.\n\n```sh\ncd realmstack-backend\ndocker compose up -d --build --wait\n```\n\nContainers: `realmstack-backend-db-1`, `realmstack-backend-api-1`. API:\n<http://localhost:8080>. The API image is shared with the full stack. This stack seeds\ndemo data at startup because it sets `APP_ENV=local` and `DEMO_MODE=true`.\n\n## Test stack\n\n```sh\ncd realmstack-backend\ndocker compose -f docker-compose.test.yml run --rm test\ndocker compose -f docker-compose.test.yml down\n```\n\nThis runs the full Go suite against PostgreSQL 17. Integration tests use their own schema\nper test, so the stack does not need a volume reset between runs.\n\n## Load-test stack\n\n```sh\ncd realmstack-backend/loadtest\ndocker compose up -d --build db pgbouncer1 pgbouncer2 pgbouncer3 redis api1 api2 api3\ndocker compose run --rm seed\ndocker compose run --rm k6\ndocker compose run --rm verify\ndocker compose --profile tools down -v\n```\n\nThis is a separate project (`realmstack-load`) and database volume. It seeds 500,000\nplayers and generates millions of ledger rows. Keep it on a drive with room to spare, and\ndelete the volume when you are done. It never touches the demo stack.\n\n## Demo data and resets\n\nThe local seed requires **both** `APP_ENV=local` and `DEMO_MODE=true`. It creates the demo\nproject, published content, demo players, a cloud save, AI history and 20 crowd players\nwith a month of sessions. It never overwrites your draft and publishes version 1 only on an\nempty database.\n\nTo reset the full demo database:\n\n```sh\ndocker compose down -v\ndocker compose up --build\n```\n\n> `down -v` deletes the local database volume and everything in it.\n\n## Port conflicts\n\nHost port 8080 is commonly occupied on a developer machine. Set `API_PORT` in the\nfrontend `.env` or the backend Compose environment to another port. The two stacks both\npublish 8080, so `docker compose down` one before starting the other.\n\n## Related\n\n- **Configuration reference** for every backend variable.\n- **Production checklist** for a real deployment.\n- **Scaling and load testing** for the profile and method.\n",th=`The bundled Compose stack is a local demo: it runs the Vite dev server, binds to loopback and seeds demo credentials. This page is the path for a host you control.\r
\r
## What you need\r
\r
| Requirement | Notes |\r
|---|---|\r
| Linux host with Docker Engine + Compose | A small VM is enough for the dashboard and API; size the database separately |\r
| PostgreSQL 17 | Managed service or your own cluster; TLS and point-in-time backups |\r
| Domain name + TLS | A reverse proxy in front of the web container |\r
| Persistent storage | PostgreSQL data and backups; the web and API containers are stateless |\r
| Secrets | \`JWT_SECRET\`, database credentials, optional Redis and AI keys |\r
\r
## Topology\r
\r
\`\`\`text\r
client\r
  │ HTTPS\r
  ▼\r
reverse proxy (TLS)\r
  │\r
  ▼\r
realmstack web (nginx, static dashboard + /v1 proxy)\r
  │\r
  ▼\r
realmstack api (Go)\r
  │\r
  ├── PostgreSQL 17 (authoritative)\r
  └── optional Redis (leaderboard rank projection)\r
\`\`\`\r
\r
Only the web container needs a published port. Keep the API on the private Compose network.\r
\r
## 1. Prepare PostgreSQL\r
\r
Create a database and a role for the API, enable TLS, and decide your backup/PITR policy. The API runs pending migrations on startup, so the role needs DDL rights for the first deploy.\r
\r
\`\`\`dotenv\r
DATABASE_URL=postgres://realmstack:<password>@db.example.com:5432/realmstack?sslmode=require\r
DATABASE_DIRECT_URL=postgres://realmstack:<password>@db.example.com:5432/realmstack?sslmode=require\r
# Optional: a lag-tolerant read replica for leaderboard ranks and goal progress.\r
# DATABASE_REPLICA_URL=postgres://realmstack:<password>@replica.example.com:5432/realmstack?sslmode=require\r
\`\`\`\r
\r
\`DATABASE_DIRECT_URL\` is used by migrations and operator commands when \`DATABASE_URL\` goes through PgBouncer. Use PgBouncer in transaction mode with \`max_prepared_statements\`; do not switch pgx to simple protocol.\r
\r
## 2. Build and start\r
\r
The self-hosting files live in the dashboard repository:\r
\r
- \`docker-compose.selfhost.yml\` — API, static web container and optional Redis\r
- \`Dockerfile.selfhost\` — multi-stage build of the dashboard into nginx\r
- \`deploy/nginx.conf\` — static fallback plus \`/v1\` and \`/healthz\` proxy\r
- \`.env.selfhost.example\` — the environment template\r
\r
From \`realmstack-frontend/\`, with the backend checked out next to it:\r
\r
\`\`\`bash\r
cp .env.selfhost.example .env.selfhost\r
# Edit .env.selfhost: database URL, JWT secret, trusted proxies, optional Redis/AI.\r
docker compose -f docker-compose.selfhost.yml --env-file .env.selfhost up -d --build --wait\r
\`\`\`\r
\r
This builds the API from \`../realmstack-backend\` and the dashboard from the local frontend. The web container serves the SPA and proxies API calls to the API service. PostgreSQL is external to this Compose file; use your provider's console or your own database host.\r
\r
## 3. First user and project\r
\r
Create the first dashboard user through the API, then sign in and create a project and environment:\r
\r
\`\`\`bash\r
curl -s https://game.example.com/v1/auth/register \\\r
  -H 'Content-Type: application/json' \\\r
  -d '{"email":"owner@example.com","password":"a-long-dashboard-password"}'\r
\`\`\`\r
\r
In the dashboard:\r
\r
1. Create the game project.\r
2. Open the development environment.\r
3. Add the content you need and publish a configuration version.\r
4. Issue a server credential for the game backend.\r
5. Create a player through the Test client or your game client.\r
\r
## 4. TLS, cookies and proxies\r
\r
Terminate TLS at Caddy, nginx, Traefik or your cloud load balancer and forward to the web container. Keep \`APP_ENV=production\` so the dashboard refresh cookie is \`Secure\`.\r
\r
The bundled nginx always proxies API calls to the API service and sends \`X-Forwarded-For\`. Configure \`TRUSTED_PROXIES\` on the API so it accepts that header from the web container and uses client IPs for per-IP authentication rate limits. For the bundled private Compose network, an example is:\r
\r
\`\`\`dotenv\r
TRUSTED_PROXIES=172.16.0.0/12,10.0.0.0/8,192.168.0.0/16\r
\`\`\`\r
\r
Prefer precise proxy subnets where known. Trust only networks actually controlled by your deployment; do not blindly use these broad ranges if the API is exposed directly or you use a different proxy topology.\r
\r
With an empty or incorrect value, users appear to share the web container IP and therefore the same per-IP authentication rate-limit buckets. One client can consume the shared allowance, causing avoidable \`429\` responses for other users. Restart or recreate the API container after changing \`.env.selfhost\` so the new value takes effect.\r
\r
The dashboard and API should share an origin. If you use separate origins, set \`VITE_API_URL\` at build time to the API origin the browser can reach.\r
\r
## 5. Environment\r
\r
| Variable | Required | Why |\r
|---|---|---|\r
| \`JWT_SECRET\` | Yes | At least 32 random characters; rotating it signs everyone out |\r
| \`DATABASE_URL\` | Yes | Runtime database connection |\r
| \`DATABASE_DIRECT_URL\` | Recommended | Direct connection for migrations/maintenance when using PgBouncer |\r
| \`APP_ENV\` | Yes | Set \`production\`; \`local\` is for the demo |\r
| \`DEMO_MODE\` | Yes | Set \`false\`; the seed runs only with \`local\` + \`true\` |\r
| \`TRUSTED_PROXIES\` | Required with bundled nginx | Proxy networks allowed to supply \`X-Forwarded-For\`; required for client-IP authentication rate limits |\r
| \`DATABASE_REPLICA_URL\` | Optional | Lag-tolerant reads |\r
| \`REDIS_URL\` | Optional | Leaderboard rank projection; set on every instance or none |\r
| \`AI_ENCRYPTION_KEY\` | Optional | Base64 32-byte key; leave empty to disable AI |\r
| \`QUOTA_*\` | Optional | Defaults for projects without a \`project_quotas\` row |\r
\r
See **Configuration reference** for the full list.\r
\r
## 6. Optional Redis and AI\r
\r
**Redis** is only a rank projection. The Compose file defines a \`redis\` service that is off by default (\`noeviction\`, append-only persistence, no published port). To use it, set \`REDIS_URL=redis://redis:6379/0\` in \`.env.selfhost\` and add \`--profile redis\` to the \`docker compose\` command. With your own Redis, set \`REDIS_URL\` on every API instance and configure \`maxmemory-policy noeviction\`. Run \`realmstack-admin rebuild-projection\` after enabling it on existing data. A Redis outage falls back to PostgreSQL; the outbox keeps changes until it returns.\r
\r
**AI** is off unless \`AI_ENCRYPTION_KEY\` is set. Generate it with \`openssl rand -base64 32\` and store it like any other secret. Users save their own provider key from Project settings; the key is encrypted at rest and never returned. The base-URL guard refuses private and loopback addresses unless \`AI_ALLOW_PRIVATE_URLS=true\` is set for a local model server.\r
\r
## 7. Operations\r
\r
| Task | How |\r
|---|---|\r
| Health | \`GET /healthz\` through the reverse proxy |\r
| Migrations | Run automatically on API startup, or \`realmstack-admin migrate\` |\r
| Maintenance | \`realmstack-admin maintenance\` (partitions, idempotency purge, token cleanup) |\r
| Rebuilds | \`realmstack-admin rebuild-leaderboards\`, \`rebuild-projection\`, \`rebuild-goal-totals\` |\r
| Verification | \`realmstack-admin verify\`; exits non-zero on a derived-data mismatch |\r
| Backups | PostgreSQL snapshots/PITR; test a restore before inviting players |\r
| Logs | Structured JSON with request IDs; ship to your log platform |\r
| Capacity | Run the k6 suite on the hardware you intend to use |\r
\r
See **Operations** and **Production checklist** for the full detail.\r
\r
## Checklist\r
\r
- [ ] \`APP_ENV=production\` and \`DEMO_MODE=false\`\r
- [ ] A random \`JWT_SECRET\` of at least 32 characters\r
- [ ] PostgreSQL TLS, least-privilege role and tested backups\r
- [ ] HTTPS in front of the dashboard and API\r
- [ ] \`TRUSTED_PROXIES\` trusts only the actual proxy networks, including the bundled nginx network\r
- [ ] Quotas sized for each tenant\r
- [ ] Monitoring for 5xx, database saturation, replication lag and disk\r
- [ ] Redis present on every instance or absent everywhere\r
- [ ] AI disabled unless \`AI_ENCRYPTION_KEY\` is set\r
- [ ] Demo credentials and demo content removed\r
\r
## Local demo vs self-hosted\r
\r
| | Local Compose | Self-hosted |\r
|---|---|---|\r
| Dashboard | Vite dev server | Static build served by nginx |\r
| API | \`realmstack-api:local\` | \`realmstack-api:selfhost\` |\r
| Database | Container + volume | Managed or self-managed PostgreSQL 17 |\r
| Ports | Loopback | Reverse proxy + TLS |\r
| Seed | Demo content on an empty database | No demo seed |\r
| Secrets | Local demo defaults | Secret manager / \`.env.selfhost\` |\r
`,rh="The API reads configuration from environment variables. A malformed required value stops\nstartup rather than failing later; optional integrations are off by default.\n\n## Core\n\n| Variable | Default | Notes |\n|---|---|---|\n| `APP_ENV` | `production` | `local` disables Secure cookies and allows the demo seed |\n| `HTTP_ADDR` | `:8080` | Listen address |\n| `JWT_SECRET` | — | Required, at least 32 characters. Startup fails if it is shorter, repetitive, or still a placeholder from an example file (placeholders are accepted only when `APP_ENV=local`) |\n| `ACCESS_TOKEN_TTL` | `15m` | Player and dashboard access tokens |\n| `REFRESH_TOKEN_TTL` | `720h` (30 days) | Player and dashboard refresh tokens |\n| `BODY_LIMIT_BYTES` | `1048576` | 1 MiB request body limit |\n| `DEMO_MODE` | `false` | Seeds only when `APP_ENV=local` too |\n| `TRUSTED_PROXIES` | empty | Comma-separated proxies allowed to supply `X-Forwarded-For` |\n| `AUTH_RATE_LIMIT_PER_MINUTE` | `30` | Per IP and auth route |\n| `BCRYPT_COST` | `10` | Cost for new hashes; stored hashes keep theirs |\n\n## Database\n\n| Variable | Default | Notes |\n|---|---|---|\n| `DATABASE_URL` | `postgres://realmstack:realmstack@localhost:5432/realmstack?sslmode=disable` | Request path; may point at PgBouncer in transaction mode |\n| `DATABASE_DIRECT_URL` | unset | PostgreSQL directly; used by migrations and maintenance |\n| `DATABASE_REPLICA_URL` | unset | Lag-tolerant reads (leaderboard ranks, goal progress) |\n\nWith PgBouncer, use transaction mode with `max_prepared_statements` (1.21+). Do not use\n`default_query_exec_mode=exec` or simple protocol: arguments are then encoded by Go type,\nand JSON arguments are sent as `bytea`.\n\nMigrations take a session advisory lock, which a transaction-mode pooler cannot keep. Set\n`DATABASE_DIRECT_URL` when `DATABASE_URL` goes through PgBouncer.\n\n## Quotas and caches\n\n| Variable | Default | Notes |\n|---|---|---|\n| `QUOTA_REQUESTS_PER_MINUTE` | `0` (built-in 1,200,000) | Default when no `project_quotas` row |\n| `QUOTA_WRITES_PER_MINUTE` | `0` (built-in 600,000) | Every batch entry counts |\n| `QUOTA_MAX_BATCH_ENTRIES` | `0` (built-in 500) | Batch size limit |\n| `CREDENTIAL_CACHE_TTL` | `30s` | Server-credential lookup cache; at most 60s |\n| `BAN_SYNC_INTERVAL` | `5s` | How often an instance reads other instances' ban changes |\n| `MAINTENANCE_INTERVAL` | `1h` | Partition creation, idempotency purge, token cleanup |\n\nPer-project `project_quotas` rows override the global defaults. Rate-limit counters are\nshared through PostgreSQL (or Redis for the optional projection); per-instance quota\ncounters fold into the shared row every 250 ms, so a burst can overshoot by one interval.\n\n## Redis (optional)\n\n| Variable | Default | Notes |\n|---|---|---|\n| `REDIS_URL` | unset | Enables the leaderboard rank projection |\n\nSet it on every API instance or on none. Redis must not evict\n(`maxmemory-policy noeviction`). After enabling it on an existing deployment, run\n`realmstack-admin rebuild-projection`.\n\n## AI assistant (optional)\n\n| Variable | Default | Notes |\n|---|---|---|\n| `AI_ENCRYPTION_KEY` | unset | Base64 32-byte key; unset disables AI |\n| `AI_TIMEOUT` | `3m` | Provider timeout |\n| `AI_MAX_OUTPUT_TOKENS` | `32000` | Output cap |\n| `AI_GENERATIONS_PER_MINUTE` | `6` | Per user, in process |\n| `AI_MAX_RUNNING_PER_USER` | `2` | Concurrent generations |\n| `AI_ALLOW_PRIVATE_URLS` | `false` | Allow http/private base URLs for a local model server |\n\nGenerate the key with `openssl rand -base64 32`. Changing it makes stored provider keys\nunreadable; users re-enter them.\n\n## Frontend\n\n`VITE_*` values are public browser configuration. Never put a secret in them.\n\n| Variable | Default | Notes |\n|---|---|---|\n| `VITE_API_URL` | same origin | API base URL when the dashboard is not proxied with the API |\n| `VITE_API_PROXY_TARGET` | `http://localhost:8080` | Dev-server proxy target for `/v1` |\n| `VITE_DEMO_MODE` | false | Shows demo credentials on the sign-in page outside `npm run dev` |\n\n`VITE_API_URL` is compiled into the bundle. Changing it requires a rebuild.\n\n## Compose-only variables\n\nThe integrated stack uses `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`,\n`POSTGRES_PORT`, `JWT_SECRET`, `DEMO_MODE`, `API_PORT`, `WEB_PORT`, `AI_ENCRYPTION_KEY` and\n`AI_ALLOW_PRIVATE_URLS`. See `realmstack-frontend/.env.example`.\n\n## Minimal production example\n\n```dotenv\nAPP_ENV=production\nHTTP_ADDR=:8080\nDATABASE_URL=postgres://realmstack:<password>@pgbouncer:6432/realmstack?sslmode=require\nDATABASE_DIRECT_URL=postgres://realmstack:<password>@postgres:5432/realmstack?sslmode=require\nDATABASE_REPLICA_URL=postgres://realmstack:<password>@postgres-replica:5432/realmstack?sslmode=require\nJWT_SECRET=<at-least-32-random-characters>\nTRUSTED_PROXIES=10.0.0.10\nDEMO_MODE=false\n# Optional:\n# REDIS_URL=redis://redis:6379/0\n# AI_ENCRYPTION_KEY=<base64-32-byte-key>\n```\n\nDo not commit a real `.env`. Use your platform's secret store.\n",ih=`The repository ships local demo Compose files, not a hardened production stack. This page
is the checklist for running RealmStack for real; **Self-hosting** has the concrete files
and commands.

## Recommended topology

\`\`\`text
player client / game server
          │ HTTPS
          ▼
  TLS reverse proxy (same origin)
     │                 │
     ▼                 ▼
 static dashboard    API instance 1..N
                       │  DATABASE_URL
                       ▼
                 PgBouncer (transaction mode)
                       │
                       ▼
               PostgreSQL primary
                       │
                       └── optional read replica
                       optional Redis (rank projection)
\`\`\`

- Serve the dashboard and API on the same origin behind TLS, or point \`VITE_API_URL\` at an
  API origin the browser can reach.
- Run one or more stateless API instances. Sessions are JWTs; bans and credential caches
  sync between instances.
- PostgreSQL is the source of truth. Redis is optional and only a rank projection.
- Keep the API on a private network; only the proxy is public.

## Required changes from the demo

1. Set \`APP_ENV=production\` and \`DEMO_MODE=false\`.
2. Set a random \`JWT_SECRET\` of at least 32 characters (\`openssl rand -base64 48\`). The API
   refuses to start with a placeholder value. Rotating it signs everyone out.
3. Use strong PostgreSQL credentials and TLS (\`sslmode=require\` or stricter).
4. Set \`TRUSTED_PROXIES\` to the proxy addresses that may supply \`X-Forwarded-For\`; leave it
   empty if no proxy is trusted.
5. Set \`DATABASE_DIRECT_URL\` if \`DATABASE_URL\` goes through PgBouncer.
6. Set \`AI_ENCRYPTION_KEY\` only if you want the assistant, and store it like any other
   secret.
7. Set \`REDIS_URL\` on every instance or none; configure \`maxmemory-policy noeviction\`.
8. Set quotas appropriate for each tenant (\`project_quotas\`) or global defaults.
9. Set \`VITE_API_URL\` at build time if the dashboard is not same-origin.
10. Back up the database and test a restore before importing real players.

## TLS and the dashboard cookie

The dashboard refresh cookie is httpOnly, \`SameSite=Strict\`, path \`/v1/auth\`, and \`Secure\`
unless \`APP_ENV=local\`. Serve the dashboard over HTTPS so the cookie is sent only over TLS.
The player and dashboard access tokens are bearer tokens; do not log them or put them in
URLs.

## Connections and pooling

- Use PgBouncer in transaction mode with \`max_prepared_statements\` on PgBouncer 1.21+.
- Do not switch pgx to \`exec\` or simple protocol: JSON arguments are encoded by Go type and
  writes fail.
- Size pools explicitly per API instance; leave headroom for migrations and maintenance.
- Migrations and \`realmstack-admin\` commands need a direct connection because they take a
  session advisory lock or long transactions.

## Read replicas

\`DATABASE_REPLICA_URL\` serves reads that tolerate lag: leaderboard ranks and goal progress.
Every write, claim and accept uses the primary. Do not route authentication or idempotency
lookups to a replica.

## Redis

Redis is optional. When enabled:

- every API instance must have it;
- it must not evict;
- a board is served from Redis only after a full replay;
- a Redis outage falls back to PostgreSQL and leaves changes in the outbox;
- run \`realmstack-admin rebuild-projection\` after enabling it on existing data.

## Migrations at startup

The API applies pending SQL migrations on startup under an advisory lock, so several
instances can start together. For controlled deployments:

1. Take a backup.
2. Run \`realmstack-admin migrate\` (or start one instance) before the rest.
3. Watch the health check and logs.
4. Roll out the remaining instances.

Never edit an already-applied migration; the runner records files and silently skips edits.

## Backups and restore

- Use PostgreSQL physical backups or a managed service with point-in-time recovery.
- Include the database volume or managed snapshot in your retention policy.
- Test a restore into a separate database and run the API against it.
- Derived tables (\`leaderboard_best_scores\`, \`player_goal_totals\`, the Redis projection) can
  be rebuilt from the ledgers, but they are not a substitute for a database backup.
- The local \`db-data\` volume is not a backup.

## Health and monitoring

- \`GET /healthz\` is the liveness/readiness endpoint.
- Logs are structured JSON with request IDs. Ship them to your log platform.
- Alert on 5xx rate, database connection saturation, PgBouncer wait time, replication lag,
  Redis evictions and disk usage.
- Watch partition creation: maintenance creates future monthly partitions. If it stops,
  ledger inserts eventually fail.
- Watch idempotency-record growth and refresh-token cleanup.

## Security checklist

- No demo credentials or demo seed in production.
- Server credentials are issued per environment and stored only on your game server.
- Rotate and revoke credentials that may have leaked; revocation propagates within the
  cache TTL.
- Rate limits and quotas are enabled; \`TRUSTED_PROXIES\` is correct.
- The AI base URL guard stays on unless you intentionally run a local model server.
- Player passwords are never logged; the API uses a dummy hash for unknown emails.
- Projects are archived, not deleted, so deletion is not an authorization shortcut.
- The dashboard is for administrators only. Players use the game client.

Validate the topology in your own environment and run the load suite on the hardware you
intend to use. See **Scaling and load testing** and **Known limits**.
`,ah=`Operational commands live in \`realmstack-admin\`. They use \`DATABASE_DIRECT_URL\` when set,
otherwise \`DATABASE_URL\`, because rebuilds take table locks and migrations need a session
advisory lock.

\`\`\`bash
realmstack-admin migrate
realmstack-admin maintenance
realmstack-admin rebuild-leaderboards
realmstack-admin rebuild-projection
realmstack-admin rebuild-goal-totals
realmstack-admin verify
realmstack-admin seed-load -players 500000 -out loadtest/data/tenant.json
\`\`\`

## Migrations

- SQL files are numbered and applied in order on API startup, under an advisory lock.
- Never edit an applied migration. The runner records the file and skips it, so an edit
  silently never reaches an existing database. Add a new numbered file instead.
- DDL is idempotent where possible. A release that contains a destructive migration says so
  in its release notes; take a backup before you upgrade.
- A migration that recreates tables may require resetting the local demo volume
  (\`docker compose down -v\`, which deletes its data).
- Run migrations before rolling out a new API version. The API also runs them at startup.

## Maintenance

\`maintenance\` (and the API's periodic loop, \`MAINTENANCE_INTERVAL\`) does:

- create monthly partitions ahead of time
- purge expired idempotency records (30 days)
- purge expired player and dashboard refresh tokens
- clear old rate-limit windows

Run it on a schedule if the API's built-in loop is disabled, or call
\`realmstack-admin maintenance\` from your job runner. It is safe to run alongside live
traffic.

## Rebuilds and verification

Derived data can be recomputed from source data:

| Command | Recomputes |
|---|---|
| \`rebuild-leaderboards\` | \`leaderboard_best_scores\` from \`score_submissions\`; replays Redis when configured |
| \`rebuild-projection\` | Every board into the Redis rank projection |
| \`rebuild-goal-totals\` | \`player_goal_totals\` from the ledgers |
| \`verify\` | Compares best scores, goal totals and Redis with a recomputation; exits non-zero on a difference |

Run \`verify\` after a rebuild and during an incident review. A mismatch means the
same-transaction writer or a rebuild is wrong; do not paper over it.

## Upgrades

1. Read the release notes and migration list.
2. Back up the database (and test the restore path).
3. Run \`realmstack-admin migrate\` against a direct connection.
4. Deploy the new API instances; keep the old ones until health checks pass.
5. Run \`realmstack-admin verify\`.
6. Smoke-test login, a player read, a server grant and a score submission.

API instances are stateless apart from in-memory caches (credentials, bans). A rolling
restart is safe; bans and credentials resync within their intervals.

## Rollback

There are two different rollbacks:

- **Configuration rollback** republishes an earlier configuration version as a new version.
  It does not rewrite history. Use the dashboard or
  \`POST .../configurations/versions/{version}/rollback\`.
- **Application rollback** redeploys the previous image. Check that its migrations are
  compatible with the current schema. A destructive migration may make an older image
  unable to run; this is why migrations need a release note.

## Incident playbooks

### Redis is down

Ranks fall back to PostgreSQL. The outbox keeps changes until Redis returns. Do not start
new instances without \`REDIS_URL\` while others have it; the optional projection must be
configured consistently.

### A credential leaked

Revoke it in Project settings. The issuing instance drops the cache immediately; others
within \`CREDENTIAL_CACHE_TTL\` (at most 60 seconds). Rotate the game server's secret.

### A player must be stopped now

Ban from the dashboard. The ban revokes refresh tokens and is enforced on the next
player-token request on the issuing instance; other instances within
\`BAN_SYNC_INTERVAL\`. Server and dashboard actions still work.

### AI generations are stuck

They run in-process. A restart marks running generations failed with
\`ABANDONED_BY_RESTART\`. Graceful shutdown waits within its grace period. No cleanup job is
needed.

### Partitions are missing

Run \`realmstack-admin maintenance\`. If ledger inserts are already failing, create the
missing months and re-run. Do not edit old partitions.

## Monitoring

- Structured JSON logs include \`request_id\`; correlate client reports with it.
- Watch 5xx, 429, database saturation, PgBouncer wait time, replica lag, Redis evictions and
  disk.
- \`pg_stat_statements\` is enabled in the load-test database; use it to find slow queries.
- The dashboard activity chart is not a monitoring system; use real metrics for alerts.

## Related

- **Production checklist** for topology and secrets.
- **Scaling and load testing** for capacity and the k6 profile.
- **Configuration reference** for variables used above.
`,oh=`The scale layer is built for many API instances sharing one PostgreSQL database. A
reference profile is about 1M registered players, 100k concurrent, about 5k trusted writes
per second at peak, and a login surge of about 100k players in 10 minutes.

The load-test suite seeds 500,000 players and models 100k online as request rates, not
virtual users. Measure on the hardware you intend to use; results depend on it.

## What the scale layer includes

- \`leaderboard_best_scores\` maintained in the submission transaction; index-based top-N and
  rank; rebuild from submissions.
- \`player_goal_totals\` maintained with ledger writes; achievements read totals; rebuild from
  ledgers.
- \`POST /v1/server/batch\` with per-entry savepoints and idempotency.
- Monthly partitions for economy, XP, stat and score ledgers; idempotency expiry and purge.
- Shared rate limits and per-project quotas with \`429\` and \`Retry-After\`.
- Optional Redis rank projection with a transactional outbox and PostgreSQL fallback.
- Credential and ban caches; write pipelining; explicit pool sizing.

## Load-test scenarios

| Scenario | Rate at \`SCALE=1\` | What it does |
|---|---|---|
| \`server_writes\` | 4,500/s | Grant, credit, XP and stat writes across 100,000 sampled players |
| \`batch_writes\` | 10/s | 50-entry batches (500 more writes/s) |
| \`score_submits\` | 150/s | Player score submissions |
| \`leaderboard_top\` | 400/s | Top 100 of a 500,000-player board |
| \`leaderboard_rank\` | 400/s | A player's rank (\`limit=1\`) |
| \`player_reads\` | 2,000/s | Inventory, currency, progression, achievements and quests |
| \`login_surge\` | 167/s | Player login at bcrypt cost 10 |

The steady mix is about 7,500 requests/s. Pass criteria: p95 under 150 ms for writes, under
50 ms for top-100 and rank, under 1% failed requests. k6 enforces thresholds and exits
non-zero on failure.

## Run it

\`\`\`bash
cd realmstack-backend/loadtest
docker compose up -d --build db pgbouncer1 pgbouncer2 pgbouncer3 redis api1 api2 api3
docker compose run --rm seed
docker compose run --rm k6
docker compose run --rm verify
docker compose --profile tools down -v
\`\`\`

Useful variables: \`SCALE\` multiplies every rate (\`0.5\` for a quick run), \`DURATION\` is the
steady phase, \`SCENARIOS\` runs a subset, \`BASE_URLS\` overrides the API instances. The seed
writes \`data/tenant.json\`; keep it because it holds the load-tenant credential. Results and
data are git-ignored.

The database volume grows quickly: millions of ledger rows and a lot of WAL. Remove it with
\`down -v\` afterwards and keep Docker's disk image on a roomy drive.

## Topology

PostgreSQL 17, three API instances, one PgBouncer per API instance (transaction mode,
\`max_prepared_statements=1000\`), Redis for the rank projection, and k6. Migrations and
maintenance use a direct database connection.

Run k6 on separate hardware from the database when you want a result that says something
about the platform. A single host saturates CPU and measures the host, not the design.
Compare several scales; a healthy system shows flat latency until a resource saturates.

## Design notes

- PgBouncer is single-threaded and its cost is per network round trip. The supported shape
  is one PgBouncer per API instance, plus write pipelining.
- Concurrent batches could deadlock if they locked players in opposite orders, so entries
  are grouped by player ID and locked in one global order.
- Counting rows ahead of a player is expensive for a mid-table rank. That is why the
  optional Redis projection exists.
- Leaderboard reads use one pipelined batch instead of three round trips.
- A small player sample causes row-lock collisions in a load test, so the suite samples
  100,000 players.
- The \`exec\`/simple protocol breaks JSON arguments. Use prepared statements with
  PgBouncer 1.21+.

## Correctness under scale

\`realmstack-admin verify\` and the integration suite compare best scores, goal totals and the
Redis projection with a recomputation from the ledgers. Run \`verify\` after a load test
(\`docker compose run --rm verify\`) and after a rebuild.

## Capacity notes

- Per-instance quota counters fold into the shared row every 250 ms, so a burst across
  instances can overshoot by one interval. That is a deliberate trade-off.
- Scores are bounded to ±(2^53−1) so the Redis projection orders them exactly.
- Redis must not evict. A single-node projection is the supported shape.

## Related

- **Production checklist** for topology and secrets.
- **Operations** for rebuild and verify commands.
- **Known limits** for capacity limits.
`,sh=`RealmStack assumes a hostile network and an untrusted game client. The server enforces
tenancy, value and state; the client is not trusted with secrets or authoritative writes.

## Tokens and credentials

| Secret | Storage | Lifetime |
|---|---|---|
| Dashboard password | bcrypt hash | Until changed |
| Player password | bcrypt hash | Until changed |
| Dashboard access token | Memory in the browser | 15 minutes |
| Dashboard refresh token | httpOnly, \`SameSite=Strict\` cookie | 30 days, rotating |
| Player access token | Client memory | 15 minutes |
| Player refresh token | Client secure storage | 30 days, rotating |
| Server credential | Only a hash in the database | Until revoked |

- Passwords use bcrypt (\`BCRYPT_COST\`, default 10). Login uses a dummy hash for unknown
  emails so response timing does not reveal whether an account exists.
- Refresh tokens are stored as hashes. Reuse of a rotated token revokes its whole family.
- Server credential secrets are shown once and stored as hashes. Only the prefix is listed
  afterwards.
- Access tokens are HS256 JWTs signed with \`JWT_SECRET\`. Rotating the secret signs everyone
  out. The verifier always computes HS256, so the token header cannot downgrade the
  algorithm.

## Tenancy

Every project-owned row carries \`project_id\` and \`environment_id\`. Scope comes from the
authenticated principal, never from a request body.

- Dashboard routes check project ownership.
- Server routes resolve the credential's environment; a player outside it is \`404\`.
- Admin player routes resolve the owned environment; a player outside it is \`404\`.
- Composite foreign keys link rows to their tenant so a mismatched join fails in the
  database, not only in a handler.
- UUIDs are not authorization. A valid UUID from another tenant is indistinguishable from a
  missing one.

Cross-tenant and cross-environment cases are covered by integration tests for each resource
family.

## Idempotency

Idempotency records are scoped by actor kind (\`player\`, \`server\`, \`admin\`) and target
player, and the request hash covers the route and normalized payload. Replaying a key
returns the stored result; a different payload is \`409\`. Failed validation stores nothing.
Records expire after 30 days.

## Ledger integrity

Economy, XP, score, stat and claim ledgers are append-only. Database triggers reject
\`UPDATE\` and \`DELETE\`. Corrections are compensating rows. Goal evaluation counts only
\`source='api'\` rows, so rewards paid by another goal cannot cascade.

## Rate limits and size limits

- Registration, login, refresh and AI generation are rate limited.
- Per-project request, write and batch quotas return \`429\` with \`Retry-After\`.
- Request bodies are limited to 1 MiB by default.
- \`TRUSTED_PROXIES\` controls which proxies may supply \`X-Forwarded-For\`; leave it empty if
  no proxy is trusted.
- Score values are bounded to ±(2^53−1).

## Secrets in logs

Structured logs include request IDs, operation names, status and durations. They do not
include passwords, tokens, provider keys, prompts or generated outputs. Do not add
request-body logging without redaction.

## AI-specific security

- Provider keys are encrypted at rest with AES-256-GCM using \`AI_ENCRYPTION_KEY\`, with the
  user ID as additional authenticated data. They are write-only: responses show only the
  last four characters.
- A stored key is sent only to the provider and base URL it was saved with. Changing either
  requires re-entering the key.
- A user-supplied base URL must be \`https\` and public. Private, loopback, link-local and
  carrier-grade-NAT addresses are refused, the check repeats on the dialled IP, and
  redirects are not followed. \`AI_ALLOW_PRIVATE_URLS=true\` is the deliberate exception for
  a local model server.
- The prompt is built only from the draft through an allow-list. No player, ledger,
  credential, email or live economy data is sent.
- AI output is a proposal. Strict decoding rejects unknown fields, \`CheckConfig\` validates
  it, apply edits only the draft, and publishing remains a human action.

## What is not included

- No MFA, social login or password reset flow.
- No separate audit log; ledger rows and their \`reason\` are the record.
- No session revocation without a ban.
- No server-credential ban.
- No anti-cheat; scores are the game server's responsibility.
- No encryption at rest beyond provider keys; use encrypted database volumes.
- No CSRF token on the dashboard because the refresh cookie is \`SameSite=Strict\` and the
  access token is a bearer header. If you change the cookie policy, add CSRF protection.

## Reporting a vulnerability

Do not open a public issue with exploit details. Report it privately through the
repository's **Security** tab (see \`SECURITY.md\`), and include the affected route, a minimal
reproduction, and the request ID if available.
`,lh=`This page describes the integration shape a thin C# wrapper should follow; the HTTP
contract is the same one in the API reference.

## Principles

- The client uses a **player access token**, never a server credential.
- The client may submit scores and spend/equip/consume, but grants, credits, XP awards,
  stat/flag writes and server-policy claims happen on your trusted backend.
- Treat the API as authoritative. Do not let the client decide that a purchase or reward
  succeeded before the response says so.
- Store the refresh token in platform-secure storage. Do not put it in a scene, a public
  \`PlayerPrefs\` value, or version control.
- Keep the access token in memory and refresh before it expires.

## A minimal session flow

1. \`POST /v1/players/login\` (or register) with the public environment ID.
2. Keep \`access_token\` in memory and \`refresh_token\` in secure storage.
3. Before expiry, \`POST /v1/players/refresh\` with the refresh token; replace both tokens.
4. On \`401\`, try one refresh, then sign in again. On \`403 PLAYER_BANNED\`, show
   \`details.reason\` and \`details.expires_at\` and stop.
5. On \`429\`, wait for \`Retry-After\` plus jitter.

## C# request helper

Unity's \`UnityWebRequest\` is enough. This example uses \`Newtonsoft.Json\` (available as a
Unity package) because it handles nested JSON better than \`JsonUtility\`.

\`\`\`csharp
using System;
using System.Collections;
using System.Text;
using Newtonsoft.Json;
using UnityEngine;
using UnityEngine.Networking;

public sealed class RealmStackClient
{
    private readonly string api = "https://api.example.com";
    public string AccessToken { get; private set; }

    public IEnumerator Login(string publicEnvironmentId, string email, string password,
                             Action<string> onAccessToken, Action<string> onError)
    {
        var body = JsonConvert.SerializeObject(new {
            public_environment_id = publicEnvironmentId,
            email,
            password
        });
        using var request = new UnityWebRequest($"{api}/v1/players/login", "POST");
        request.uploadHandler = new UploadHandlerRaw(Encoding.UTF8.GetBytes(body));
        request.downloadHandler = new DownloadHandlerBuffer();
        request.SetRequestHeader("Content-Type", "application/json");

        yield return request.SendWebRequest();

        if (request.result != UnityWebRequest.Result.Success)
        {
            onError(request.downloadHandler.text);
            yield break;
        }

        var response = JsonConvert.DeserializeObject<Envelope<PlayerSession>>(request.downloadHandler.text);
        AccessToken = response.data.access_token;
        onAccessToken(AccessToken);
        // Persist response.data.refresh_token in secure storage, not PlayerPrefs.
    }

    public IEnumerator Get(string path, Action<string> onJson, Action<string> onError)
    {
        using var request = UnityWebRequest.Get($"{api}{path}");
        request.SetRequestHeader("Authorization", $"Bearer {AccessToken}");
        yield return request.SendWebRequest();
        if (request.result != UnityWebRequest.Result.Success) onError(request.downloadHandler.text);
        else onJson(request.downloadHandler.text);
    }

    public IEnumerator Post(string path, object payload, string idempotencyKey,
                            Action<string> onJson, Action<string> onError)
    {
        var body = JsonConvert.SerializeObject(payload);
        using var request = new UnityWebRequest($"{api}{path}", "POST");
        request.uploadHandler = new UploadHandlerRaw(Encoding.UTF8.GetBytes(body));
        request.downloadHandler = new DownloadHandlerBuffer();
        request.SetRequestHeader("Content-Type", "application/json");
        request.SetRequestHeader("Authorization", $"Bearer {AccessToken}");
        request.SetRequestHeader("Idempotency-Key", idempotencyKey);
        yield return request.SendWebRequest();
        if (request.result != UnityWebRequest.Result.Success) onError(request.downloadHandler.text);
        else onJson(request.downloadHandler.text);
    }
}

[Serializable] public sealed class PlayerSession
{
    public string access_token;
    public string refresh_token;
}

[Serializable] public sealed class Envelope<T>
{
    public T data;
}
\`\`\`

The real response also has \`meta.request_id\` and \`player\`; add fields as needed. Use a
source generator or a typed DTO layer if you prefer; do not guess fields, copy them from
\`openapi.yaml\`.

## Idempotency keys

Generate one key per logical action:

\`\`\`csharp
string Key() => Guid.NewGuid().ToString("N");
\`\`\`

Reuse the same key only when retrying that exact request. If a network error leaves the
outcome unknown, retry with the same key and payload. A different payload with the same key
is \`409 IDEMPOTENCY_CONFLICT\`.

## Recommended call sequence

\`\`\`text
Login
  → GET /v1/players/me
  → GET /v1/players/me/inventory
  → GET /v1/players/me/currency
  → GET /v1/players/me/progression
  → GET /v1/players/me/achievements
  → GET /v1/players/me/quests

Gameplay:
  → POST spend / consume / equip       (player token, idempotency key)
  → POST score                          (player token)

Your backend:
  → grant / credit / XP / stat / flag   (server credential)
  → server-policy claims
\`\`\`

A hidden achievement appears masked until it is complete. Do not rely on the client to
unmask it.

## Cloud saves

Read the slot first, keep its \`version\`, then write with \`expected_version\`. On
\`409 SAVE_VERSION_CONFLICT\`, read \`details.current_version\`, decide whether to merge, and
retry with the new version. If the game trusts its client, the player can overwrite saves;
if not, write saves only from your server.

## Error handling

Parse the error envelope once and expose \`code\`, \`message\`, \`details\` and \`request_id\`.

| Situation | Action |
|---|---|
| \`401 UNAUTHORIZED\` / \`INVALID_REFRESH_TOKEN\` | Refresh once, then sign in |
| \`401 REFRESH_TOKEN_REUSE\` | Sign in again; the family is revoked |
| \`403 PLAYER_BANNED\` | Show reason and expiry; do not retry |
| \`403 CLAIM_NOT_ALLOWED\` | The claim belongs to your server |
| \`409 ALREADY_CLAIMED\` | Refresh local state; it was already paid |
| \`409 SAVE_VERSION_CONFLICT\` | Merge and retry with \`current_version\` |
| \`422 NOT_COMPLETED\` / \`QUEST_LOCKED\` | Not an error to retry; refresh progress |
| \`429\` | Honour \`Retry-After\`, add jitter |
| \`5xx\` | Retry with backoff, but reuse the idempotency key |

## Related

- **Players and sessions** for the identity model.
- **API reference** for every route.
- **Cloud saves** for version semantics.
- **Security model** for what must stay on the server.
`,uh=`## Do players use the dashboard?

No. The dashboard is for project owners and administrators. Players use the game client and
the player API. Every player action an administrator needs is under **Players**, using
dashboard-token admin routes that run the same game handlers.

## How do I create my first player?

Use the dashboard's **Test client** (it registers or signs in a demo player the way a game
client does), or call \`POST /v1/players/register\` with the public environment ID. Then find
the player under **Players**.

## Why is a resource I know exists returning 404?

It is outside your tenant scope. The API returns \`404\` rather than \`403\` for another
project's or environment's UUID so it does not confirm existence. Check the project,
environment and credential you are using.

## Why did my idempotent retry return 409?

The key was reused with a different payload. The request hash covers the route, actor and
normalized body. Use a fresh key for a new action; reuse a key only for a retry of the exact
same request.

## I published an item but grants say it does not exist.

Check that you published the environment you are calling. Runtime routes read only the
published configuration, not the draft. \`NOT_FOUND\` means the item is not published in that
environment.

## How do I change the XP curve without changing existing players?

Publish new thresholds. Each player is pinned to the progression version active at their
first XP award, so existing players keep their curve and level. New players start on the new
version. Migrating existing players to a new curve is not supported.

## How do I reset a player?

There is no reset API. Ledgers are append-only and claims are permanent. For a test player,
register a new one. For a production correction, use compensating ledger rows with a clear
\`reason\`; do not try to edit history.

## Can I delete a project?

No. Projects are archived, never deleted, so history and ledgers stay intact. Archiving
keeps all data and stops runtime entry points. It can be reactivated.

## Can my game server ban a player?

No. Only the dashboard can ban. The server can still act on a banned player for settlement
or corrections. Use the dashboard for moderation.

## Are cloud saves authoritative?

The client writes them, so they are client-authoritative unless your game writes saves only
from its server. Saves are state, not a ledger: earlier versions are not kept. Use
\`expected_version\` to prevent silent overwrites.

## Why do the activity numbers differ from real presence?

Activity is derived from session issuance, not a presence system. A player counts as online
in a window in which they logged in, registered or refreshed. The approximation depends on
clients refreshing roughly every 14 minutes and is bounded by refresh-token retention.

## Why can a player not see a hidden achievement?

Hidden achievements are masked until completed. The player sees only the key and status.
The server and dashboard see the full definition and progress.

## Where is the API contract?

\`realmstack-backend/api/openapi.yaml\`. The documentation sidebar offers a downloadable copy
at \`/openapi.yaml\`. The frontend's TypeScript client is generated from the same file, so a
route change without a contract update fails the backend test suite.

## Can I run the whole thing locally?

Yes. See **Local Docker Compose**. The full stack is \`docker compose up -d --build --wait\`
from \`realmstack-frontend/\`. Demo credentials and seed data are documented there.

## Does the AI assistant publish changes?

No. It proposes definitions, validates them, and applies an approved proposal to the draft.
Publishing is a separate human action in Project settings.

## Can I have more than two environments?

A new project creates \`development\` and \`production\` by default and supports creating
environments through the API. Configuration and credentials are scoped per environment.

## What license is the project under?

Apache License 2.0. See \`LICENSE\` and \`NOTICE\` in either repository.
`,ch=`These are the known limits of RealmStack, stated so you can plan around them. If one blocks
your use case, open an issue that describes it.

## Product scope

- Players never use the dashboard. It is an administrative tool. All player actions are
  admin routes under **Players**.
- No MFA, social login, cross-game identity, password reset flow or session revocation
  without a ban.
- No separate audit log. Ledger rows and their \`reason\` are the record.
- No payments, matchmaking, guilds, chat, mail, push notifications, anti-cheat, server
  hosting or arbitrary scripting.
- No encryption at rest beyond the AI provider keys; use encrypted database volumes.
- Branching quests and dialogue choices are not supported.

## Dashboard and tenancy

- Profile metadata is not allow-listed; a player can send arbitrary JSON within the size
  limit.
- Project default environment, enabled modules and user \`status\` are not modelled.
- Project access tokens remain valid for up to 15 minutes after a project is archived,
  because access tokens are stateless.
- Admin writes carry source \`api\`, so they count toward goals. A corrective grant that must
  not count has no separate source.
- Hidden achievements are unmasked to administrators and the trusted server.

## Bans

- Only the dashboard can ban; a server credential cannot.
- A banned player's leaderboard scores stay visible. Hiding them would require the Redis
  projection to drop and restore entries.
- Another API instance applies a ban within \`BAN_SYNC_INTERVAL\` (default 5 seconds).
- After a lift, the player's revoked refresh token answers \`REFRESH_TOKEN_REUSE\`; the
  client must sign in again.
- Expired bans stop applying without a job because expiry is compared on every check.

## Cloud saves

- No earlier versions are kept. A save is state, not a ledger.
- The slot and size limits are constants, not per-project settings.
- Client-written saves are client-authoritative. A game that must not trust its client
  writes saves only from its server.
- There is no cross-device merge algorithm; the game decides what to do on a version
  conflict.

## Activity

- Derived from refresh-token issuance, not real presence. It depends on clients refreshing
  on schedule.
- History is bounded by \`REFRESH_TOKEN_TTL\` plus the token purge window.
- The query scans the window's token rows and is heavy for a very large tenant; it uses the
  read replica when configured.
- The CCU series ends at the last complete 15-minute bucket; \`ccu_now\` is a rolling window.

## AI

- Generations run in-process. A restart marks running generations failed with
  \`ABANDONED_BY_RESTART\`.
- The AI rate limit is per process, not shared across instances.
- The model list is a suggestion. Any model ID is accepted and checked by Test key.
- An OpenAI-compatible service that does not enforce the JSON Schema produces an \`invalid\`
  proposal, which is rejected; it never reaches the draft.
- AI proposals merge into the single editable draft; they do not create separate draft
  versions.

## Scale and performance

- Per-instance quota counters can overshoot within one 250 ms interval.
- Redis must not evict and is supported as a single-node projection.
- Scores are bounded to ±(2^53−1) so the Redis projection orders them exactly.
- No benchmark results are published. Run the load-test suite on the hardware you intend to
  use before you size a deployment.
- Maintenance and migrations need a direct database connection; a transaction-mode pooler
  cannot keep a session advisory lock.

## Quests and goals

- Evaluating a player's quest log reads each distinct quest window separately, so a log with
  many engaged quests costs more than one with few.
- Auto-accept anchoring cannot see when an unclaimed prerequisite was completed, because
  no time is recorded. The window starts at the latest known anchor.
- Progress is derived on read; there is no stored progress to query or index.

## API contract

- \`api/openapi.yaml\` documents every route, but response bodies are not machine-checked
  against the implementation. Report any mismatch you find.
`,De=[{id:"overview",label:"Overview",description:"What RealmStack is, how to get a project running, and the ideas every feature shares.",pages:[{id:"overview",title:"What is RealmStack?",summary:"A multi-tenant backend for game accounts, economy, progression and live content.",body:qd},{id:"getting-started",title:"Getting started",summary:"Create a project, publish configuration, connect a client and make the first writes.",body:Md},{id:"concepts",title:"Core concepts",summary:"Tenancy, drafts, publishing, idempotency, ledgers, goals and UTC periods.",body:jd}]},{id:"guides",label:"Feature guides",description:"How each service behaves, what it stores, and the rules the server enforces.",pages:[{id:"players",title:"Players and sessions",summary:"Registration, login, rotating refresh tokens, profiles and bans.",body:Ud},{id:"inventory-economy",title:"Inventory and economy",summary:"Item stacks, equipment, currency balances and the append-only ledger.",body:Fd},{id:"progression",title:"Progression",summary:"Versioned XP thresholds, level calculation and per-player pinning.",body:zd},{id:"leaderboards",title:"Leaderboards",summary:"Best-score ranking, ties, seasons, top-N, rank and the optional Redis projection.",body:Bd},{id:"stats-achievements",title:"Stats, flags and achievements",summary:"Server-reported world events and the shared goal engine.",body:Hd},{id:"quests",title:"Quests",summary:"Staged goals, chains, repeat periods, availability windows and claims.",body:Vd},{id:"saves",title:"Cloud saves",summary:"Versioned JSON slots that never overwrite silently.",body:Gd},{id:"activity",title:"Player activity",summary:"Concurrent and daily active players derived from session issuance.",body:Wd},{id:"ai",title:"AI configuration assistant",summary:"Bring your own key, generate a proposal, review it, then publish.",body:Kd},{id:"admin",title:"Player management",summary:"Dashboard lookup, inspection and every game action performed for a player.",body:Yd}]},{id:"api",label:"API reference",description:"Authentication, every route, request shapes, response envelopes and error codes.",pages:[{id:"api-conventions",title:"Auth and conventions",summary:"Base URL, the four auth styles, envelopes, idempotency, pagination and limits.",body:$d},{id:"api-dashboard",title:"Dashboard routes",summary:"Projects, environments, configuration, player management, bans, saves and activity.",body:Xd},{id:"api-player",title:"Player routes",summary:"Registration, sessions, profile, inventory, economy, stats, achievements, quests and saves.",body:Qd},{id:"api-server",title:"Trusted server routes",summary:"Grants, credits, XP, stats, claims, saves and the batch endpoint.",body:Jd},{id:"api-public",title:"Public and leaderboard routes",summary:"Public environment scope, registration/login and score reads and writes.",body:Zd},{id:"api-errors",title:"Errors and status codes",summary:"The error envelope, field errors and the codes clients should handle.",body:eh}]},{id:"deployment",label:"Deployment",description:"Running the stack locally, configuring it, and operating it in production.",pages:[{id:"deployment-compose",title:"Local Docker Compose",summary:"The full stack, the backend-only stack, demo data and resetting the volume.",body:nh},{id:"deployment-self-hosting",title:"Self-hosting",summary:"Run the API and static dashboard on your own host with PostgreSQL, TLS and backups.",body:th},{id:"deployment-config",title:"Configuration reference",summary:"Every environment variable, its default and what it changes.",body:rh},{id:"deployment-production",title:"Production checklist",summary:"TLS, secrets, PostgreSQL, pooling, replicas, Redis and backups.",body:ih},{id:"deployment-operations",title:"Operations",summary:"Migrations, maintenance, rebuilds, verification, upgrades and monitoring.",body:ah},{id:"deployment-scaling",title:"Scaling and load testing",summary:"Quotas, retention, the k6 profile and the known bottlenecks.",body:oh}]},{id:"reference",label:"Reference",description:"Security notes, engine integration, frequently asked questions and current limits.",pages:[{id:"security",title:"Security model",summary:"Tokens, credentials, tenancy, SSRF protection and what is not included.",body:sh},{id:"unity",title:"Unity and engine integration",summary:"A thin HTTP client, session storage and the recommended call sequence.",body:lh},{id:"faq",title:"FAQ",summary:"Short answers to the questions new integrators ask first.",body:uh},{id:"limitations",title:"Known limits",summary:"What RealmStack does not do, and the trade-offs behind its limits.",body:ch}]}];function an(e){return De.find(n=>n.id===e)??De[0]}function dh(e,n){return e.pages.find(t=>t.id===n)??e.pages[0]}function hn(e){return typeof e=="string"||typeof e=="number"?String(e):Array.isArray(e)?e.map(hn).join(""):ue.isValidElement(e)?hn(e.props.children):""}function hh({children:e}){const[n,t]=ue.useState(!1),r=ue.useRef(null);async function a(){const o=r.current?.innerText??"";try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(o);else{const i=document.createElement("textarea");i.value=o,i.setAttribute("readonly",""),i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select(),document.execCommand("copy"),i.remove()}t(!0),window.setTimeout(()=>t(!1),1500)}catch{}}return P.jsxs("div",{className:"docs-code",children:[P.jsx("button",{type:"button",className:"docs-copy",onClick:()=>{a()},children:n?"Copied":"Copy"}),P.jsx("pre",{ref:r,children:e})]})}const ph={h2:({children:e})=>P.jsx("h2",{id:tt(hn(e)),children:e}),h3:({children:e})=>P.jsx("h3",{id:tt(hn(e)),children:e}),pre:({children:e})=>P.jsx(hh,{children:e}),table:({children:e})=>P.jsx("div",{className:"docs-table-wrap",children:P.jsx("table",{children:e})}),img:({src:e,alt:n})=>P.jsx("img",{src:e,alt:n??"",decoding:"async"}),a:({href:e,children:n})=>{const t=!!e?.startsWith("http");return P.jsxs("a",{href:e,...t?{target:"_blank",rel:"noreferrer"}:{},children:[n,t&&P.jsx(Gi,{size:12,"aria-hidden":"true"})]})}};function yh({embedded:e=!1,onExit:n}){const[t,r]=ue.useState(De[0].id),[a,o]=ue.useState(()=>an(De[0].id).pages[0].id),[i,s]=ue.useState(""),u=ue.useRef(null),l=ue.useRef(!0),c=an(t),d=dh(c,a),p=ue.useMemo(()=>Ld(d.body),[d.body]),h=ue.useMemo(()=>Nd(De,i),[i]),m=c.pages.findIndex(k=>k.id===d.id),g=m>0?c.pages[m-1]:void 0,T=m>=0&&m<c.pages.length-1?c.pages[m+1]:void 0;ue.useEffect(()=>{if(l.current){l.current=!1;return}u.current?.scrollIntoView?.({block:"start",behavior:"smooth"})},[d.id]);function b(k){const _=an(k);r(_.id),o(_.pages[0].id),s("")}function A(k,_){r(k.id),o(_),s("")}return P.jsxs("div",{className:`docs ${e?"embedded":"standalone"}`,children:[P.jsxs("header",{className:"docs-hero",children:[P.jsxs("div",{children:[P.jsx("div",{className:"eyebrow",children:"DOCUMENTATION"}),P.jsx("h1",{children:e?"Documentation":"Build on RealmStack"}),P.jsx("p",{children:"Feature guides, the complete HTTP reference, deployment instructions and the operational rules behind the platform."})]}),P.jsxs("div",{className:"docs-hero-actions",children:[P.jsxs("a",{className:"button secondary",href:"./openapi.yaml",download:"realmstack-openapi.yaml",children:[P.jsx(zi,{size:15,"aria-hidden":"true"})," OpenAPI contract"]}),!e&&n&&P.jsx("button",{type:"button",className:"button secondary",onClick:n,children:"Sign in"})]})]}),P.jsx("div",{className:"docs-tabs",role:"tablist","aria-label":"Documentation categories",children:De.map(k=>P.jsx("button",{type:"button",role:"tab","aria-selected":k.id===c.id,className:`docs-tab ${k.id===c.id?"selected":""}`,onClick:()=>b(k.id),children:k.label},k.id))}),P.jsxs("div",{className:"docs-layout",children:[P.jsxs("nav",{className:"docs-nav","aria-label":`${c.label} pages`,children:[P.jsxs("label",{className:"docs-search",children:[P.jsx("span",{className:"sr-only",children:"Search documentation"}),P.jsx(Bi,{size:14,"aria-hidden":"true"}),P.jsx("input",{type:"search",value:i,placeholder:"Search docs…",onChange:k=>s(k.target.value)})]}),i.trim()?P.jsxs("div",{className:"docs-search-results","aria-live":"polite",children:[P.jsxs("p",{className:"docs-nav-label",children:[h.length," result",h.length===1?"":"s"]}),h.map(k=>P.jsxs("button",{type:"button",className:"docs-result",onClick:()=>A(an(k.tabId),k.pageId),children:[P.jsx("small",{children:k.tabLabel}),P.jsx("b",{children:k.title}),P.jsxs("span",{children:[k.snippet,"…"]})]},`${k.tabId}/${k.pageId}`)),!h.length&&P.jsxs("p",{className:"docs-empty",children:["No page matches “",i,"”."]})]}):P.jsxs(P.Fragment,{children:[P.jsx("p",{className:"docs-nav-label",children:c.label}),c.pages.map(k=>P.jsx("button",{type:"button",className:`docs-page-link ${k.id===d.id?"selected":""}`,"aria-current":k.id===d.id?"page":void 0,onClick:()=>A(c,k.id),children:k.title},k.id)),P.jsx("p",{className:"docs-nav-note",children:c.description})]})]}),P.jsxs("article",{className:"docs-article",ref:u,children:[P.jsx("div",{className:"eyebrow",children:c.label}),P.jsx("h1",{className:"docs-page-title",children:d.title}),P.jsx("p",{className:"docs-page-summary",children:d.summary}),P.jsx("div",{className:"docs-prose",children:P.jsx(su,{remarkPlugins:[Dd],components:ph,children:d.body})}),P.jsxs("nav",{className:"docs-pager","aria-label":"Previous and next page",children:[g?P.jsxs("button",{type:"button",className:"docs-pager-button",onClick:()=>A(c,g.id),children:[P.jsx(Hi,{size:15,"aria-hidden":"true"}),P.jsxs("span",{children:[P.jsx("small",{children:"Previous"}),P.jsx("b",{children:g.title})]})]}):P.jsx("span",{}),T&&P.jsxs("button",{type:"button",className:"docs-pager-button next",onClick:()=>A(c,T.id),children:[P.jsxs("span",{children:[P.jsx("small",{children:"Next"}),P.jsx("b",{children:T.title})]}),P.jsx(Vi,{size:15,"aria-hidden":"true"})]})]})]}),P.jsxs("aside",{className:"docs-toc","aria-label":"On this page",children:[P.jsx("p",{className:"docs-nav-label",children:"On this page"}),p.map(k=>P.jsx("button",{type:"button",className:`docs-toc-link level-${k.level}`,onClick:()=>document.getElementById(k.id)?.scrollIntoView?.({block:"start",behavior:"smooth"}),children:k.text},`${k.id}-${k.text}`)),!p.length&&P.jsx("p",{className:"docs-empty",children:"This page has no sections."})]})]})]})}export{yh as D};
