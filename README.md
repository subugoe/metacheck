> **This service was retired in November 2026.**
>
> The hosted Open Access Metadata Compliance Checker (`subugoe.shinyapps.io/metacheck`) has been shut down and no longer sends reports by email.
> The project is no longer maintained and this repository is archived.
> The source code of the **metacheck** R package stays available here under its open source licence, but it is not tested against current versions of R and its dependencies.
>
> *Dieser Dienst wurde im November 2026 eingestellt. Die Web-Anwendung ist abgeschaltet, das Projekt wird nicht mehr gepflegt.*
>
> Contact: Najko Jahn, <najko.jahn@sub.uni-goettingen.de>

<!-- badges: start -->
[![Lifecycle: deprecated](https://img.shields.io/badge/lifecycle-deprecated-orange.svg)](https://lifecycle.r-lib.org/articles/stages.html#deprecated)
<!-- badges: end -->

<div class="jumbotron">
  <h1>Open Access Metadata Compliance Checker</h1>
  <p>
    Automatically check metadata compliance for funded open access articles.
  </p>
  <p>
    <a class="btn btn-primary btn-lg" href="articles/report.html" role="button">
      Look at an example
    </a>
  </p>
</div>

## Why Metadata Compliance Matters

<p class="lead">
Open access grants and transformation contracts with publishers increasingly require licensing metadata.
</p>

General metadata recommendations:

- [ESAC Guidelines for Transformative Agreements](https://esac-initiative.org/about/transformative-agreements/guidelines-for-transformative-agreements/)
- [Crossref: Recommended journal metadata]( https://www.crossref.org/get-started/content-registration/journal-metadata/)
- [METADATA 2020: Negotiate metadata in contracts](https://metadata2020.org/do-more/negotiate-in-contracts/)

## Supporting Libraries and OA Funders

<p class="lead">
The compliance checker helps libraries and funders of open access publications streamline their metadata monitoring.
</p>

<ul class="media-list row">
  <li class="media col-sm-6">
  <div class="media-left">
  <i class="fas fa-check-circle fa-3x"></i>
  </div>
  <div class="media-body">
  <h4 class="media-heading">Become Metadata Compliant</h4>
  Independently verify that your publications are compliant with the metadata requirements of library consortia and funding agencies.
  </div>
  </li>
  <li class="media col-sm-6">
  <div class="media-left">
  <i class="fa fa-clipboard-list  fa-3x"></i>
  </div>
  <div class="media-body">
  <h4 class="media-heading">Identify Areas of Improvement</h4>
  Identify nonconforming metadata and target the publishers and publications to best improve your compliance.
  </div>
  </li>
</ul>
<ul class="media-list row">
  <li class="media col-sm-6">
  <div class="media-left">
  <i class="fa fa-envelope-open-text fa-3x"></i>
  </div>
  <div class="media-body">
  <h4 class="media-heading">Receive Emailed Reports</h4>
  Get high-quality reports parametrised for your institution and funded publications by email.
  </div>
  </li>
  <li class="media col-sm-6">
  <div class="media-left">
  <i class="fa fa-file-excel fa-3x"></i>
  </div>
  <div class="media-body">
  <h4 class="media-heading">Dig Down into your Data</h4>
  Use generated spreadsheets with your own tools and analyses.
  </div>
  </li>
</ul>
<ul class="media-list row">
  <li class="media col-sm-6">
  <div class="media-left">
  <i class="fa fa-comments fa-3x"></i>
  </div>
  <div class="media-body">
  <h4 class="media-heading">Get Answers</h4>
  Rely on the community of users and experts to interpret results and troubleshoot concompliant or missing metadata.
  <br><span class="label label-info">FAQs are coming soon.</span>
  </div>
  </li>
  <li class="media col-sm-6">
  <div class="media-left">
  <i class="fab fa-osi fa-3x"></i>
  </div>
  <div class="media-body">
  <h4 class="media-heading">Use Open Source for Open Access</h4>
  Co-create value for the community by using a compliance tool powered by open source software and based on open data.
  <br><span class="label label-success">Contributions are welcome.</span>
  </div>
  </li>
</ul>

## Technical Implementation

The Open Access Metadata Compliance Checker is powered by **metacheck**, an R package.

The package includes:

- compliance checks
- a parametrised rmarkdown compliance report
- a webapp to send e-mail reports
