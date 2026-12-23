export let version='2.0.0';export const title='越南外资制造企业中文岗位技能需求研究'
export const T=(s,cn=true)=>String(s??'').split('|')[cn?1:0]??String(s??'').split('|')[0]
export const jobs='Quản lý sản xuất|生产管理/Kiểm soát chất lượng|质量管理/Thu mua|采购/Logistics và kho|物流仓储/Chuỗi cung ứng|供应链/Kinh doanh|销售/Hành chính, nhân sự|行政人事/Điều phối, phiên dịch Trung–Việt|中越协调与翻译/Khác|其他'.split('/')
const industry='Điện tử|电子电气/Cơ khí, ô tô|机械与汽车/Dệt may, da giày|纺织与鞋类/Gỗ, nội thất|木材与家具/Thực phẩm|食品加工/Nhựa, vật liệu|塑料与材料/Ngành sản xuất khác|其他制造业'
const salary='Dưới 8 triệu|低于800万/8 đến dưới 12 triệu|800万至不足1200万/12 đến dưới 16 triệu|1200万至不足1600万/16 đến dưới 20 triệu|1600万至不足2000万/20 đến dưới 25 triệu|2000万至不足2500万/Từ 25 triệu|2500万及以上/Chưa xác định|未确定/Không muốn cung cấp|不便透露'
const gate={reject:[1]},yes='Có|是/Không|否',opt={optional:true},free={...opt,type:'text'},multi=(limit=3,...exclusive)=>({type:'multi',limit,exclusive})
const q=(id,label,o='',x={})=>({id,label,o:!o?[]:Array.isArray(o)?o:o.split('/'),...x})
const group=(section,goal,qs)=>qs.map(item=>({...item,section,goal}))
const base=group('Tham gia nghiên cứu|参与条件','确认自愿参与及年龄条件',[
 q('consent','Bạn đã đọc thông tin nghiên cứu và tự nguyện tham gia?|您已阅读研究说明并自愿参加吗？','Đồng ý tham gia|同意参与/Tôi không tham gia|不同意',gate),
 q('adult','Bạn đã đủ 18 tuổi chưa?|您是否已满18岁？',yes,gate)])
export const topics={L:'Tiếng Trung tại nơi làm việc|岗位中文能力',P:'Nghiệp vụ sản xuất|制造业业务能力',D:'Công cụ số|数字化办公能力',C:'Phối hợp công việc|综合职业能力'}
export const tasks=[
['L1','听力','Nghe và xác định thời hạn quản lý giao bằng tiếng Trung.|听懂主管用中文交代的任务期限。'],
['L2','口头汇报','Báo cáo tiến độ một đơn hàng bằng tiếng Trung trong cuộc họp.|在会议上用中文汇报订单进度。'],
['L3','文件阅读','Đọc hướng dẫn bằng tiếng Trung để xác định bước thao tác tiếp theo.|阅读中文作业指导书，确定下一步操作。'],
['L4','书面记录','Ghi lại nội dung bàn giao ca bằng tiếng Trung.|用中文填写交接班记录。'],
['L5','商务沟通','Thương lượng lại ngày giao hàng bằng tiếng Trung khi nguyên liệu đến muộn.|原料延迟到货时，用中文协商新的交货日期。'],
['L6','专业词汇','Hiểu thuật ngữ chỉ lỗi sản phẩm trong báo cáo tiếng Trung.|理解中文质量报告中描述产品缺陷的术语。'],
['L7','商务邮件','Viết email tiếng Trung xác nhận thay đổi số lượng đặt hàng.|用中文撰写确认订单数量变更的邮件。'],
['L8','中越传达','Truyền đạt bằng tiếng Việt chỉ dẫn tiếng Trung về thay đổi quy cách sản phẩm.|用越南语转达中文通知中产品规格的变更要求。'],
['P1','生产流程','Dựa vào sơ đồ quy trình để xác định công đoạn tiếp theo của một lô hàng.|根据流程图判断一批产品的下一道工序。'],
['P2','质量管理','Dựa vào tiêu chuẩn kiểm tra để ghi nhận loại lỗi của sản phẩm.|根据检验标准记录产品缺陷类别。'],
['P3','物流单据','Tìm chênh lệch số lượng giữa phiếu đóng gói và đơn hàng.|核对装箱单与订单，找出数量差异。'],
['P4','供应链','Dựa vào lịch giao nguyên liệu để nhận ra đơn hàng có nguy cơ trễ.|根据物料到货计划识别有延期风险的订单。'],
['D1','Excel统计','Dùng Excel để tính tổng số lượng theo mã sản phẩm từ nhiều dòng dữ liệu.|用Excel按产品编号汇总多行数据中的数量。'],
['D2','办公文档','Điền báo cáo sự cố theo mẫu Word của công ty.|使用公司的Word模板填写异常报告。'],
['D3','ERP操作','Tra cứu tình trạng đơn hàng trong hệ thống quản lý doanh nghiệp (ERP).|在企业资源计划系统（ERP）中查询订单状态。'],
['C1','业务确认','Xác nhận lại yêu cầu với khách khi thông tin trên đơn hàng chưa rõ.|订单信息不明确时向客户核实要求。'],
['C2','跨部门协调','Phối hợp với kho và sản xuất để xác nhận thời điểm có hàng.|协调仓库与生产部门，确认备货完成时间。'],
['C3','问题处理','Đề xuất cách xử lý khi số lượng hàng nhận thiếu so với đơn đặt.|收货数量少于订单数量时提出处理方案。'],
['C4','团队协作','Bàn giao phần việc chưa xong để đồng nghiệp có thể tiếp tục.|交接未完成的工作，让同事能够继续处理。'],
['C5','跨文化沟通','Làm rõ một hiểu nhầm do cách diễn đạt khác nhau giữa đồng nghiệp Việt và Trung.|澄清中越同事因表达习惯不同而产生的误解。']]
export const brief={self:'Hiện tại bạn có thể làm việc sau ở mức nào?|目前您能在何种程度上完成下列任务？',req:'Sau tháng đầu, người mới cần làm được đến mức nào?|入职一个月后，新人至少应达到什么水平？',imp:'Nhiệm vụ này quan trọng đến đâu với vị trí đã chọn?|这项任务对该岗位有多重要？'}
const skills=student=>tasks.flatMap(([id,name,label])=>{
 const opts=[student?'Chưa thực hiện được|尚不能完成':'Chưa cần thực hiện được|暂不要求能完成','Cần hướng dẫn từng bước|需逐步指导','Cần hỗ trợ ở một số bước|部分步骤需协助','Tự làm trong tình huống thông thường|能独立完成常规任务','Tự xử lý cả tình huống phát sinh|能独立处理异常情况',...student?[]:['Vị trí không yêu cầu|岗位不涉及'],'Chưa thể đánh giá|无法判断']
 const out=group(topics[id[0]],student?'学生任务能力自评':'岗位入职任务要求',[q(id,label,opts,{name,scale:student?'self':'req'})])
 if(!student)out.push({...out[0],id:'I'+id,goal:'企业评价任务重要性',scale:'imp',parent:id,o:'Hầu như không quan trọng|几乎不重要/Ít quan trọng|不太重要/Quan trọng vừa phải|一般/Khá quan trọng|比较重要/Rất quan trọng|非常重要/Không rõ|无法判断'.split('/')})
 return out
})
const train=group('Nhu cầu đào tạo|培训需求','确定课程与实践培养重点',[
 q('training','Nên ưu tiên dạy những kỹ năng nào ở đại học?|高校应优先培养哪些技能？','Họp bằng tiếng Trung|中文会议沟通/Email thương mại|商务邮件写作/Từ vựng kỹ thuật|专业术语/Phiên dịch tại xưởng|车间口译/Chứng từ và đơn hàng|单据与订单/Quy trình sản xuất|生产流程/Quản lý chất lượng|质量管理/Excel và phân tích dữ liệu|Excel与数据分析/Phần mềm ERP|企业资源计划系统/Phối hợp giữa các bộ phận|跨部门协作/Giao tiếp liên văn hóa|跨文化沟通/Khác|其他/Chưa xác định|暂不确定',multi(3,12)),
 q('methods','Bạn ưu tiên hình thức đào tạo nào?|您倾向哪些培养方式？','Mô phỏng công việc|岗位模拟/Thực tập tại doanh nghiệp|企业实习/Dự án với doanh nghiệp|校企项目/Học qua tình huống|案例教学/Chuyên gia hướng dẫn|企业导师指导/Khác|其他',multi(2)),
 q('note','Bạn đề xuất cho sinh viên thực hành thêm công việc cụ thể nào?|您建议学生在校期间增加哪些具体工作练习？','',free)])
const student=[...base,...group('Thông tin học tập|学生背景','确认学生范围并按学习背景分组',[
 q('nationality','Bạn có quốc tịch Việt Nam không?|您是否为越南籍？',yes,gate),
 q('year','Bạn hiện đang học đại học năm mấy?|您目前就读本科几年级？','Năm 1|大一/Năm 2|大二/Năm 3|大三/Năm 4|大四/Năm 5 trở lên|大五及以上/Hiện không phải sinh viên đại học|目前非本科在读',{reject:[5]}),
 q('major','Bạn đang học ngành nào?|您的专业是什么？','Ngôn ngữ Trung Quốc|汉语言/Tiếng Trung thương mại|商务汉语/Sư phạm tiếng Trung|中文教育/Ngành khác có học tiếng Trung|其他含中文课程的专业/Ngành khác và học tiếng Trung ngoài trường|其他专业，校外学习中文/Hiện không học tiếng Trung|目前未学习中文',{reject:[5]}),
 q('age','Bạn thuộc nhóm tuổi nào?|您的年龄段是？','18–20|18–20岁/21–23|21–23岁/24–26|24–26岁/27–30|27–30岁/Từ 31 trở lên|31岁及以上/Không muốn trả lời|不愿透露',opt),
 q('gender','Giới tính của bạn?|您的性别是？','Nam|男/Nữ|女/Khác|其他/Không muốn trả lời|不愿透露',opt),
 q('university','Bạn đang học tại trường đại học nào?|您就读于哪所大学？','',free),
 q('location','Bạn đang học chủ yếu ở đâu?|您的主要学习地点是？','Việt Nam|越南/Trung Quốc|中国/Nhật Bản|日本/Nơi khác|其他地区')]),
 ...group('Học tiếng Trung|中文学习背景','分析中文学习及实践经历',[
 q('hsk','Cấp HSK cao nhất bạn đã thi đạt?|您已通过的最高HSK等级是？','Chưa thi|未参加过考试/Đã thi, chưa đạt|参加过但未通过/HSK 1/HSK 2/HSK 3/HSK 4/HSK 5/HSK 6/HSK 7–9'),
 q('years','Bạn đã học tiếng Trung bao lâu?|您学习中文多长时间了？','Dưới 1 năm|不足1年/1 đến dưới 3 năm|1年至不足3年/3 đến dưới 5 năm|3年至不足5年/Từ 5 năm|5年及以上'),
 q('frequency','Trong 7 ngày qua, bạn dùng tiếng Trung ngoài lớp học bao nhiêu ngày?|过去7天，您有几天在课堂以外使用中文？','0|0天/1–2|1–2天/3–4|3–4天/5–6|5–6天/7|7天'),
 q('environment','Trong học kỳ này, bạn chủ yếu luyện tiếng Trung ở đâu?|本学期您主要在哪种环境练习中文？','Lớp học|课堂/Tự học|自主学习/Bạn bè, gia đình|亲友交流/Nơi thực tập hoặc làm việc|实习或工作场所/Cộng đồng trực tuyến|网络社群/Khác|其他'),
 q('experience','Bạn đã từng dùng tiếng Trung trong những công việc nào?|您曾在哪些工作中使用中文？','Thực tập|实习/Làm thêm|兼职/Toàn thời gian|全职工作/Chưa từng|未曾使用',multi(3,3)),
 q('intern','Bạn đã từng thực tập tại doanh nghiệp sản xuất chưa?|您是否有制造企业实习经历？','Chưa|没有/Có, không dùng tiếng Trung|有，未使用中文/Có, có dùng tiếng Trung|有，使用中文')]),
 ...skills(true),...group('Sẵn sàng đi làm|就业准备','描述求职准备与实际经历',[
 q('interview','Bạn tự tin đến đâu khi phỏng vấn việc làm bằng tiếng Trung?|您对参加中文求职面试有多大信心？','Hoàn toàn chưa tự tin|完全没有信心/Ít tự tin|不太有信心/Mức vừa|一般/Khá tự tin|较有信心/Rất tự tin|非常有信心/Chưa thể đánh giá|无法判断'),
 q('cv','Bạn đã chuẩn bị CV tiếng Trung đến bước nào?|您的中文简历准备到了哪一步？','Chưa bắt đầu|尚未开始/Đang viết|正在撰写/Đã hoàn thành|已完成/Đã dùng để ứng tuyển|已用于求职'),
 q('factory','Bạn đã tìm hiểu công việc tại doanh nghiệp sản xuất bằng những cách nào?|您通过哪些方式了解制造企业的工作？','Đọc tin tuyển dụng|阅读招聘信息/Tham quan nhà máy|参观工厂/Trao đổi với nhân viên|与员工交流/Mô phỏng ở trường|校内模拟/Thực tập hoặc làm việc|实习或工作/Chưa tìm hiểu|未了解',multi(5,5)),
 q('readiness','Bạn sẵn sàng đến đâu để nhận công việc dùng tiếng Trung tại doanh nghiệp sản xuất có vốn Trung Quốc ở Việt Nam?|您认为自己进入越南中资制造企业从事中文岗位的准备程度如何？','Hoàn toàn chưa sẵn sàng|完全未准备/Chưa sẵn sàng|准备不足/Mức trung bình|一般/Khá sẵn sàng|比较充分/Rất sẵn sàng|非常充分/Chưa thể đánh giá|无法判断')]),
 ...group('Định hướng nghề nghiệp|就业意向','对照就业意向、招聘岗位及薪酬区间',[
 q('willing','Bạn có cân nhắc làm việc tại doanh nghiệp sản xuất có vốn nước ngoài ở Việt Nam không?|您是否考虑在越南外资制造企业工作？',yes+'/Chưa quyết định|尚未决定'),
 q('industry','Bạn muốn làm việc trong ngành nào sau khi tốt nghiệp?|您毕业后希望进入哪些行业？',industry+'/Ngoài sản xuất|非制造业/Chưa xác định|未确定',multi(3,8)),
 q('job','Nếu chọn một vị trí dùng tiếng Trung, bạn ưu tiên vị trí nào nhất?|若选择一个中文岗位，您首选哪一类？',[...jobs,'Chưa xác định|未确定']),
 q('salary','Mức lương khởi điểm bạn kỳ vọng tại Việt Nam mỗi tháng trước thuế, chưa tính thưởng và tăng ca (VND)?|您期望在越南的每月起薪是多少（税前，不含奖金和加班费，越南盾）？',salary,opt),
 q('workplace','Bạn ưu tiên làm việc ở đâu?|您首选的工作地区是哪里？','Miền Bắc Việt Nam|越南北部/Miền Trung Việt Nam|越南中部/Miền Nam Việt Nam|越南南部/Ngoài Việt Nam|越南境外/Chưa xác định|未确定')]),...train]
const enterprise=[...base,...group('Điều kiện tham gia|参与条件','确认企业范围与代表资格',[
 q('fdi','Doanh nghiệp bạn đại diện có vốn đầu tư nước ngoài và hoạt động sản xuất tại Việt Nam không?|您所代表的企业是否为在越南从事制造业务的外资企业？',yes+'/Không xác định|无法确认',{reject:[1,2]}),
 q('role','Vai trò của bạn đối với vị trí sử dụng tiếng Trung được khảo sát là gì?|您在此次评价的中文岗位招聘或管理中担任何种角色？','Trực tiếp tuyển dụng|直接负责招聘/Trực tiếp quản lý vị trí này|直接管理该岗位/Phụ trách cả hai|同时负责招聘与管理/Không tham gia tuyển hoặc quản lý|未直接参与招聘或管理',{reject:[3]}),
 q('recent','Trong 12 tháng qua, bạn có trực tiếp tuyển hoặc quản lý vị trí cần tiếng Trung tại Việt Nam không?|过去12个月，您是否在越南直接招聘或管理过需要使用中文的岗位？',yes,gate)]),
 ...group('Hồ sơ doanh nghiệp|企业概况','按行业、地区、规模及投资背景描述样本',[
 q('company','Tên doanh nghiệp, nếu được phép cung cấp?|如获授权，可填写企业名称。','',free),
 q('industry','Doanh nghiệp chủ yếu sản xuất mặt hàng nào?|企业主要所属制造行业是什么？',industry),
 q('city','Vị trí này làm việc tại tỉnh hoặc thành phố nào ở Việt Nam?|该岗位工作地点位于越南哪个省或直辖市？','',free),
 q('size','Quy mô nhân sự tại cơ sở này?|该生产基地的员工人数约为多少？','Dưới 50|不足50人/50–199|50–199人/200–499|200–499人/500–999|500–999人/Từ 1.000|1000人及以上/Không rõ|不清楚'),
 q('origin','Nguồn vốn nước ngoài chính của doanh nghiệp đến từ đâu?|企业主要外资来源地是哪里？','Trung Quốc đại lục|中国大陆/Đài Loan|中国台湾/Hồng Kông|中国香港/Nhật Bản|日本/Hàn Quốc|韩国/Singapore|新加坡/Khác|其他/Nhiều nguồn|多个来源/Không rõ hoặc không tiện cung cấp|不清楚或不便透露'),
 q('activity','Hoạt động chính tại cơ sở này là gì?|该基地的主要业务是什么？','Sản xuất linh kiện|零部件制造/Lắp ráp|组装/Gia công|加工/Sản xuất thành phẩm|成品制造/Khác|其他')]),
 ...group('Vị trí được đánh giá|招聘岗位','识别招聘岗位、任务、用人规模与准入标准',[
 q('job','Chọn một vị trí cần tiếng Trung mà bạn hiểu rõ nhất. Các câu sau chỉ xét vị trí này.|请选择您最熟悉的一个中文岗位，后续问题只针对该岗位。',jobs),
 q('position','Tên chức danh cụ thể được sử dụng khi tuyển dụng?|招聘时使用的具体岗位名称是什么？','',{type:'text'}),
 q('department','Vị trí này thuộc bộ phận nào?|该岗位属于哪个部门？','Sản xuất|生产/Chất lượng|质量/Thu mua|采购/Logistics và cung ứng|物流与供应链/Bán hàng|销售/Hành chính, nhân sự|行政人事/Kỹ thuật|技术/Khác|其他'),
 q('responsibility','Nhiệm vụ chính của vị trí này là gì?|该岗位的主要职责有哪些？','Điều phối sản xuất|生产协调/Kiểm tra chất lượng|质量检验/Quản lý đơn hàng|订单管理/Làm việc với nhà cung cấp|供应商沟通/Điều phối giao nhận|物流协调/Phiên dịch|口译/Soạn tài liệu|文书处理/Kinh doanh|销售/Hành chính|行政事务/Khác|其他',multi()),
 q('recruit','Trong 12 tháng qua, cơ sở đã tuyển vị trí này bao nhiêu đợt?|过去12个月，该基地为该岗位开展了几次招聘？','Không tuyển|未招聘/1 đợt|1次/2–3 đợt|2–3次/4 đợt trở lên|4次及以上/Tuyển liên tục|持续招聘/Không rõ|不清楚'),
 q('vacancies','Tổng số người cần tuyển cho vị trí này trong 12 tháng qua?|过去12个月该岗位计划招聘的总人数为多少？','0|0人/1–2|1–2人/3–5|3–5人/6–10|6–10人/11–20|11–20人/Trên 20|20人以上/Không rõ|不清楚'),
 q('edu','Trình độ học vấn tối thiểu?|最低学历要求是什么？','Không yêu cầu|无要求/THPT|高中/Trung cấp|中专/Cao đẳng|大专/Đại học|本科/Sau đại học|研究生及以上/Không rõ|不清楚'),
 q('experience','Kinh nghiệm tối thiểu khi tuyển?|最低相关工作经验要求是什么？','Không yêu cầu|无要求/Dưới 1 năm|不足1年/1 đến dưới 2 năm|1年至不足2年/2 đến dưới 3 năm|2年至不足3年/Từ 3 năm|3年及以上/Không rõ|不清楚'),
 q('proficiency','Tiếng Trung cần đạt tới mức nào khi nhận việc?|入职时所需的中文综合水平是？','Trao đổi đơn giản|简单交流/Trao đổi công việc hàng ngày|日常工作交流/Tự xử lý nghiệp vụ bằng tiếng Trung|独立用中文处理业务/Đàm phán chuyên sâu|专业谈判/Không quy định|未明确/Không rõ|不清楚'),
 q('hsk','Tiêu chuẩn chứng chỉ HSK của vị trí này?|该岗位对HSK证书有何要求？','Không yêu cầu|不要求/Ưu tiên, không bắt buộc|优先但非必需/Tối thiểu HSK 1–3|最低要求为HSK 1至3级之一/Tối thiểu HSK 4|最低HSK 4级/Tối thiểu HSK 5|最低HSK 5级/Tối thiểu HSK 6|最低HSK 6级/Tối thiểu HSK 7 trở lên|最低HSK 7级及以上/Không rõ|不清楚'),
 q('criteria','Tiêu chí ưu tiên khi tuyển vị trí này?|招聘该岗位时优先考虑哪些条件？','Bằng cấp|学历/Chứng chỉ ngoại ngữ|语言证书/Kinh nghiệm làm việc|工作经验/Thực tập|实习经历/Kỹ năng kỹ thuật|专业技术/Kỹ năng mềm|通用职业能力/Giao tiếp tiếng Trung thực tế|中文实际沟通能力/Khác|其他/Không rõ|不清楚',multi(3,8)),
 q('salary','Lương khởi điểm trước thuế mỗi tháng, chưa tính thưởng và tăng ca (VND)?|该岗位每月起薪（税前，不含奖金和加班费，越南盾）约为多少？',salary,opt)]),
 ...skills(false),...group('Tuyển dụng|招聘困难','识别招聘困难',[
 q('difficult','Trong 12 tháng qua, bạn gặp khó khăn nào khi tuyển vị trí này?|过去12个月，招聘该岗位遇到了哪些困难？','Ít ứng viên biết tiếng Trung|中文人才不足/Thiếu từ vựng chuyên ngành|专业词汇不足/Giao tiếp thương mại còn yếu|商务沟通能力不足/Thiếu kinh nghiệm thực tế|实践经验不足/Thiếu kiến thức kỹ thuật|技术知识不足/Khó tìm người có cả tiếng Trung và nghiệp vụ|语言与业务兼备者不足/Khác|其他/Không gặp khó khăn|未遇到困难/Không rõ|不清楚',{...multi(7,7,8),unless:'recruit'})]),...train]
export const forms={student,enterprise}, stages={pilot:'Khảo sát thử|预测试',main:'Khảo sát chính thức|正式调查',closed:'Tạm dừng|暂停收集'},codes={student:'Sinh viên|学生',enterprise:'Doanh nghiệp|企业',interview:'Phỏng vấn|访谈'}
export const active=(k,a)=>forms[k].filter(q=>q.parent?a[q.parent]!==5:q.unless?a[q.unless]!==0:true)
export const valid=(q,x)=>q.optional&&(x==null||x==='')||(q.type==='text'?typeof x==='string'&&!!x.trim()&&x.length<=300:q.type==='multi'?Array.isArray(x)&&x.length>0&&x.length<=q.limit&&new Set(x).size===x.length&&x.every(v=>Number.isInteger(v)&&q.o[v]&&(x.length===1||!q.exclusive.includes(v))):Number.isInteger(x)&&!!q.o[x])
export function validate(k,a,bank=forms){
 if(!a||Array.isArray(a)||typeof a!=='object'||!Object.hasOwn(forms,k))return false
 const list=bank[k].filter(q=>q.parent?a[q.parent]!==5:q.unless?a[q.unless]!==0:true)
 return list.every(q=>valid(q,a[q.id])&&!q.reject?.includes(a[q.id]))&&Object.keys(a).every(key=>list.some(q=>q.id===key))
}
export const prompts=['请回忆最近一次招聘，哪些任务最能反映应聘者能否胜任该岗位？','新人在入职首月最难独立完成哪项工作？请举一个不涉及个人信息的例子。','哪些技能更适合在大学阶段通过实践课程培养？为什么？']
export const answer=(q,x,c=true)=>x==null||x===''?'—':q.type==='text'?x:(Array.isArray(x)?x:[x]).map(i=>T(q.o[i],c)).join(c?'、':', ')
export const code=(q,x)=>x==null||x===''?'':q.type==='text'?x:Array.isArray(x)?x.map(i=>i+1).join('|'):q.scale&&x>=5?(x===5&&q.scale==='req'?'NA':'DK'):x+1
export const versions=[['1.x','原有学生与普通员工问卷，评价尺度及调查对象不同，不合并历史记录。'],[version,'学生与企业招聘或直属管理人员分别填答。任务水平与重要性分开记录。']]

const originals={student,enterprise}
export const revision=n=>n?'2.0.0-r'+n:'2.0.0'
export function materialize(changes){
 const bank={student:[...originals.student],enterprise:[...originals.enterprise]}
 const pair=s=>typeof s==='string'&&s.split('|').length===2&&s.split('|').every(x=>x.trim()&&x.length<=240)
 for(const {target,value} of changes){
  const list=bank[target],{id,label,o,type,goal,optional,limit}=JSON.parse(value)
  if(!['student','enterprise'].includes(target)||!pair(label))throw Error('label')
  const i=list.findIndex(q=>q.id===id)
  if(i>=0&&!list[i].custom){
   if(list[i].reject)throw Error('screen')
   list[i]={...list[i],label}
   continue
  }
  if(typeof id!=='string'||!/^extra_[a-f0-9]{12}$/.test(id)||!['single','multi','text'].includes(type)||typeof optional!=='boolean'||typeof goal!=='string'||!goal.trim()||goal.length>150)throw Error('question')
  if(!Array.isArray(o)||o.length>12||(type==='text'?o.length!==0:o.length<2)||!o.every(pair)||[0,1].some(n=>new Set(o.map(x=>T(x,n).trim().toLowerCase())).size!==o.length))throw Error('options')
  if(type==='multi'&&(!Number.isInteger(limit)||limit<2||limit>o.length))throw Error('limit')
  if(i<0&&list.length>=100)throw Error('full')
  list[i<0?list.length:i]={id,label,o,goal,optional,limit:type==='multi'?limit:1,exclusive:[],custom:true,section:'Câu hỏi bổ sung|补充问题',...(type==='single'?{}:{type})}
 }
 return bank
}
export function useRevision(changes){
 Object.assign(forms,materialize(changes))
 version=revision(changes.at(-1)?.seq)
}
