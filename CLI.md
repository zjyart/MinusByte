# MinusByte CLI

The Mac app ships with a native command. It needs no extra installation, account, interpreter or agent. Move the whole app together. The path below assumes a copy in Applications. Use the actual location if it differs.

    MB="/Applications/MinusByte.app/Contents/MacOS/minusbyte-cli"
    "$MB" --version
    "$MB" inspect ./dist --protect 'demo/*'
    "$MB" compress ./dist --mirror --gzip --protect 'demo/*' -o ./site-copy
    "$MB" compress ./image.png --mode exact -o ./image-copy

Use a different, nonexistent destination on every run. Its parent must exist and the output must be outside the source directory. No source is replaced. No data is uploaded. On a trusted site build, protect published test samples, signed or hashed assets and attribution files explicitly. An HTML entry follows ordinary local references under its own directory, ignores remote URLs, and does not execute JavaScript. Use the complete public build directory for dynamic assets. Do not mirror a source repository or a folder containing private files. Only allowlisted files are included. Check skipped paths before use.

Use --quality 100 to keep original media unchanged. Add --mirror to include them in the copy.

The default visual mode requests Q88, tests smaller copies and keeps the original on quality rejection. PNG, JPEG, WebP, MP4 and protected PDFs are eligible. Visual mode permits lossy changes. Use exact mode for PNG pixel preservation and structural PDF optimization. Other media stay unchanged in exact mode. The --gzip switch writes optional gzip variants for text assets. Transfer savings require server negotiation.

A successful compression writes report.json. The files directory contains optimized assets at their original relative paths, plus unchanged allowed assets only with --mirror. The gzip directory contains transport variants. The work directory is local scratch and can contain rejected candidates. Never publish the whole output directory. Exit status 0 indicates success. Status 1 means at least one file failed. Status 2 indicates an invalid command or setup. Use --help for all options.

## 中文

将 MinusByte.app 放到应用程序目录后即可使用上述命令。放在其他位置时，将 MB 改为实际的应用路径。终端、自动化脚本与智能助手共用同一入口。无需安装扩展或设置环境变量。

使用 --quality 100 保留原始媒体，配合 --mirror 可将原件写入副本。

先用 inspect 查看计划，再用 compress 写入全新的同级目录。默认质量优先模式允许有损变化，未通过质量检查的结果保留原件。严格模式只优化 PNG 与受保护的 PDF 结构，其他媒体保留原件。传入 HTML 时仅检查同目录及其子目录的静态引用，不执行网页脚本，不下载远程资源。动态站点建议使用完整公开构建目录。

用 --protect 保护对照样本、带校验值的资源和署名文件。--mirror 仅复制允许的格式，使用之前核对文件覆盖范围和报告中的 skipped。请勿镜像私有工程。只评审 files 中的内容，不要把 report.json、work 等整个工作目录上传。--gzip 输出的压缩文本需要服务器支持，传输差额另计。退出码 0 表示处理完成，1 表示有文件错误，2 表示命令或环境错误。
