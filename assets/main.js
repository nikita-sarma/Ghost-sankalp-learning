document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-split-title]').forEach(function (el) {
        var text = el.textContent;
        if (text.indexOf('|') === -1) return;

        var parts = text.split('|');
        var first = parts[0].trim();
        var second = parts.slice(1).join('|').trim();

        el.textContent = '';
        el.appendChild(document.createTextNode(first));
        el.appendChild(document.createElement('br'));

        var span = document.createElement('span');
        span.className = 'page-hero-title-accent';
        span.textContent = second;
        el.appendChild(span);
    });

    // Parse page elements to build the structured Who We Are section
    var contentEl = document.querySelector('.page-content');
    if (contentEl) {
        var lists = contentEl.querySelectorAll('ul');
        var statsCard = null;
        var checklistGrid = null;

        lists.forEach(function (list, idx) {
            var items = list.querySelectorAll('li');
            var firstItemText = items.length ? items[0].textContent.trim() : '';
            var isNewFormat = /^(teammember:|teamgrid:|card:|barstat:|sectionbadge:|missioncard:)/.test(firstItemText);
            if (isNewFormat) return;
            
            // Detect if list is a stats card list
            var isStatsFormat = false;
            for (var i = 0; i < items.length; i++) {
                var text = items[i].textContent.trim();
                if (text.startsWith('header:') || text.startsWith('stat:')) {
                    isStatsFormat = true;
                    break;
                }
            }
            if (!isStatsFormat && idx === 0 && items.length === 4) {
                isStatsFormat = true;
            }

            // Detect if list is a checklist list
            var isChecklistFormat = !isStatsFormat && (idx === 1 || idx === 0);

            if (isStatsFormat) {
                var cardContainer = document.createElement('div');
                cardContainer.className = 'stats-card-container';
                
                var titleText = 'Sankalp Learning';
                var subtitleText = 'Est. 2021 - Karnataka, India';
                var footerText = 'EMPOWERING EVERY STUDENT TO SUCCEED';
                var badgeBigText = '5+';
                var badgeSmallText = 'Years of<br>Impact';
                
                var headerDiv = document.createElement('div');
                headerDiv.className = 'stats-card-header';
                
                var gridDiv = document.createElement('div');
                gridDiv.className = 'stats-card-grid';
                
                var footerDiv = document.createElement('div');
                footerDiv.className = 'stats-card-footer';
                
                var badgeDiv = document.createElement('div');
                badgeDiv.className = 'stats-card-badge';
                
                var statIcons = ['people', 'globe', 'trophy', 'award'];
                var statIndex = 0;
                
                items.forEach(function (li) {
                    var htmlContent = li.innerHTML.trim();
                    
                    if (htmlContent.startsWith('header:')) {
                        var parts = htmlContent.substring(7).split('|');
                        titleText = parts[0].trim();
                        subtitleText = parts[1] ? parts[1].trim() : '';
                    } else if (htmlContent.startsWith('stat:')) {
                        var parts = htmlContent.substring(5).split('|');
                        var number = parts[0].trim();
                        var label = parts[1] ? parts[1].trim() : '';
                        var iconKey = parts[2] ? parts[2].trim().toLowerCase() : statIcons[statIndex++];
                        
                        var gridItem = document.createElement('div');
                        gridItem.className = 'stats-card-grid-item';
                        gridItem.innerHTML = 
                            '<div class="stats-card-grid-item-top">' +
                                '<span class="stats-card-number">' + number + '</span>' +
                                '<span class="stats-card-icon icon-' + iconKey + '"></span>' +
                            '</div>' +
                            '<div class="stats-card-label">' + label + '</div>';
                        gridDiv.appendChild(gridItem);
                    } else if (htmlContent.startsWith('footer:')) {
                        footerText = htmlContent.substring(7).trim();
                    } else if (htmlContent.startsWith('badge:')) {
                        var parts = htmlContent.substring(6).split('|');
                        badgeBigText = parts[0].trim();
                        badgeSmallText = parts[1] ? parts[1].trim() : '';
                    } else {
                        // Fallback parsing: Number <br> Label
                        var number = '';
                        var label = '';
                        if (htmlContent.includes('<br>')) {
                            var parts = htmlContent.split('<br>');
                            number = parts[0].trim();
                            label = parts.slice(1).join('<br>').trim();
                        } else {
                            var firstSpace = htmlContent.indexOf(' ');
                            if (firstSpace !== -1) {
                                number = htmlContent.substring(0, firstSpace).trim();
                                label = htmlContent.substring(firstSpace).trim();
                            } else {
                                number = htmlContent;
                            }
                        }
                        
                        var iconKey = statIcons[statIndex++] || 'people';
                        var gridItem = document.createElement('div');
                        gridItem.className = 'stats-card-grid-item';
                        gridItem.innerHTML = 
                            '<div class="stats-card-grid-item-top">' +
                                '<span class="stats-card-number">' + number + '</span>' +
                                '<span class="stats-card-icon icon-' + iconKey + '"></span>' +
                            '</div>' +
                            '<div class="stats-card-label">' + label + '</div>';
                        gridDiv.appendChild(gridItem);
                    }
                });
                
                headerDiv.innerHTML = 
                    '<div class="stats-card-logo">S</div>' +
                    '<div class="stats-card-header-text">' +
                        '<div class="stats-card-title">' + titleText + '</div>' +
                        '<div class="stats-card-subtitle">' + subtitleText + '</div>' +
                    '</div>';
                
                footerDiv.innerHTML = footerText;
                
                badgeDiv.innerHTML = 
                    '<div class="stats-card-badge-big">' + badgeBigText + '</div>' +
                    '<div class="stats-card-badge-small">' + badgeSmallText + '</div>';
                
                cardContainer.appendChild(headerDiv);
                cardContainer.appendChild(gridDiv);
                cardContainer.appendChild(footerDiv);
                cardContainer.appendChild(badgeDiv);
                
                list.parentNode.replaceChild(cardContainer, list);
                statsCard = cardContainer;
            } else if (isChecklistFormat) {
                var grid = document.createElement('div');
                grid.className = 'checklist-grid';
                
                var defaultIcons = ['people', 'laptop', 'trophy', 'heart'];
                
                items.forEach(function (li, idx) {
                    var htmlContent = li.innerHTML.trim();
                    var title = '';
                    var desc = '';
                    var iconKey = defaultIcons[idx] || 'people';
                    
                    if (htmlContent.includes('|')) {
                        var parts = htmlContent.split('|');
                        title = parts[0].trim();
                        desc = parts[1] ? parts[1].trim() : '';
                        if (parts[2]) iconKey = parts[2].trim().toLowerCase();
                    } else if (htmlContent.includes('<br>')) {
                        var parts = htmlContent.split('<br>');
                        title = parts[0].trim().replace(/<\/?strong>/g, '');
                        desc = parts.slice(1).join('<br>').trim();
                    } else {
                        title = htmlContent;
                    }
                    
                    var item = document.createElement('div');
                    item.className = 'checklist-item';
                    item.innerHTML = 
                        '<div class="checklist-icon icon-' + iconKey + '"></div>' +
                        '<div>' +
                            '<strong>' + title + '</strong>' +
                            '<p>' + desc + '</p>' +
                        '</div>';
                    grid.appendChild(item);
                });
                
                list.parentNode.replaceChild(grid, list);
                checklistGrid = grid;
            }
        });

        // Additive: handle "What We Do" cards, stat bar, team sections, and generic section badges
        lists.forEach(function (list) {
            var items = list.querySelectorAll('li');
            if (!items.length) return;
            var firstText = items[0].innerHTML.trim();

            if (firstText.indexOf('teamgrid:') === 0) {
                var outerWrap = document.createElement('div');
                outerWrap.className = 'teamgrid-wrap';
                var currentGrid = null;

                items.forEach(function (li) {
                    var raw = li.innerHTML.trim().substring(9);
                    var parts = raw.split('|');

                    if (parts[0] === 'group') {
                        var groupTitle = parts[1] ? parts[1].trim() : '';
                        var groupIcon = parts[2] ? parts[2].trim() : 'people';

                        var heading = document.createElement('div');
                        heading.className = 'teamgrid-group-heading';
                        heading.innerHTML =
                            '<span class="teamgrid-group-icon icon-' + groupIcon + '"></span>' +
                            '<span>' + groupTitle + '</span>';
                        outerWrap.appendChild(heading);

                        currentGrid = document.createElement('div');
                        currentGrid.className = 'teamgrid';
                        outerWrap.appendChild(currentGrid);
                    } else {
                        if (!currentGrid) {
                            currentGrid = document.createElement('div');
                            currentGrid.className = 'teamgrid';
                            outerWrap.appendChild(currentGrid);
                        }
                        var name = parts[0] ? parts[0].trim() : '';
                        var role = parts[1] ? parts[1].trim() : '';
                        var initials = name.split(' ').slice(-2).map(function (w) { return w.charAt(0); }).join('');

                        var card = document.createElement('div');
                        card.className = 'teamgrid-card';
                        card.innerHTML =
                            '<div class="teamgrid-avatar">' + initials + '</div>' +
                            '<div class="teamgrid-name">' + name + '</div>' +
                            '<span class="teamgrid-role">' + role + '</span>';
                        currentGrid.appendChild(card);
                    }
                });

                list.parentNode.replaceChild(outerWrap, list);
            }

            if (firstText.indexOf('card:') === 0) {
                var grid = document.createElement('div');
                grid.className = 'wwd-cards-grid';
                items.forEach(function (li, idx) {
                    var raw = li.innerHTML.trim().substring(5);
                    var parts = raw.split('|');
                    var number = parts[0] ? parts[0].trim() : '';
                    var title = parts[1] ? parts[1].trim() : '';
                    var desc = parts[2] ? parts[2].trim() : '';
                    var card = document.createElement('div');
                    card.className = 'wwd-card';
                    card.innerHTML =
                        '<div class="wwd-card-number">' + number + '</div>' +
                        '<h3 class="wwd-card-title">' + title + '</h3>' +
                        '<p class="wwd-card-desc">' + desc + '</p>';
                    grid.appendChild(card);
                });
                list.parentNode.replaceChild(grid, list);
            }

if (firstText.indexOf('teammember:') === 0) {
    var wrap = document.createElement('div');
    wrap.className = 'team-cards';
    items.forEach(function (li) {
        var raw = li.textContent.trim().substring(11);
        var parts = raw.split('|');
        var role = parts[0] ? parts[0].trim() : '';
        var name = parts[1] ? parts[1].trim() : '';
        var initials = name.split(' ').slice(-2).map(function (w) { return w.charAt(0); }).join('');

        var rest = parts.slice(2);
        var photoUrl = '';
        var photoIdx = rest.findIndex(function (p) { return p.trim().indexOf('photo:') === 0; });
        if (photoIdx !== -1) {
            photoUrl = rest[photoIdx].trim().substring(6);
            rest.splice(photoIdx, 1);
        }

        var bio = rest[0] ? rest[0].trim() : '';
        var statsHtml = '';
        for (var i = 1; i < rest.length; i += 2) {
            var num = rest[i] ? rest[i].trim() : '';
            var label = rest[i + 1] ? rest[i + 1].trim() : '';
            if (!num) continue;
            statsHtml +=
                '<div class="team-card-stat">' +
                    '<span class="team-card-stat-number">' + num + '</span>' +
                    '<span class="team-card-stat-label">' + label + '</span>' +
                '</div>';
        }

        var avatarHtml = photoUrl
            ? '<img class="team-card-avatar team-card-avatar-photo" src="' + photoUrl + '" alt="' + name + '">'
            : '<div class="team-card-avatar">' + initials + '</div>';

        var card = document.createElement('div');
        card.className = 'team-card';
        card.innerHTML =
            '<span class="team-card-role">' + role + '</span>' +
            '<h3 class="team-card-name">' + name + '</h3>' +
            '<div class="team-card-body">' +
                avatarHtml +
                '<div>' +
                    '<p class="team-card-bio">' + bio + '</p>' +
                    (statsHtml ? '<div class="team-card-stats">' + statsHtml + '</div>' : '') +
                '</div>' +
            '</div>';
        wrap.appendChild(card);
    });
    list.parentNode.replaceChild(wrap, list);
}

            if (firstText.indexOf('barstat:') === 0) {
                var bar = document.createElement('div');
                bar.className = 'wwd-stat-bar';
                items.forEach(function (li) {
                    var raw = li.innerHTML.trim().substring(8);
                    var parts = raw.split('|');
                    var number = parts[0] ? parts[0].trim() : '';
                    var label = parts[1] ? parts[1].trim() : '';
                    var item = document.createElement('div');
                    item.className = 'wwd-stat-bar-item';
                    item.innerHTML =
                        '<span class="wwd-stat-bar-number">' + number + '</span>' +
                        '<span class="wwd-stat-bar-label">' + label + '</span>';
                    bar.appendChild(item);
                });
                list.parentNode.replaceChild(bar, list);
            }

            if (firstText.indexOf('sectionbadge:') === 0) {
                var raw = firstText.substring(13);
                var parts = raw.split('|');
                var icon = parts[0] ? parts[0].trim() : '';
                var text = parts[1] ? parts[1].trim() : '';
                var badge = document.createElement('div');
                badge.className = 'section-badge';
                badge.innerHTML =
                    '<span class="section-badge-icon section-badge-icon-' + icon + '"></span>' +
                    '<span>' + text + '</span>';
                list.parentNode.replaceChild(badge, list);
            }

            if (firstText.indexOf('missioncard:') === 0) {
                var grid = document.createElement('div');
                grid.className = 'mv-cards-grid';
                items.forEach(function (li, idx) {
                    var raw = li.innerHTML.trim().substring(12);
                    var parts = raw.split('|');
                    var icon = parts[0] ? parts[0].trim() : '';
                    var label = parts[1] ? parts[1].trim() : '';
                    var title = parts[2] ? parts[2].trim() : '';
                    var desc = parts[3] ? parts[3].trim() : '';
                    var quote = parts[4] ? parts[4].trim() : '';
                    var theme = idx === 0 ? 'mv-theme-a' : 'mv-theme-b';

                    var card = document.createElement('div');
                    card.className = 'mv-card ' + theme;
                    card.innerHTML =
                        '<div class="mv-card-icon mv-icon-' + icon + '"></div>' +
                        '<span class="mv-card-label">' + label + '</span>' +
                        '<h3 class="mv-card-title">' + title + '</h3>' +
                        '<p class="mv-card-desc">' + desc + '</p>' +
                        '<blockquote class="mv-card-quote">' + quote + '</blockquote>';
                    grid.appendChild(card);
                });
                list.parentNode.replaceChild(grid, list);
            }
        });

        // Wrap everything into the flexbox layout wrapper
        if (statsCard) {
            var whoWeAreDiv = document.createElement('div');
            whoWeAreDiv.className = 'who-we-are';
            
            var innerDiv = document.createElement('div');
            innerDiv.className = 'who-we-are-inner';
            
            var textDiv = document.createElement('div');
            textDiv.className = 'who-we-are-text';
            
            statsCard.parentNode.insertBefore(whoWeAreDiv, statsCard);
            whoWeAreDiv.appendChild(innerDiv);
            
            innerDiv.appendChild(statsCard);
            innerDiv.appendChild(textDiv);
            
            // Find and convert the callout card to a premium badge
            var calloutCard = contentEl.querySelector('.kg-callout-card');
            if (calloutCard) {
                var badgeText = calloutCard.querySelector('.kg-callout-text') ? calloutCard.querySelector('.kg-callout-text').textContent.trim() : 'WHO WE ARE';
                var badge = document.createElement('div');
                badge.className = 'who-we-are-badge';
                badge.innerHTML = '<span class="who-we-are-badge-icon"></span><span class="who-we-are-badge-text">' + badgeText + '</span>';
                calloutCard.parentNode.replaceChild(badge, calloutCard);
                textDiv.appendChild(badge);
            } else {
                // If it is completely missing, create it automatically
                var badge = document.createElement('div');
                badge.className = 'who-we-are-badge';
                badge.innerHTML = '<span class="who-we-are-badge-icon"></span><span class="who-we-are-badge-text">WHO WE ARE</span>';
                textDiv.appendChild(badge);
            }
            
            // Move siblings into the text column
            var nextSib = whoWeAreDiv.nextElementSibling;
            var siblingsToMove = [];
            
            while (nextSib) {
                if (nextSib.tagName === 'H2' || nextSib.tagName === 'H3' || nextSib.tagName === 'P' || nextSib.classList.contains('checklist-grid')) {
                    siblingsToMove.push(nextSib);
                    nextSib = nextSib.nextElementSibling;
                } else {
                    break;
                }
            }
            
            siblingsToMove.forEach(function (sib) {
                textDiv.appendChild(sib);
            });
        }
    }
});

document.addEventListener('DOMContentLoaded', function () {
    var contentEl = document.querySelector('.page-content');
    if (!contentEl) return;

    var children = Array.prototype.slice.call(contentEl.children);
    var headerIdx = children.findIndex(function (el) {
        return el.classList.contains('kg-header-card') && el.classList.contains('kg-v2');
    });
    if (headerIdx === -1) return;

    var header = children[headerIdx];
    var buttons = [];
    var i = headerIdx + 1;

    while (i < children.length && buttons.length < 2) {
        var el = children[i];
        if (el.classList.contains('kg-button-card')) {
            buttons.push(el);
        } else if (el.tagName === 'P' && el.textContent.trim() === '') {
            // skip an empty paragraph sitting between cards
        } else {
            break;
        }
        i++;
    }

    if (buttons.length < 2) return;

    var band = document.createElement('div');
    band.className = 'cta-band';
    header.parentNode.insertBefore(band, header);
    band.appendChild(header);
    buttons.forEach(function (b) { band.appendChild(b); });
});