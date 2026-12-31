// الخطوة 16: خريطة «عايز أعمل إيه» وشرح الأدوات. [الأداة, الهدف, الشرح, goal, explanation]
(()=>{
const H=window.BAC_HELP=[
['أعمل كتاب','Make a book',[
['تجهيز الصفحات','أجمّع صفحات الكتاب وأظبطها','ضيف ملفاتك، رتّب الصفحات وعدّلها، وبعدين «راجع وصدّر».','Collect and prepare pages','Add files, arrange and edit pages, then review and export.'],
['ترتيب بالأرقام','أرتّب صفحات متلخبطة','بيقرا أرقام الصفحات ويبيّن الناقص والمكرر. راجع وصلّح الرقم الغلط بإيدك.','Sort mixed-up pages','Reads page numbers and shows missing or duplicate ones. Check and correct by hand.'],
['البوكليت والملازم','أطبع ملازم أو كتيب','اختار طريقة الإخراج والمقاس وعلامات الكعب والطي، وجرّب ورقة الأول.','Print signatures or a booklet','Choose layout, size and spine/fold marks. Test one sheet first.'],
['قطعية الورق','أعرف القطعية من الفرخ','حساب تقسيم الفرخ للمقاس اللي عايزه.','Cut a large sheet','Work out how a large sheet divides into your size.'],
['استوديو الغلاف','أعمل غلاف بالمقاس','دخّل المقاس وسمك الورق والكرتون، وصدّر PDF أو SVG.','Make a cover','Enter size, paper and board thickness, then export PDF or SVG.'],
['مكتبة الخياطة','أختار خياطة وأتعلمها','لكل طريقة ثقوب وأدوات وخطوات، وقالب ثقوب للتنزيل.','Learn a sewing method','Holes, tools and steps for each method, plus a hole template.'],
['ركن الطابعة والمقاسات','أظبط المقاس على طابعتي','مقاسات الورق وهوامش الطابعة.','Set up for my printer','Paper sizes and printer margins.']]],
['أطبع ورق ومطبوعات','Print paper and items',[
['ورق مسطر','أطبع ورق دفتر','من قسم «الورق»: مسطر ومربعات ونقط وحسابات ومخططات. اختار القالب ونزّله.','Print notebook paper','Ruled, grid, dot, ledger and planner templates under Paper.'],
['اسطمبات ودفاتر','أعمل فاتورة أو ظرف أو ملصق','اختار قالب، عدّل الكلام واسحبه، ونزّل PDF بالمقاس.','Invoice, envelope or label','Pick a template, edit and drag text, download a true-size PDF.'],
['مطويات','أعمل فلاير مطوي','اختار نوع الطي، واطبع النموذج المرقّم واطويه الأول.','Folded flyer','Choose a fold; fold the numbered dummy first.'],
['صور وكروت','أطبع صور أو كروت','اختار المقاس، والبرنامج يرصّهم على الورقة بخطوط قص.','Photos or cards','Pick a size; they are tiled with cut lines.'],
['بوستر وبانر','أطبع حاجة أكبر من الورقة','تقسيم على ورق بتراكب، أو ملف بالمقاس الكامل للمطبعة.','Poster or banner','Tiles with overlap, or one full-size file for a print shop.'],
['مدير الطباعة','أقسّم الطباعة على نسخ وطابعات','مدى صفحات ونسخ وفردي/زوجي، والناتج ملفات. ما بيبعتش للطابعة بنفسه.','Split a print job','Ranges, copies, odd/even; produces files, does not print itself.'],
['الخط الهندسي','أكتب بخط هندسي للقص','اكتب، اختار إطار ومقاس، وصدّر SVG أو PDF أو PNG.','Geometric lettering','Type, pick frame and size, export SVG, PDF or PNG.']]],
['أشتغل على ملف أو صورة','Work on a file or image',[
['كل أدوات PDF','أدوّر على أداة PDF','قايمة بكل أدوات PDF.','Find a PDF tool','A list of all PDF tools.'],
['أدوات PDF','أدمج أو أقسّم أو ألف PDF','اختار العملية، ضيف الملف ونزّل الناتج.','Merge, split, rotate PDF','Pick an operation, add the file, download the result.'],
['محرر الصفحة','أكتب أو أغطي حاجة في صفحة','كلام وصور وأشكال فوق الصفحة. التغطية مش مسح للأصل.','Add or cover on a page','Text, images and shapes. Covering does not delete the original.'],
['استخراج النص و OCR','أطلّع الكلام من صورة','قراءة النص من ملف ممسوح، وراجع الناتج.','Extract text','Read text from scans; proofread the result.'],
['النص وWord','أشتغل على ملف Word','تحويل بين النص وWord.','Work with Word','Convert between text and Word.'],
['تحويل النص لـ PDF','أحوّل كلام لـ PDF','الصق الكلام ونزّله PDF.','Text to PDF','Paste text and download a PDF.'],
['محرر النصوص','أكتب وأنسّق','تنسيق وبحث واستبدال وحفظ تلقائي.','Write and format','Formatting, find and replace, autosave.'],
['عكس الكتابة','أعمل كتابة مراية','عكس الكلام أو صورة مراية للنقل.','Mirror writing','Reverse text or make a mirror image for transfer.'],
['المفكرة','أدوّن ملاحظات','حفظ تلقائي ونسخة احتياطية.','Keep notes','Autosave and backup.'],
['مقاس الصورة بالظبط','أظبط مقاس صورة','تحديد مقاس الصورة المطلوب.','Exact image size','Set an image to the size you need.'],
['استوديو الصور','أعدّل مجموعة صور','أدوات تعديل وتحويل الصور.','Adjust images','Image adjustment and conversion.'],
['تفريغ الخلفية','أشيل خلفية صورة','تلقائي، وصلّح الأطراف بالفرشة.','Remove a background','Automatic, then fix edges with the brush.'],
['محرر الصور','أركّب صور وكلام','طبقات ورسم وتراجع، وتنزيل PNG أو JPG.','Compose images','Layers, drawing, undo; PNG or JPG.']]],
['أحفظ وأدوّر على معلومة','Save and look things up',[
['مشاريعي','أرجع لشغل محفوظ','مشاريعك المحفوظة على الجهاز.','Reopen saved work','Projects saved on this device.'],
['التخزين والنسخ الاحتياطي','أعمل نسخة احتياطية','نزّل نسخة. «مكتبتي» ليها نسخة لوحدها.','Back up','Download a backup. My library has its own.'],
['مكتبتي','أنظّم كتبي وملفاتي','ISBN ووسوم وبحث.','Organise books','ISBN, tags and search.'],
['دليل الطابعات والخامات','أعرف ورقي ينفع ولا لأ','مواصفات بمصادرها وفحص وزن الورق.','Check printer and paper','Sourced specs and paper weight check.'],
['قاموس المشاكل','الكتاب فيه عيب','دوّر بالمشكلة تلاقي السبب والحل.','Fix a binding problem','Search by problem.']]]];
// 16ب: كل زرار وخانة. السطر: اسم|شرح|name|explanation
const C=window.BAC_CTL={
'تجهيز الصفحات':`
ضيف للملفات الحالية|متعلّمة: الملف الجديد يتضاف بعد القديم.|Add to current files|Ticked: new files are added after the old ones.
نوع الإخراج|ملازم للخياطة، أو قص ورص للّصق، أو صفحة في كل ورقة.|Output type|Sewn signatures, cut-and-stack for gluing, or one page per sheet.
اتجاه الكتاب|عربي من اليمين أو إنجليزي من الشمال.|Book direction|Arabic right to left, or English left to right.
مقاس ورق التجميع، العرض والطول|مقاس الورقة قبل الطي. العرض والطول للمقاس الخاص.|Layout sheet size, width and height|Sheet size before folding. Width and height are for a custom size.
مقاس ورق المكنة|الورق اللي في الطابعة فعلاً.|Printer paper size|The paper actually in your printer.
التحجيم والنسبة|100% بالمقاس الحقيقي، أو ملء الورقة، أو نسبة تكتبها.|Scaling and percentage|True size, fit to paper, or your own percentage.
هامش الطابعة|المساحة اللي طابعتك ما بتطبعش فيها.|Printer unprintable margin|The edge your printer cannot print on.
المقاسات الصغيرة (Tiny)|للكتب الصغيرة جداً: تختار المقاس بعد الطي.|Tiny sizes|For miniature books: choose the size after folding.
أوراق الملزمة|عدد الورق المطوي جوه بعضه.|Sheets per signature|How many folded sheets are nested together.
ورق البطانة|ورق فاضي في أول وآخر الكتاب.|Flyleaf|Blank sheets at the start and end.
وزن الورق، سمك ورق الكعب|بيتحسب بيهم تخانة الكعب.|Paper weight, spine paper thickness|Used to work out spine thickness.
الهامش الخارجي وهامش الكعب|الفراغ الأبيض برّه وناحية الخياطة، بالمم.|Outer and spine margins|White space at the outside and the binding side, in mm.
ملاءمة الصفحة|يحافظ على النسبة، أو يمط الصفحة تملى المكان.|Page fit|Keep proportions, or stretch to fill.
خطوط الطي والقص وطولها|علامات تساعدك تطوي وتقص.|Fold and cut lines, line length|Guides for folding and cutting.
علامة الكعب وشكلها وسمكها وطولها وبعدها|بتبيّن ترتيب الملازم. غيّر رقم أو شرطة والمقاس والمكان.|Collation mark: style, thickness, length, distance|Shows signature order. Choose number or bar, size and position.
رقم الملزمة والورقة|يكتب على كل ورقة هي تبع أنهي ملزمة.|Signature and sheet number|Prints which signature each sheet belongs to.
ثقوب الخياطة وبعد أول ثقب|عدد الثقوب على خط الطي (0 يعني من غير).|Sewing holes, first hole distance|Number of holes on the fold (0 means none).
طريقة الطباعة|وجه واحد: ملفين للوشوش والضهور. وش وضهر: ملف واحد.|Printing method|One-sided: two files, fronts and backs. Duplex: one file.
اعكس ورق الضهور|لو أول ضهر طلع على آخر وش.|Reverse back sheets|If the first back lands on the last front.
لف الضهور 180|لو الضهر طلع مقلوب.|Rotate backs 180|If backs come out upside down.
أرقام صفحات|يطبع رقم على كل صفحة.|Page numbers|Prints a number on each page.
◀ ▶ ⟳ ✕ فوق الصفحة|قدّم أو أخّر أو لف أو امسح الصفحة.|Arrows, rotate, delete on a page|Move the page earlier or later, rotate it or delete it.
اعكس الصفحات|آخر صفحة تبقى الأولى.|Reverse pages|The last page becomes the first.
ضيف صفحة بيضا|صفحة فاضية زيادة.|Add blank page|Adds an empty page.
صدّر الصفحات صور|كل صفحة تنزل صورة.|Export as images|Saves each page as a picture.
امسح الكل|يشيل الصفحات من الأداة. ملفك الأصلي زي ما هو.|Clear all|Empties the tool. Your original file is untouched.
احفظ PDF المعدّل|ينزّل الصفحات بترتيبها من غير ملازم.|Save edited PDF|Downloads the pages in order, without imposition.
من، إلى، امسح المدى، خلّي المدى بس|تشتغل على مجموعة صفحات ورا بعض.|From, To, Delete range, Keep range only|Work on a run of pages.
شوف ترتيب الطباعة|يعرض كل صفحة هتيجي فين.|Show print order|Shows where each page will land.
نزّل ملف الطباعة|الملف الجاهز للطابعة.|Download print file|The file ready to print.
رجوع، راجع وصدّر|ترجع خطوة، أو تروح للمعاينة والتنزيل.|Back, Review and export|Go back, or go on to preview and download.`,
'استوديو الغلاف':`
نوع الغلاف|ورقي بلزق، أو بلسان، أو كرتون مقوّى، أو جاكيت.|Cover type|Paperback, with flaps, hardcover or dust jacket.
اتجاه الغلاف|الوش يمين ولا شمال.|Cover direction|Which side the front is on.
مقاس جاهز، العرض، الطول|مقاس صفحة الكتاب من جوه، مش مقاس الغلاف.|Preset, page width, page height|The size of a book page, not of the cover.
عدد الورق، وزنه، سمكه|منهم بيتحسب عرض الكعب.|Leaves, text paper weight, thickness|These give the spine width.
سمك ورق الغلاف|للورقي، بيدخل في حساب الكعب.|Cover stock thickness|For soft covers, added to the spine.
سمك الكرتون|للمقوّى.|Board thickness|For hardcovers.
مجرى المفصلة|المسافة بين الكعب والكرتون علشان الغلاف يفتح.|Hinge groove|Gap between spine and board so the cover opens.
بروز الكرتون|الكرتون أكبر من الورق فوق وتحت بكام.|Board overhang|How far boards stick out past the pages.
الثني Turn-in|الجزء اللي بيتلف جوه الكرتون.|Turn-in|The part folded around the board.
عرض اللسان|الجزء المطوي لجوه.|Flap width|The part folded inside.
Bleed|زيادة برّه خط القص علشان ما يظهرش أبيض.|Bleed|Extra beyond the cut line so no white shows.
Safe area|خلّي الكلام جوه المساحة دي.|Safe area|Keep text inside this.
لون الغلاف ولون الكلام|للخلفية والكتابة.|Cover and text colours|Background and lettering.
العنوان، المؤلف، نبذة الضهر|الكلام اللي على الغلاف.|Title, author, back blurb|The text on the cover.
اتجاه كلام الكعب|من فوق لتحت أو العكس.|Spine text direction|Top to bottom, or the reverse.
صور الكعب والوش والضهر، امسح|تختار صورة لكل جزء أو تشيلها.|Spine, front, back images, Clear|Choose or remove a picture for each part.
ورق الطباعة|بمقاس الغلاف، أو على ورقة أكبر بعلامات قص.|Print sheet|Exact size, or a larger sheet with crop marks.
هامش الطابعة|بيحذّرك لو العلامات هتتقص.|Printer margin|Warns you if marks would be cut off.
نزّل PDF الغلاف|الملف الجاهز للطباعة.|Download cover PDF|The print-ready file.
نزّل قالب المقاسات|رسم المقاسات للقص والثني.|Download size template|A measured drawing for cutting and folding.
نزّل SVG|للتعديل أو لمكنة القص.|Download cover SVG|For editing or a cutting machine.
رجوع|ترجع للشاشة اللي قبلها.|Back|Previous screen.`,
'البوكليت والملازم':`
اختيار ملف|ملف PDF أو صور الأداة دي.|Choose file|PDF or images for this tool.
هات من تجهيز الصفحات، ابعت له|تنقل الصفحات بين الأداتين.|Get from / Send to page setup|Moves pages between the two tools.
امسح|يفضّي الأداة.|Clear|Empties the tool.
نوع الإخراج|طريقة رص الصفحات: كتيب، ملازم، بوستر، نسخ وغيره.|Output type|How pages are arranged: booklet, signatures, poster, copies and more.
الشبكة|كام خانة في الورقة.|Grid|Slots per sheet.
ترتيب الخانات|أرقام الصفحات في كل خانة.|Slot order|Which page goes in each slot.
ورق المكنة، العرض، الطول|مقاس ورق الطابعة.|Printer paper, width, height|The paper in your printer.
أوراق الملزمة|عدد الورق المطوي مع بعضه.|Sheets per signature|Sheets folded together.
الهامش|فراغ حوالين الورقة بالمم.|Margin|Space around the sheet in mm.
تعويض الزحف|يصلّح خروج الورق الداخلي لبرّه بعد الطي.|Creep compensation|Corrects inner sheets pushing out after folding.
التراكب|الجزء المشترك بين ورق البوستر للّزق.|Overlap|Shared strip between poster sheets for gluing.
علامات القص والطي والمحاذاة والكعب|تشغّل كل علامة لوحدها.|Crop, fold, registration, spine marks|Turn each mark on or off.
سمك الخط، طول العلامة، بعدها|شكل العلامات ومكانها.|Line thickness, mark length, distance|Size and position of marks.
علامة الكعب: الشكل والسمك والطول والبعد|رقم أو شرطة، ومقاسها ومكانها.|Spine mark: style, thickness, length, distance|Number or bar, its size and position.
اعكس ترتيب الضهور|لو أول ضهر طلع على آخر وش.|Reverse back sheets|If the first back lands on the last front.
لف الضهور 180|لو الضهر مقلوب.|Rotate backs 180|If backs are upside down.
عاين الترتيب|راجع قبل ما تطبع.|Preview order|Check before printing.
ملف PDF واحد|كله في ملف، للطابعة وش وضهر.|One PDF|Everything in one file, for duplex printers.
وجه وضهر منفصلين|للطابعة اللي بتطبع وش واحد.|Fronts and backs|For one-sided printers.
فولدر الملازم|كل ملزمة في ملف لوحدها جوه zip.|Signatures folder|Each signature as its own file in a zip.
رجوع|ترجع للشاشة اللي قبلها.|Back|Previous screen.`};

Object.assign(C,{
'ترتيب بالأرقام':`
افتح PDF أو صور الصفحات|حمّل ملف الكتاب أو صور الصفحات بالترتيب الحالي.|Open PDF or page images|Load the book file or page images in their current order.
هات من تجهيز الصفحات|ينقل الصفحات الموجودة في أداة تجهيز الصفحات.|Get from page setup|Imports the pages currently loaded in Page setup.
لغة الأرقام|حدد شكل الأرقام المتوقع: عربي أو إنجليزي أو تلقائي.|Number language|Choose Arabic digits, Western digits, or automatic detection.
اقرا بالـOCR حتى لو فيه نص|يشغّل التعرف على الأرقام حتى لو الملف فيه نص قابل للتحديد.|Run OCR even if text exists|Runs number recognition even when the PDF already contains selectable text.
اقرا الأرقام|يبدأ قراءة أرقام الصفحات من الصفحات المحمّلة.|Read numbers|Detects page numbers in the loaded pages.
وقّف|يوقف القراءة؛ الصفحات التي لم تُقرأ تظل بلا رقم.|Stop|Stops recognition; unread pages remain unnumbered.
رتّب حسب الأرقام|يعيد ترتيب الصفحات حسب الرقم المكتشف أو المعدّل يدويًا.|Sort by numbers|Reorders pages using detected or manually edited numbers.
حط صفحة بيضا مكان الناقص|يضيف صفحات فارغة للأرقام المفقودة بعد الترتيب.|Insert blanks for missing numbers|Adds blank pages for missing numbers after sorting.
قدّم وأخّر واحذف|تعديل يدوي لموضع الصفحة أو حذفها من الناتج.|Move and delete|Manually change a page position or remove it from the output.
نزّل الملف المترتب|ينزّل PDF بالترتيب الجديد مع الحفاظ على الصفحات كصفحات PDF.|Download sorted file|Downloads a reordered PDF while keeping its pages as PDF pages.
ابعت لتجهيز الصفحات|ينقل الناتج إلى أداة تجهيز الصفحات لمتابعة العمل.|Send to page setup|Transfers the result to Page setup for further work.
فرّغ|يمسح الصفحات من مساحة الأداة الحالية فقط.|Clear|Clears the current tool workspace only.
مراجعة الناقص والمكرر|راجع الأرقام الناقصة والمكررة والصفحات التي لم يُكتشف لها رقم قبل التصدير.|Missing and duplicate review|Review missing, duplicate, and unreadable page numbers before export.`,
'قطعية الورق':`
المقاس الأصلي|اختار مقاس الفرخ اللي هتبدأ منه.|Source sheet size|Choose the large sheet you are starting with.
المقاس المطلوب|اختار المقاس النهائي للقطعة أو الصفحة.|Target size|Choose the finished sheet or page size.
العرض والطول|اكتب أبعادًا مخصصة بالمليمتر عند اختيار مخصص.|Width and height|Enter custom dimensions in millimetres when Custom is selected.
الاتجاه|بدّل بين الوضع الطولي والعرضي حسب اتجاه الفرخ.|Orientation|Switch between portrait and landscape to match the source sheet.
عدد القطع|يوضح عدد القطع الناتجة من الفرخ حسب المقاسات المختارة.|Pieces per sheet|Shows how many pieces fit on the source sheet.
رسم التقسيم|يوضح خطوط القص واتجاه القطع؛ راجعها قبل القص الفعلي.|Cut layout|Shows cut lines and piece orientation; check before cutting.`,
'مكتبة الخياطة':`
اختيار طريقة الخياطة|اختار اسم الطريقة لعرض وصفها ورسمها وخطواتها.|Choose a sewing method|Select a method to see its description, diagram, and steps.
مستوى الصعوبة|مؤشر تقريبي لمستوى المهارة المطلوب.|Difficulty|An approximate indication of the skill level required.
الاستخدام|يوضح نوع الكتاب أو التجليد المناسب للطريقة.|Use|Describes the book or binding situations suited to the method.
عدد الثقوب ومسافاتها|راجع عدد الثقوب ومواقعها قبل عمل قالب الثقب.|Hole count and spacing|Check the number and positions before making a punching template.
الأدوات والخامات|قائمة الأدوات والخامات اللازمة للطريقة المختارة.|Tools and materials|Lists the tools and materials needed for the selected method.
خطوات التنفيذ|اتبع الخطوات بالترتيب؛ الرسم يوضح مسار الخيط والإبرة.|Procedure|Follow the steps in order; the diagram illustrates the thread and needle path.
الأخطاء الشائعة|تنبيهات لأخطاء ممكن تحصل أثناء الخياطة وكيف تتجنبها.|Common mistakes|Warnings about likely sewing mistakes and how to avoid them.
نزّل قالب الثقوب|ينزّل ورقة إرشادية بمواقع الثقوب للطباعة والقياس.|Download hole template|Downloads a printable guide for hole positions and measurement.`,
'مطويات':`
نوع الطي|اختار Bi أو Tri أو Z أو Gate أو Roll أو من غير طي.|Fold type|Choose Bi, Tri, Z, Gate, Roll, or no fold.
الورق|حدد مقاس الورقة اللي هتطبع عليها المطوية.|Paper|Choose the sheet size used for printing the leaflet.
الاتجاه|حدد طولي أو عرضي حسب اتجاه التصميم.|Orientation|Choose portrait or landscape to match the design.
الكتاب بيتفتح|حدد اتجاه القراءة من اليمين للعربي أو الشمال للإنجليزي.|Reading direction|Set right-to-left for Arabic or left-to-right for English.
الملفات|حدد هل كل صفحة تمثل وشًا واحدًا، أم عندك وش خارجي وداخلي جاهزان.|Files|Choose whether each page is one panel or whether outside and inside sides are supplied.
الملاءمة|الصورة كاملة يحافظ على كل المحتوى؛ ملء الوش قد يقص الأطراف.|Fit|Whole image preserves content; Fill may crop the edges.
هامش داخل كل وش مم|يضيف فراغًا داخل كل جزء من أجزاء المطوية.|Panel margin mm|Adds space inside each leaflet panel.
علامات الطي|يظهر علامات تساعدك تحدد أماكن الطيات.|Fold marks|Displays guides showing where to fold.
ضيف PDF أو صور|حمّل صفحات التصميم المستخدمة في المطوية.|Add PDF or images|Loads the design pages used for the leaflet.
نزّل PDF|ينشئ ملف المطوية بعد توزيع الأوش والضهور.|Download PDF|Creates the leaflet PDF with panels imposed on the sheet.`,
'صور وكروت':`
المقاس|اختار مقاس الصورة أو الكارت من القائمة.|Size|Choose a photo or card size from the list.
عرض مم وطول مم|اكتب مقاسًا مخصصًا بالمليمتر.|Width and height mm|Enter a custom size in millimetres.
عدد النسخ من كل صورة|حدد عدد النسخ؛ الصفر يملأ الورقة بالنسخ الممكنة.|Copies of each image|Set a copy count; zero fills the sheet with as many as fit.
هامش الورقة مم|المسافة بين المحتوى وحافة ورقة الطباعة.|Sheet margin mm|Space between the content and the edge of the print sheet.
المسافة بينهم مم|الفراغ بين الصور أو الكروت المتجاورة.|Gap mm|Space between neighbouring photos or cards.
خطوط القص|يظهر علامات تساعدك تقص كل قطعة بعد الطباعة.|Cut marks|Adds guides for cutting each piece after printing.
املا المقاس|يملأ المساحة وقد يقص جزءًا من الصورة؛ أوقفه للحفاظ على الصورة كاملة.|Fill size|Fills the area and may crop the image; turn it off to preserve the whole image.
تقريب %|يكبّر أو يصغّر الصورة داخل المقاس المحدد.|Zoom %|Enlarges or reduces the image within the selected size.
الوش والضهر|حمّل الوجه الأمامي والملف الاختياري للظهر.|Front and back|Load the front and, optionally, the back artwork.`,

'بوستر وبانر':`
المقاس النهائي|اختار المقاس النهائي المطلوب للبوستر أو البانر.|Final size|Choose the required finished poster or banner size.
عرض مم وطول مم|أدخل أبعادًا مخصصة بالمليمتر إذا لم تستخدم مقاسًا جاهزًا.|Width and height mm|Enter custom dimensions in millimetres instead of a preset size.
ورق التقسيم|اختار مقاس الورق اللي هتطبع عليه الأجزاء.|Tile paper|Choose the paper size used to print the individual tiles.
هامش الطابعة مم|سيب مساحة لحواف الطابعة غير القابلة للطباعة.|Printer margin mm|Allows for the printer's unprintable edges.
التراكب للزق مم|زيادة مشتركة بين الأجزاء علشان تلزقها من غير فراغات.|Glue overlap mm|Adds a shared strip so the tiles can be joined without gaps.
علامات القص ورقم القطعة|تظهر حدود القص ورقم كل قطعة لتسهيل التجميع.|Cut marks and tile labels|Shows cut guides and tile numbers for assembly.
ملف التصميم|حمّل الصفحة أو الصورة اللي هتتحول لبوستر.|Design file|Loads the page or image to turn into a poster.
نزّل ورق التقسيم|ينزّل ملف الأجزاء الموزعة على أوراق الطباعة.|Download tiles|Downloads the artwork split across print sheets.
نزّل PDF|ينزّل التصميم في ملف PDF واحد بالمقاس الكامل.|Download PDF|Downloads one full-size PDF design.`,
'مدير الطباعة':`
اختيار ملف PDF|حمّل ملف PDF المراد تقسيم طباعته.|Choose PDF|Load the PDF print job.
مدى الصفحات|اكتب الكل أو مدى مثل 1-8, 12 لاختيار صفحات محددة.|Page range|Enter all or a range such as 1-8, 12 to select specific pages.
عدد النسخ|حدد عدد مرات تكرار الصفحات المختارة.|Copies|Set how many times to repeat the selected pages.
ترتيب النسخ|مجمعة تطبع كل نسخة وراء الأخرى؛ الموزعة تجمع الصفحات المتشابهة.|Copy collation|Collated prints each copy in sequence; uncollated groups matching pages.
فردي أو زوجي|يقصر الناتج على الصفحات الفردية أو الزوجية أو الكل.|Odd or even|Limits output to odd pages, even pages, or all pages.
عدد ورق الملزمة|يحدد حجم كل كراسة عند توزيع الصفحات على ملازم.|Sheets per signature|Sets the size of each signature when splitting pages into booklets.
عدد الطابعات|يحدد عدد مجموعات الملفات الناتجة لتوزيع الشغل.|Printer count|Sets how many output groups are created for distributing the job.
عاين التقرير|راجع عدد الصفحات والنسخ والملازم قبل التنزيل.|Review report|Check page, copy, and signature counts before downloading.
نزّل الملفات|ينشئ ملفات PDF الناتجة وتقريرها داخل ZIP.|Download files|Creates the output PDFs and report inside a ZIP file.`,
'اسطمبات ودفاتر':`
اختيار القالب|اختار نوع الورق أو النموذج أو الظرف أو العلبة أو الملصق.|Choose template|Select a paper, form, envelope, box, or label template.
بالعرض|يبدّل اتجاه الصفحة بين طولي وعرضي.|Landscape|Switches the page between portrait and landscape.
اللغة|يحدد لغة النصوص الجاهزة داخل القالب.|Language|Sets the language of the template's preset text.
هامش مم|يحدد المسافة الآمنة بين المحتوى وحافة الورقة.|Margin mm|Sets the safe distance between content and the page edge.
السنة والشهر|يحدد التاريخ المستخدم في قوالب الأجندة والتقويم.|Year and month|Sets the date used by planner and calendar templates.
مقاس العلبة|أدخل الطول والعرض والارتفاع لصنع قالب العلبة.|Box dimensions|Enter length, width, and height for the box template.
السابق والتالي|يتنقل بين صفحات القالب متعدد الصفحات.|Previous and next|Moves between pages in a multi-page template.
عدد النسخ|يحدد عدد النماذج أو النسخ المتكررة في ملف التنزيل.|Copies|Sets how many repeated forms or copies are generated.
أول رقم مسلسل|رقم البداية للتسلسل المطبوع على النماذج.|Starting serial number|Sets the first serial number printed on the forms.
+ كلام|يضيف عنصر نص جديد يمكن تعديله وسحبه.|Add text|Adds a text item that can be edited and dragged.
+ صورة/ختم|يضيف صورة أو ختمًا إلى التصميم.|Add image or stamp|Adds an image or stamp to the design.
+ خط|يرسم خطًا إضافيًا في القالب.|Add line|Adds an extra line to the template.
حجم وتخين|يتحكمان في حجم النص ودرجة سماكته.|Size and weight|Control text size and thickness.
عرض الصورة مم|يحدد عرض الصورة أو الختم بالمليمتر.|Image width mm|Sets the image or stamp width in millimetres.
تنزيل PDF|يصدّر القالب بالمقاس المحدد للطباعة.|Download PDF|Exports the template at its specified print size.
حفظ التصميم وفتح تصميم|يحفظ ترتيب العناصر وإعداداتها لفتحها وتعديلها لاحقًا.|Save and open design|Saves the element layout and settings for later editing.`,
'محرر الصفحة':`
افتح PDF أو صور|حمّل ملفًا أو صورًا لتعديل صفحة أو أكثر.|Open PDF or images|Loads a file or images for page editing.
صفحة بيضا|ينشئ صفحة جديدة فارغة بدل تحميل ملف.|Blank page|Creates a new empty page without loading a file.
هات من تجهيز الصفحات|ينقل الصفحات الجاهزة من أداة تجهيز الصفحات.|Get from page setup|Imports prepared pages from Page setup.
السابقة والتالية|ينتقل بين صفحات الملف المفتوح.|Previous and next|Moves between pages in the open file.
تراجع وإعادة|يرجع آخر تعديل أو يعيده.|Undo and redo|Reverses or reapplies the last edit.
تحديد|يختار عنصرًا موجودًا لتحريكه أو تعديل خصائصه.|Select|Selects an existing item to move it or edit its properties.
صورة|يضيف صورة إلى الصفحة.|Image|Adds an image to the page.
مستطيل ودايرة وسهم وقلم حر|يرسم شكلًا أو خطًا حرًا على الصفحة.|Rectangle, circle, arrow, freehand|Draws a shape or freehand line on the page.
النص وحجم الخط|يضيف كتابة ويحدد حجمها.|Text and font size|Adds text and sets its size.
المحاذاة واتجاه النص|يضبط محاذاة الكلام واتجاهه تلقائيًا أو عربيًا أو إنجليزيًا.|Alignment and text direction|Sets text alignment and automatic, Arabic, or English direction.
اللون والسمك والتعبئة|يحدد لون الخط وسُمكه ولون الشكل الداخلي.|Colour, stroke, and fill|Sets line colour, thickness, and shape fill colour.
متقطع والشفافية والزاوية|يضبط نمط الخط وشفافية العنصر وزاويته.|Dashed, opacity, and angle|Sets line style, object opacity, and rotation.
أكبر وأصغر وتكرار|يغير حجم العنصر أو ينشئ نسخة منه.|Larger, smaller, duplicate|Changes the item size or creates a copy.
لقدّام ولورا وفوق الكل وتحت الكل|يغير ترتيب العناصر بالنسبة لبعضها.|Layer order|Changes how items overlap each other.
احذف|يحذف العنصر المحدد من الصفحة.|Delete|Removes the selected item from the page.
الزوم والتحريك|العجلة تقرّب وتبعد مكان المؤشر، والمسافة مع السحب تحرّك الصفحة، و«ملاءمة الشاشة» ترجّعها.|Zoom and pan|The wheel zooms at the pointer, Space and drag pans, and Fit to screen resets the view.
كليك يمين|يفتح قايمة: نسخ، لصق، تكرار، مسح، ترتيب، قفل، محاذاة.|Right click|Opens copy, paste, duplicate, delete, order, lock and align.
الاختصارات|يعرض كل اختصارات الكيبورد.|Shortcuts|Shows all keyboard shortcuts.
دبل كليك على الكلام|تعدّل الكتابة في مكانها، وشريط صغير جنبها للخط والحجم واللون.|Double click text|Edits text in place, with a small toolbar for font, size and colour.
ملء الشاشة|الصفحة تاخد الشاشة كلها، وEsc يرجّعك.|Full screen|The page takes the whole screen. Esc returns.
الأدوات والخصائص والقوايم|تخفي أو تظهر كل جزء، وتغيّر مقاسه بسحب الخط الفاصل.|Tools, properties and menus|Hide or show each part, and drag the divider to resize it.
نزّل PDF|يصدّر الصفحات بعد التعديلات.|Download PDF|Exports the pages with the edits applied.
ابعت لتجهيز الصفحات|ينقل الصفحات المعدلة إلى أداة تجهيز الصفحات.|Send to page setup|Transfers edited pages to Page setup.`,
'تفريغ الخلفية':`
ضيف صور|يحمّل صورة واحدة أو مجموعة صور للعمل عليها.|Add images|Loads one image or a batch of images.
طريقة التفريغ|ذكي للأشخاص والمنتجات، أو إزالة لون خلفية محدد للشعارات والتوقيعات.|Removal method|Choose AI for people and products, or colour removal for logos and signatures.
سماحية اللون|يزيد أو يقلل نطاق درجات اللون التي تعتبر خلفية.|Colour tolerance|Expands or narrows the range of shades treated as background.
شيل اللون من جوه كمان|يسمح بإزالة اللون المختار من مناطق داخلية أيضًا.|Remove colour inside too|Also removes the selected colour from enclosed interior areas.
فرّغ الصورة دي وفرّغ كل الصور|يشغّل المعالجة على الصورة الحالية أو على المجموعة كلها.|Remove this or all backgrounds|Processes the current image or the entire batch.
تعديل بالفرشة|اختار امسح لإزالة أجزاء أو رجّع لاستعادة أجزاء من الصورة.|Brush editing|Choose Erase to remove areas or Restore to bring them back.
حجم الفرشة|يحدد قطر الفرشة أثناء التعديل اليدوي.|Brush size|Sets the brush diameter for manual edits.
تراجع وشيل تعديل الفرشة|يرجع آخر لمسة أو يمسح تعديلات الفرشة.|Undo and clear brush edits|Reverses the last brush stroke or clears brush edits.
ضيّق ووسّع|يقلص حافة القص أو يوسعها.|Shrink and expand|Contracts or expands the cut-out edge.
نعومة وحدّة|يضبط نعومة الحواف أو يزيد حدتها.|Smoothness and sharpness|Adjusts edge softness or sharpness.
الخلفية الجديدة|اختار شفافة أو لونًا ثابتًا للخلفية الناتجة.|New background|Choose transparency or a solid background colour.
نزّل PNG|يحفظ الصورة الحالية بخلفية شفافة أو ملونة.|Download PNG|Saves the current image with its transparent or coloured background.
نزّل الكل zip|يجمع نتائج الصور كلها في ملف ZIP.|Download all as ZIP|Packages all processed images into a ZIP.
ابعت الكل لتجهيز الصفحات|ينقل الصور الناتجة إلى أداة تجهيز الصفحات.|Send all to page setup|Transfers the processed images to Page setup.
امسح الصورة دي وامسح كل الصور|يحذف الصورة الحالية أو يفرغ مساحة العمل كلها.|Remove this or all images|Removes the current image or clears the whole workspace.`,
'الخط الهندسي':`
اختار قالب|يحمّل تصميمًا ابتدائيًا مثل غلاف أو فاصل أو لافتة.|Choose template|Loads a starting design such as a cover, bookmark, or name sign.
عرض مم وطول مم|يحددان أبعاد التصميم النهائي بالمليمتر.|Width and height mm|Set the finished design dimensions in millimetres.
ارتفاع الحرف مم|يضبط ارتفاع الحروف بالنسبة للمقاس النهائي.|Letter height mm|Sets letter height relative to the finished size.
سُمك الخط ×|يزيد أو يقلل سُمك مسارات الحروف.|Stroke thickness|Increases or decreases the thickness of the letter strokes.
تباعد الحروف والسطور|يضبط المسافات الأفقية والرأسية بين النصوص.|Letter and line spacing|Adjusts horizontal and vertical spacing.
الإطار والزخرفة|اختار شكل الإطار أو الزخرفة المحيطة بالتصميم.|Frame and decoration|Choose a frame or decorative border around the design.
مليان أو حدود للقص|مليان للطباعة أو الحفر؛ الحدود لإظهار مسارات القص.|Filled or cut outlines|Filled artwork is for printing or engraving; outlines show cutting paths.
نزّل SVG وPDF وPNG|اختار الصيغة حسب الاستخدام: تعديل متجهي أو طباعة أو صورة.|Export SVG, PDF, or PNG|Choose a format for vector editing, printing, or raster image use.`,
'محرر النصوص':`
مساحة الكتابة|اكتب النص أو الصقه هنا، والتنسيق يطبق على التحديد أو الكتابة التالية.|Text area|Type or paste text here; formatting applies to the selection or subsequent typing.
عريض ومايل وتحته خط|يغير شكل النص المحدد إلى غامق أو مائل أو تحته خط.|Bold, italic, underline|Applies bold, italic, or underline to selected text.
قائمة نقطية أو مرقمة|ينشئ قائمة من النقاط أو الأرقام.|Bulleted or numbered list|Creates a bulleted or numbered list.
يمين ووسط وشمال|يضبط محاذاة الفقرة.|Right, centre, left|Sets paragraph alignment.
دوّر على وبدّلها بـ|يبحث عن نص ويستبدله بالنص الجديد.|Find and replace|Finds text and replaces it with the new text.
حفظ تلقائي|يحفظ النص على الجهاز داخل المتصفح تلقائيًا.|Autosave|Automatically saves the text locally in the browser.
تنزيل TXT وHTML|يصدّر النص كملف نص عادي أو صفحة HTML.|Export TXT and HTML|Exports the text as plain text or an HTML document.`,
'عكس الكتابة':`
النص|اكتب أو الصق النص المراد عكسه.|Text|Type or paste the text you want to reverse.
طريقة العكس|اختار عكس الكل أو الحروف أو الكلمات أو السطور حسب النتيجة المطلوبة.|Reverse mode|Reverse the whole text, letters, words, or lines.
مراية يمين وشمال|ينشئ نسخة معكوسة أفقيًا لاستخدامها في النقل أو الطباعة.|Mirror horizontally|Creates a horizontally mirrored version for transfer or printing.
المعاينة|راجع اتجاه النص قبل النسخ أو التصدير.|Preview|Check the text direction before copying or exporting.
نسخ|ينسخ الناتج المعكوس للحافظة.|Copy|Copies the reversed result to the clipboard.
تنزيل|يحفظ الناتج كملف أو صورة حسب خيار الإخراج.|Download|Saves the result using the selected output format.`,
'المفكرة':`
+ ملاحظة|ينشئ بطاقة ملاحظة جديدة.|Add note|Creates a new note card.
العنوان|اكتب عنوانًا يسهل تمييز الملاحظة به.|Title|Enter a title to identify the note.
محتوى الملاحظة|اكتب التفاصيل؛ الحفظ يتم تلقائيًا على الجهاز.|Note content|Enter details; the note is saved automatically on this device.
دوّر في الملاحظات|يبحث داخل عناوين ومحتويات الملاحظات.|Search notes|Searches note titles and contents.
نسخة احتياطية|ينزّل ملفًا لاسترجاع الملاحظات لاحقًا.|Backup|Downloads a file for restoring notes later.
استرجاع|يفتح نسخة احتياطية سابقة ويستعيد الملاحظات الموجودة فيها.|Restore|Loads a previous backup and restores its notes.`,
'مكتبتي':`
العنوان والمؤلف والناشر والسنة|بيانات تعريف الكتاب أو المستند.|Title, author, publisher, year|Bibliographic details for the book or document.
ISBN|اكتب رقم ISBN؛ الأداة تفحص رقم التحقق عند الحفظ.|ISBN|Enter the ISBN; the check digit is validated when saving.
وسوم|اكتب كلمات تفصل بينها فواصل لتسهيل البحث والتصفية.|Tags|Enter comma-separated keywords for searching and filtering.
ملاحظات|سجّل معلومات عن التجليد أو مكان حفظ الكتاب.|Notes|Record binding details or where the book is stored.
ملف مرفق|ارفق ملفًا بالعنصر المحفوظ في المكتبة.|Attachment|Attach a file to the library item.
إضافة وحفظ التعديل|يحفظ عنصرًا جديدًا أو التغييرات على العنصر الحالي.|Add and save changes|Saves a new item or changes to the current item.
ابحث|يبحث بالعنوان أو المؤلف أو ISBN أو الوسوم.|Search|Searches by title, author, ISBN, or tags.
ابعته لتجهيز الصفحات|يرسل ملف PDF المرفق إلى أداة تجهيز الصفحات.|Send to page setup|Sends the attached PDF to Page setup.
نسخة احتياطية zip واسترجاع|ينزّل نسخة من المكتبة أو يستعيد نسخة سابقة.|ZIP backup and restore|Downloads a library backup or restores an earlier one.`,
'دليل الطابعات والخامات':`
اختار الطابعة|يعرض مواصفات الورق والمقاسات المدعومة للطابعة المحددة.|Choose printer|Shows supported paper sizes and media specifications for the selected printer.
مواصفات الورق|راجع حدود الوزن والمقاس وفتحة التغذية؛ تختلف حسب الطراز.|Paper specifications|Check weight, size, and feed-path limits; these vary by model.
وزن ورقك جم|اكتب وزن الورق بالمتر المربع لمقارنته بالمدى المذكور.|Your paper weight gsm|Enter the paper's grams per square metre to compare with the listed range.
ضيف طابعتك|افتح النموذج لإضافة طابعة غير موجودة بالقائمة.|Add your printer|Opens the form to add a printer not listed.
الاسم وأكبر مقاس وأقل جم وأكبر جم|اكتب بيانات الطابعة كما وردت في مصدرها.|Name, max size, min and max gsm|Enter printer details as stated by its source.
وشّين|حدد هل الطباعة التلقائية على الوجهين مدعومة.|Duplex|Indicate whether automatic two-sided printing is supported.
المصدر|الرابط أو صفحة كتيب الطابعة؛ مطلوب لتوثيق المواصفات.|Source|Enter a URL or manual page; a source is required to document specifications.
احفظ طابعاتي وافتح ملف طابعات|يصدّر بيانات الطابعات المضافة أو يستوردها.|Save and open printer file|Exports custom printer data or imports it.`,
'قاموس المشاكل':`
إيه المشكلة؟|اكتب وصف العيب أو كلمة قريبة منه للبحث.|What is the problem?|Enter the defect or a related search term.
نتائج البحث|تعرض المشكلة وأسبابها والحل المقترح والوقاية.|Search results|Shows the problem, likely causes, suggested remedy, and prevention.
الكلمات البديلة|جرّب مرادفًا أو مصطلحًا إنجليزيًا لو لم تظهر نتيجة.|Alternate terms|Try a synonym or English term if no result appears.`,
'استوديو الصور':`
اختيار الصور|حمّل الصور التي تريد تعديلها أو تحويلها.|Choose images|Load the images you want to edit or convert.
نوع الإخراج|حدد صيغة الصورة المطلوبة حسب الاستخدام.|Output format|Choose the image format required for your use.
المقاس والجودة|يضبط أبعاد الناتج وجودته عندما تكون الخيارات متاحة.|Size and quality|Sets output dimensions and quality where available.
المعاينة|راجع الصورة الناتجة قبل تنزيلها.|Preview|Check the resulting image before downloading.
تنزيل|يحفظ الصورة أو مجموعة النتائج على جهازك.|Download|Saves the image or batch results to your device.`,
'مقاس الصورة بالظبط':`
الصورة|حمّل الصورة المراد ضبط أبعادها.|Image|Load the image whose dimensions you want to set.
العرض والطول|اكتب المقاس المطلوب وحدد الوحدة إن كانت متاحة.|Width and height|Enter the required dimensions and choose the available unit.
حافظ على النسبة|يحافظ على تناسب العرض والطول لتجنب تشويه الصورة.|Keep aspect ratio|Preserves width-to-height proportions to avoid distortion.
المعاينة|تأكد من الأبعاد والقص قبل التنزيل.|Preview|Check dimensions and cropping before downloading.
تنزيل|يحفظ الصورة بالمقاس الناتج.|Download|Saves the resized image.`,
'أدوات PDF':`
اختيار العملية|اختار دمج أو تقسيم أو تدوير أو علامة مائية أو بيانات الملف حسب المطلوب.|Choose operation|Select merge, split, rotate, watermark, or metadata operations as needed.
إضافة ملفات|حمّل ملف PDF أو أكثر حسب العملية المختارة.|Add files|Load one or more PDF files as required by the operation.
إعدادات العملية|اضبط الصفحات أو الزاوية أو النص أو الخيارات الخاصة بالعملية.|Operation settings|Set page ranges, rotation angle, watermark text, or operation-specific options.
تنفيذ وتنزيل|شغّل العملية ثم نزّل ملف PDF الناتج.|Process and download|Run the operation and download the resulting PDF.`,
'استخراج النص و OCR':`
افتح PDF أو صورة|حمّل الملف الممسوح أو الصورة التي تريد قراءة النص منها.|Open PDF or image|Load the scanned PDF or image you want to extract text from.
لغة OCR|اختار لغة النص لتحسين التعرف على الحروف.|OCR language|Choose the text language to improve recognition.
استخراج النص|يشغّل التعرف على النص؛ النتيجة تحتاج مراجعة وتصحيحًا.|Extract text|Runs text recognition; the result needs proofreading.
نسخ أو تنزيل|انسخ النص المستخرج أو احفظه في ملف.|Copy or download|Copy the extracted text or save it to a file.`,
'النص وWord':`
النص|اكتب أو الصق النص المراد تحويله.|Text|Type or paste the text to convert.
ملف Word|اختار ملف DOCX لقراءة محتواه أو تحويله.|Word file|Choose a DOCX file to read or convert.
اتجاه النص|حدد اتجاه الكتابة المناسب للعربية أو الإنجليزية.|Text direction|Set the appropriate direction for Arabic or English text.
تحويل وتنزيل|ينفذ التحويل وينزّل الملف الناتج.|Convert and download|Runs the conversion and downloads the result.`,
'تحويل النص لـ PDF':`
النص|الصق أو اكتب المحتوى المراد وضعه في PDF.|Text|Paste or type the content to place in the PDF.
حجم الورق|اختار مقاس صفحة ملف PDF.|Paper size|Choose the PDF page size.
اتجاه الصفحة|حدد طولي أو عرضي.|Page orientation|Choose portrait or landscape.
الهوامش|حدد الفراغ حول النص داخل الصفحة.|Margins|Set the space around the text on the page.
تنزيل PDF|ينشئ ملف PDF من النص والإعدادات الحالية.|Download PDF|Creates a PDF from the text and current settings.`,
'ركن الطابعة والمقاسات':`
اختيار الطابعة|اختار طابعتك لعرض المقاسات والهوامش المناسبة.|Choose printer|Select your printer to see suitable sizes and margins.
مقاس الورق|اختار المقاس الموجود فعليًا في درج الطابعة.|Paper size|Choose the size physically loaded in the printer tray.
هوامش الطابعة|راجع المساحات التي لا تطبعها الطابعة من الأطراف.|Printer margins|Review the non-printable edge areas.
حفظ الإعدادات|يحفظ اختيارات الطابعة والمقاسات على الجهاز.|Save settings|Saves printer and size settings locally.`,
'ورق مسطر':`
نوع القالب|اختار مسطر أو مربعات أو نقط أو نوع الورق المطلوب.|Template type|Choose ruled, grid, dot, or another paper style.
المقاس والاتجاه|حدد مقاس الورقة واتجاهها.|Size and orientation|Set the paper size and orientation.
الهامش|يضبط الفراغ حول مساحة الكتابة.|Margin|Sets the space around the writing area.
تنزيل PDF|ينشئ ورقًا قابلًا للطباعة حسب الاختيارات.|Download PDF|Creates printable paper using the selected settings.`,
'كل أدوات PDF':`
قائمة الأدوات|اختار أداة PDF المطلوبة لفتح إعداداتها.|Tool list|Choose the PDF tool you need to open its settings.
إضافة ملفات|حمّل ملف PDF أو أكثر حسب العملية المختارة.|Add files|Load one or more PDF files as required by the operation.`,
'محرر الصور':`
ضيف صور|يضيف صورًا إلى مساحة العمل كطبقات مستقلة.|Add images|Adds images to the workspace as separate layers.
+ كلام|ينشئ طبقة كتابة جديدة.|Add text|Creates a new text layer.
+ طبقة رسم|ينشئ طبقة للرسم بالفرشة والممحاة.|Add drawing layer|Creates a layer for brush and eraser drawing.
العرض والطول واللف|يغير أبعاد الطبقة وزاويتها.|Width, height, and rotation|Changes the layer dimensions and angle.
الشفافية|يحدد مدى ظهور الطبقة.|Opacity|Sets how visible the layer is.
ظاهرة ومخفية|يظهر الطبقة أو يخفيها من الناتج.|Visible and hidden|Shows or hides the layer in the output.
فوق وتحت|يغير ترتيب الطبقة بالنسبة لباقي الطبقات.|Above and below|Changes the layer order relative to other layers.
كرّر وامسح|ينشئ نسخة من الطبقة أو يحذفها.|Duplicate and delete|Duplicates or removes the layer.
تراجع|يرجع آخر تعديل في مساحة الرسم.|Undo|Reverses the last drawing edit.
PNG وJPG|ينزّل الصورة النهائية بصيغة PNG أو JPG.|PNG and JPG|Downloads the final image as PNG or JPG.`,
'مشاريعي':`
قائمة المشاريع|تعرض المشاريع المحفوظة محليًا على هذا الجهاز.|Project list|Shows projects saved locally on this device.
فتح المشروع|يرجع المشروع وإعداداته لمساحة العمل.|Open project|Restores the project and its settings to the workspace.
حذف المشروع|يمسح النسخة المحفوظة من الجهاز بعد التأكيد.|Delete project|Removes the saved local copy after confirmation.`,
'التخزين والنسخ الاحتياطي':`
تنزيل نسخة احتياطية|ينشئ ملفًا يحتوي البيانات والإعدادات التي تدعمها النسخة الاحتياطية.|Download backup|Creates a backup file containing the data and settings supported by the backup.
استرجاع نسخة|يقرأ ملف النسخة الاحتياطية ويستعيد محتوياته المتاحة.|Restore backup|Reads a backup file and restores its supported contents.
مكتبتي|مكتبتي لها نسخة احتياطية مستقلة من داخل أداة المكتبة.|My library|My library has its own backup inside the Library tool.`

});

for(const k in C)C[k]=C[k].trim().split('\n').map(l=>l.split('|'));
const SEL={'تجهيز الصفحات':'#go','استوديو الغلاف':'#cdl','البوكليت والملازم':'#f-book'};
const $=(t,p,o={})=>p.appendChild(Object.assign(document.createElement(t),o));
const en=()=>document.documentElement.dir=='ltr';
const go=n=>{if(window.bacOpen?.(n))return;const names=[n,window.trx?.(n)];for(const r of [...document.querySelectorAll('#rail button:not(#helpbtn)')].slice(1)){r.click();const b=[...document.querySelectorAll('#ctx button')].find(x=>names.includes(x.textContent));if(b)return b.click()}};
const init=()=>{const rail=document.getElementById('rail');if(!rail)return setTimeout(init,100);
const d=$('dialog',document.body,{id:'help'});d.style.cssText='max-width:680px;width:92vw;max-height:85vh;overflow:auto';
const show=()=>{const e=en()?1:0;d.textContent='';let cur;d.dir=e?'ltr':'rtl';
$('button',d,{textContent:e?'Close':'اقفل',onclick:()=>d.close()});$('h2',d,{textContent:e?'What do you want to do?':'عايز أعمل إيه؟'});
$('a',d,{textContent:e?'Download the guide (PDF)':'نزّل الكتيب (PDF)',href:'guide.pdf',download:'BoundAndCarved-guide.pdf'});
for(const g of H){$('h3',d,{textContent:g[e]});for(const t of g[2]){const x=$('details',d);$('summary',x,{textContent:t[e?3:1]});$('p',x,{textContent:t[e?4:2]});$('button',x,{textContent:e?'Open the tool':'افتح الأداة',onclick:()=>{d.close();go(t[0])}});
const c=C[t[0]];if(c){$('h4',x,{textContent:e?'Every button and field':'كل زرار وخانة'});for(const r of c){const q=$('p',x);$('b',q,{textContent:r[e*2]+': '});q.append(r[e*2+1])}
if(document.querySelector(SEL[t[0]])?.getClientRects().length){x.open=true;cur=x}}}}
d.showModal();cur?.scrollIntoView()};
const b=$('button',rail,{id:'helpbtn',onclick:show});const label=()=>{const v=en()?'Help':'مساعدة';if(b.textContent!=v)b.textContent=v};label();
new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['dir']});};init();
})();
